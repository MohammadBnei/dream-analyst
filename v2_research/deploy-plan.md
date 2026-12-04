# Deploy plan: dreamer-v2 on the cluster, like Wird

Written 2026-12-04. Enki asked for the real server and the whole app deployed "like we did with
wird": a public page and an APK download from our S3. This lifts D29 (no deploy before M3's gate)
for this deploy; the gate itself, the real night on the Xiaomi, now runs against it.

## Owner decisions (2026-12-04)

- The server is public behind authentik OIDC (Wird's ADR-0050 pattern). The dev header stays for
  `DREAMER_DEV=1` only.
- The download page is public.
- Host `dreamer.bnei.dev`, taken from V1. V1 moves to `dreamer-v1.bnei.dev`; its database is kept
  (M4 imports it).
- Only Enki signs in: no self-enrolment, access by membership of a `dreamer-users` group.
- The APK is built, signed and uploaded by a release script on the Mac. CI for the APK comes later.
- Claude merges infra-bootstrap PRs on green CI and a fresh review, and runs the Pigsty and Garage
  playbooks.

## Shape

One pod in namespace `dreamer` from the shared `common-app-chart`, image built on Forgejo by
ukubi-ci (`release.yml`, `image.yml`, `deploy.yml`), pinned on the `deploy` branch. Postgres on
Pigsty, direct on 5432 (pgx prepared statements). Narration and fils call `llm-gateway-private`
in-cluster with `LLM_GATEWAY=1`. Speech calls ukubi-stt in-cluster. Corpus questions stay off
(no python.wasm in the image): a later slice.

## Slices, in order

1. **dreamer-v2 main.** Merge `m2-sync` (and `m2-app` if not contained) into `main` by PR with a
   fresh review. Add a Forgejo `checks.yml` (Go vet and tests; DB tests against a service
   Postgres if the runner allows, else skipped) and `release.yml` calling ukubi-ci.
2. **Server auth.** `go-oidc` verifier: issuer `https://authentik.bnei.dev/application/o/dreamer/`,
   audience the client id, ID token as bearer (Wird's choice). The user id is the token's `sub`.
   `DREAMER_DEV=1` keeps the header; without it the server needs `OIDC_ISSUER` and
   `OIDC_AUDIENCE` and refuses to start otherwise. Unauthenticated: `/healthz`, the page,
   `/download/android`, `/download/android/version`, `/.well-known/assetlinks.json`.
3. **Download and page.** `/download/android` presigns a GET on the APK key (302, no-store);
   `/download/android/version` answers the version. A French page, embedded, with the button and
   the version. Env: `DREAMER_APK_KEY`, `DREAMER_APK_VERSION`, S3 endpoint, bucket and key.
4. **Image and chart values.** Dockerfile (Go build, alpine with ca-certificates, uid 10001,
   read-only root, runtime dir on an emptyDir). `helm/values.yaml` (envFrom the secret, probes on
   `/healthz`, one replica, ingress `dreamer.bnei.dev`) and `helm/image.yaml`.
5. **App login.** Port Wird's `auth.dart` (hand-rolled PKCE, refresh on 401, sign-out only on a
   400 from the token endpoint), the App Link redirect `https://dreamer.bnei.dev/auth/callback`,
   the ID token on every Connect call. Server URL and issuer by `--dart-define`; the dev sheet
   keeps its server field for the emulator. Release signing from `key.properties`.
6. **infra-bootstrap.** One PR per concern:
   - authentik blueprint `dreamer` (public client, PKCE policy, strict redirect, offline_access,
     bound to `dreamer-users`), the group with Enki in it;
   - Pigsty user `dbuser_dreamer` and database `dreamerdb`, then the playbooks;
   - Garage bucket `dreamer-apk` with its key written to Infisical, then the playbook;
   - InfisicalSecret `dreamer-config` (DATABASE_URL, LLM gateway key, SUBJECT_SECRET, STT token,
     S3 values);
   - registry entry `dreamer-v2` on `dreamer.bnei.dev`, V1 moved to `dreamer-v1.bnei.dev`, with
     appprojects, applicationset and ingress-host-owners;
   - network policy egress to llm-gateway-private and ukubi-stt if the namespace defaults deny.
7. **Secrets.** In the root Infisical project: `DBUSER_DREAMER_PASSWORD`, `DREAMER_SUBJECT_SECRET`,
   a dreamer key on the private gateway, the STT token. The Android release keystore is generated
   once and stored in a dreamer Infisical project; its SHA-256 goes to assetlinks.
8. **Release script.** `tools/release-apk.sh`: keystore and S3 key from Infisical at run time,
   `flutter build apk --release --target-platform android-arm64`, refuse a debug signature,
   upload to `s3://dreamer-apk/android/dreamer-<sha12>.apk`, bump `DREAMER_APK_KEY` and
   `DREAMER_APK_VERSION` in `helm/values.yaml`, commit `chore(deploy)`.
9. **Hands-on.** On the emulator against `dreamer.bnei.dev`: download from the page, install, log
   in, tell the judged scenario's first beats, see narration and a fil reply; then log out and
   confirm nothing syncs. Then the Xiaomi.

## Deferred, said aloud

Device registration and device secrets, erasure across stores (gateway `EraseSubject`, authentik
user), per-store encryption at rest and retention statements, the reader BFF, previews, captcha
and brand, iOS, corpus questions in the pod, APK CI. Backups are the cluster-wide pgBackRest to
Garage (ADR-0084); dreamer has no backup of its own.

## Revised after the doubt pass (2026-12-04)

A fresh reviewer read the plan against the repos and the cluster. What changed:

- **Server, done on dreamer-v2 `platform`:** an in-cluster `http://*.svc.cluster.local` gateway
  URL is accepted outside dev; `LLM_API_KEY` is required outside dev; `ADDR=:8080` is in the
  image; `/auth/callback` serves a fallback page.
- **Order.** dreamer-v2 `main` and its first green release come before the registry entry: the
  ApplicationSet layers `$deploy/helm/image.yaml` and cannot render before the `deploy` branch
  exists. argocd-reader needs read access on the private repo first. The local working branch
  is `platform`, never `deploy`.
- **CI identity.** `repo:MohammadBnei/dreamer-v2:ref:refs/heads/main` was added to
  `ci-forgejo-tier1`'s bound `sub` claims with the Infisical API (Enki's instruction); 15 repos.
- **Gateway.** The private gateway's ingress fence admits only `dream-analyst`: add `dreamer` to
  `llm-gateway-private-clients`. Its strict key mode needs a dreamer key (hash and budget in
  the ConfigMap). Strip `x-ukubi-app`, `x-ukubi-task` and `x-ukubi-job` before OpenRouter.
- **STT is down:** `talos-gpu-1` is cordoned for its RAM test, so the first nights are typed.
  `STT_TOKEN` stays unset (Transcribe answers Unavailable) until STT runs; then a separate
  `STT_TOKEN_DREAMERV2`, not V1's `STT_TOKEN_DREAMER`.
- **Garage.** The pod gets a read-only key on `dreamer-apk`; only the Mac's release script holds
  a write key. The script re-downloads the object and checks its sha256 after upload.
- **V1's move is its own slice, before V2 claims the host:** V1 names `dreamer.bnei.dev` in
  `front/svelte.config.js` (`trustedOrigins`), its CORS allow-list and possibly `PUBLIC_ORIGIN`.
  Rebuild, sync and check V1 on `dreamer-v1.bnei.dev`, then hand the host to V2. The page links
  to V1 for phones still holding V1's shortcut.
- **Pigsty.** `DBUSER_DREAMER_PASSWORD` must exist before any run; check the primary
  (`/cluster` on Patroni) first; scope the run to the one user and database; `pgbouncer: false`,
  `connlimit: 25`.
- **Secrets tier (ADR-0093).** Read terraform/infisical before choosing between a dreamer T1
  project and the root-project InfisicalSecret; if the root project, record it as an exception.
- **App Links.** `assetlinks.json` must be live before the APK is installed; check with
  `adb shell pm get-app-links dev.ukubi.dreamer`, fall back to `pm set-app-links-user-selection`.
- **App first, then server, from now on.** The server deploys on every push to main, the APK
  only by hand: run the release script before merging an op-version bump.
- **Corpus questions** have no python.wasm in the pod: the ask surface must not wait forever.
