# Dreamer v2 — build plan

Living document. Last rewrite: 2026-11-11. Decisions behind it: D17–D26 in `00-decision-log.md`.

The plan runs from today's V1 to a public v2: a clean rewrite covering narration, interpretation and
exploration, built solo with coding agents, with no deadline. Milestones are ordered by what proves
or kills the design earliest. Dates are deliberately absent.

Marks used below: **decided** (the owner chose it in the 2026-11-06 interviews), **folded** (added by
doubt review, within a decided shape; reopen freely), **unverified** (a fact nobody has checked yet).

---

## 1. Intent

| | |
| --- | --- |
| Outcome | Clean rewrite in a new repo; three regimes, staged to public launch |
| Users | The founder in private alpha, then closed beta, then French speakers worldwide |
| Narration test | One named judged scenario, written in M0, judged yes or no by the founder |
| Interpretation test | A noyau is refused without regret, and at least one reading moves the founder, on a named dream |
| Exploration test | Every finding shows its dreams and base rate, and survives checking or refusal. Needs sharpening in M7 before it can be judged |
| Beta and public gates | The founder's judgment; no stated criteria |
| Money | Subscription with a free tier. Narration generous; interpretation and exploration paid |
| Market and lens | French first, Jungian only for new readings |
| Privacy | Server-side processing, encrypted at rest, zero-retention model terms, export and erasure, explicit consent, no training use |
| Age | 15+, self-declared, one global rule |
| Imagery | All sexual imagery banned, checked before generation |
| Crisis content | Static disclaimer only; no detection, no help link |
| V1 | Stays live until each user migrates; opt-in import; sunset 90 days after public launch |

**Out of scope:** other lenses for new readings, English UI at launch, credits, client-side
encryption, therapy or diagnosis claims, crisis detection.

---

## 2. System shape

```
 PHONE (Flutter)                                        authentik (cluster IdP)
 ┌────────────────────────────┐   OIDC, public + PKCE   ▲            ▲  OIDC, confidential
 │ on-device French STT       │ ─────────────────────── ┘            │
 │ draft row, every partial   │                          DESKTOP     │
 │ drift on SQLCipher         │                          ┌───────────┴──────────────┐
 │ outbox + idempotency keys  │                          │ SvelteKit BFF (SSR)      │
 │ dream mirror + cursor      │                          │ cookie only in browser   │
 └─────┬───────────▲──────────┘                          └──────┬─────────▲─────────┘
       │ Push      │ Stream(cursor, op version)                 │ Connect │ Stream→SSE
       │ (Connect, │ APNs/FCM empty ping when asleep            │         │
       ▼  bearer)  │                                            ▼         │
 ┌────────────────────── dreamer pod: Go modular monolith ────────────────────────────┐
 │ Connect API ── domain.Apply: rows + operation(seq) + job, one tx ── NOTIFY          │
 │ stream hub ◄── dedicated LISTEN connection                                          │
 │ job runner ── SKIP LOCKED, fenced lease ── child process per job                    │
 │                   wazero + CPython WASI, one user's slice read-only, no network     │
 │                   host fns: llm()  query()  log()  →  proposals  →  domain.Apply     │
 └───────────┬───────────────────────────────────────────────────────┬────────────────┘
             │                                                       │ OpenAI-compatible HTTP
             ▼                                                       ▼ + Connect admin API
        Postgres                                          LLM gateway (platform app,
   rows, operations, jobs,                                own repo, ledger + audit)
   tombstones, FTS, symbols                                          │ zero-retention terms
   erasure ledger: outside backups                                   ▼
                                                        commercial models, image provider
```

### Decisions

| Area | Choice | Rejected, and why | Door |
| --- | --- | --- | --- |
| Dream store | Postgres rows plus one typed operation per change, same transaction. Rows are truth; no replay promise | Event log: event versioning, hard erasure. CRDT: agent diffs harder to review | One-way |
| Voice loop | Explicit send, raw beat at once, agent result within ~15s p95 | Auto on silence: misheard text lands. End of session: loses the live document | Two-way |
| Offline | On-device STT plus local outbox; agent runs after sync | Audio-only capture: no offline beats. Online only: lost dreams | One-way |
| Agents | Narration: one direct model call. Interpretation and exploration: RLM in the REPL, reading one dream per call with quotes checked by the host (D23, D24). All writes through one API | RLM everywhere (D19): twice the narration latency for the same accuracy. Three roles, one tiered agent | Two-way |
| Sandbox | wazero + CPython WASI | gVisor, Firecracker, Starlark | Two-way, S1 decides |
| Clients | Flutter for phones; separate SvelteKit reader for desktop | Flutter web: weaker prose. Native: two apps | One-way |
| Server | Go + Postgres | TypeScript, Python | One-way |
| Sync | Outbox up, operation stream down, per-user cursor | Redis pub/sub, polling | Two-way |
| Topology | Go modular monolith in one pod; jobs as child processes | One binary with roles: extra pods. Separate services: contracts and ops for one person | Two-way |
| Contract | Connect RPC + protobuf in `proto/`; generated Go, Dart, TS; `buf breaking` in CI | REST/OpenAPI: weak unions and streaming. GraphQL: heavy Go server, diff API still needed | One-way |
| Push down | Server stream from cursor; LISTEN/NOTIFY to the hub; empty APNs/FCM ping when asleep; reader relays as SSE | WebSocket: hand-rolled framing. Pull only: lag eats the 15s | Two-way |
| Agent seam | Host functions `llm()`, `query()`, `log()`; Python returns proposals; Go commits through `domain.Apply` | Sandbox calls the API: network and token inside. Tool-call writes: splits the agent | One-way |
| Agent code | Python and `python.wasm` baked into the image; `agent_version` on every job | Loaded from DB: untested code reaches users. Model-written only: unpredictable latency | Two-way |
| Gateway | Own Go service, own repo, cluster platform app; OpenAI-compatible surface plus Connect admin API | Package in the monolith, LiteLLM, monorepo | Two-way |
| Reader | SvelteKit BFF calls Go server-side; browser holds a cookie | Browser to Go: token in JS. Reader reads Postgres: second data model | Two-way |
| Identity | authentik OIDC, Wird pattern (ADR-0050) | Own auth in Go, V1 JWT | One-way |
| Client store | drift on SQLCipher; apply operation and advance cursor in one local tx | Isar/ObjectBox, files | Two-way |
| Telemetry | OpenTelemetry to the cluster Grafana stack, ids only | Logs only, vendor APM | Two-way |
| Delivery | Local compose, per-PR previews on fixtures, ArgoCD to prod, TestFlight and Play internal | Staging, prod with flags | Two-way |
| Repo | One new monorepo: `proto/ server/ app/ reader/ agent/ helm/` | Repo per part, inside V1 repo | Two-way |
| Spend | Two layers: product caps in dreamer, per-app and global hard caps in the gateway; quiet degrade | Gateway only, dreamer only | Two-way |
| Findings | Computed snapshots with evidence; the reaction is the durable row | Stored with matcher, final refusal | One-way |
| Retrieval | French FTS plus symbol rows; pgvector when an evaluation shows a miss | pgvector now, vector DB | Two-way |
| Hosting | Own cluster throughout | EU cloud, cloud later | Two-way |
| Models | Owned gateway forwarding to commercial models under zero-retention terms | Self-hosted models, hybrid | Two-way |

### Components and communication

Decided in the 2026-11-07 architecture interview. The mechanisms under each flow were added by two
doubt cycles (folded).

**One beat, end to end:**

```
 app    STT partial ─► draft row (local, every partial)
 app    tap send ─► outbox item + idempotency key ─► Push
 API    tx: beat row + operation seq 41 (carries the key) + job upsert ; NOTIFY
 app    ◄── Stream op 41: raw beat, matched to its outbox row by key
 job    claim, fenced lease ─ load slice at claimed version ─ child process
 child  Python ─ llm() ─► gateway ─► model ; returns proposals
 job    tx: validate base version, classify additive, Apply op 42, mark job done
 app    ◄── Stream op 42: the diff, ≤15s p95
```

**Up.**
- The input zone writes a local draft row on every STT partial and restores it on launch. The outbox
  starts at send; the draft covers everything before it.
- `Push` dedupes on `(user_id, idempotency_key)`. Dedupe keys live at least as long as the oldest
  outbox item accepted; older items are rejected.
- `Push` rejects items for a tombstoned dream (`erased`) or an erased user.

**Commit.**
- `domain.Apply` is the only write path, for clients and agents. One transaction writes rows, the
  operation with its per-user sequence, and any job, then sends `NOTIFY(user_id, seq)`.
- `domain.Apply` rejects any write to a tombstoned dream.
- Jobs coalesce: at most one pending job per dream and kind, by partial unique index. A new beat
  updates the pending job (`WHERE status = 'pending'`) and inserts a new one if that touches no row,
  so a beat never lands on a job already running.

**Down.**
- `Stream(cursor, client_op_version)` is a Connect server stream. The hub holds a dedicated LISTEN
  connection, not through pgbouncer, and re-selects `seq > cursor` for every stream after any
  reconnect. Heartbeats run under Cloudflare's idle cut-off (about 100s, unverified).
- A stream closes at the token's `exp`, and on user disable or erasure. The client re-authenticates
  and resumes from its cursor.
- An app that meets an operation version above its own gets `must_upgrade`. It keeps capturing into
  the outbox and stops applying, except for tombstones.
- Operations are kept for a retention window. A cursor older than the window gets a snapshot taken
  at a known sequence in one REPEATABLE READ transaction. Every snapshot lists tombstoned dream ids.
- A phone in the background gets an empty APNs/FCM ping, wakes and pulls from its cursor.
- The reader's BFF opens `Stream` for the session user and relays it as SSE.

**Agent jobs.**
- Postgres queue with `FOR UPDATE SKIP LOCKED`. The lease carries a generation number that the
  commit checks; the job's done mark commits with its proposals, so a re-run of a done job does
  nothing.
- Fair queue per user; narration jobs come first. Narration slices are size-capped.
- Narration jobs make one direct model call and need no sandbox. Interpretation and exploration
  jobs run the REPL in a child process, as below. Both return proposals to `domain.Apply`.
- Base versions are per beat, so a diff on beat N survives the dreamer sending beat N+1.
- One child process per job: wazero `WithMemoryLimitPages`, `RLIMIT_CPU`, high `oom_score_adj`, and
  a wall-clock deadline enforced by SIGKILL from the parent. Host buffers are byte-capped. A shared
  on-disk compilation cache keeps `python.wasm` from compiling per job. Jobs per pod are capped.
- Host functions are JSON lines over the guest's stdin and stdout: stock CPython WASI cannot import
  custom wasm functions (S1, 2026-11-07). `llm()` forwards to the gateway, byte-capped per call, against a per-job allowance
  reserved before the call and settled after. `query()` reads only the preloaded slice, never SQL.
  `log()` writes the trace.
- Corpus reading (D24): `classify` reads one dream per sub-call, in parallel. Every pick carries a
  quote, and the host drops any quote not verbatim in the dream text. Symboles and elements narrow the
  candidates. Untagged dreams are still read. Model-written readings are never evidence.
- On SIGTERM the pod stops claiming, lets running jobs finish within the grace period, and releases
  the rest explicitly.
- An agent job runs only if the user's current consent version allows it.

**Degrade.** Any budget or gateway refusal walks one ladder: smaller model, then smaller step
budget, then skip with a quiet marker. Requeue uses backoff and a cap. A paid run that does not
complete in full releases its entitlement, as V1's analysis token does.

**Gateway.**
- OpenAI-compatible `/v1/chat/completions` with SSE, plus a Connect admin API for budgets and
  `EraseSubject`. Required headers: `X-Ukubi-App`, `X-Ukubi-Subject` (opaque, never the OIDC
  `sub`), `X-Ukubi-Task`, `X-Ukubi-Job`.
- Dreamer holds product caps per user, tier and regime. The gateway holds per-app and global hard
  caps. Both refusals look the same to a job.
- Audit rows hold ids and token counts only. Providers are bound to zero retention and no training.

**Identity.** Follows Wird's ADR-0050 in infra-bootstrap.
- Flutter is a public client: PKCE S256 enforced by policy, one `https` redirect claimed by App
  Links and Universal Links, `offline_access`, an explicit `refresh_token_threshold`.
- The reader BFF is a confidential client.
- Go validates access tokens by JWKS and accepts only the issuers and audiences of the two Dreamer
  providers. It mints nothing. Users are keyed by `sub`.
- Self-service enrollment with email verification into a `dreamer-users` group. Before public
  launch: captcha, rate limit, a French per-domain brand, and the 15+ statement in the prompt.
- Per-PR previews use a separate dev client.
- V1 import proves ownership of the V1 account by a V1 login or a code sent to the V1 address. The
  IdP's verified email is not trusted for this, because a user can change it.

**Erasure, across stores.**
- Order: fence the user's jobs and wait for children to exit, then erase dreamer data, then call the
  gateway's `EraseSubject`, then delete the authentik user. The subject mapping goes last, after the
  gateway confirms.
- A tombstone is an operation that every client applies, even under `must_upgrade`. A permanent
  `tombstone` table backs the `Push` check after operations are pruned.
- Account erasure keeps a wipe marker keyed only by a hash of the device id and device secret. An
  app whose refresh fails asks `DeviceStatus` and wipes its local store on `wipe`.
- The erasure ledger lives outside the backup set. The restore runbook replays it on every store,
  gateway and authentik included, and re-asserts authentik's `core_default_app_access=false`.

**Stores and retention.** Each needs encryption at rest and a stated retention before M2 ends:
Postgres and its backups, the gateway database, agent traces (model-written Python and LLM I/O,
which hold dream text), the child's slice on temporary disk, and the phone's SQLCipher store.
Telemetry holds ids only.

**Service levels.** Raw beat echoed p95 ≤ 300ms, measured on the device. Beat to diff p95 ≤ 15s.
One beat is one OpenTelemetry trace across API, job, child and gateway.


### Mechanisms the doubt review added (folded)

**Erasure is a feature with its own tests.**
- A content-free tombstone (ids and timestamp only) replaces each erased dream. It blocks outbox
  replay from offline devices and propagates the delete to every client.
- An erasure ledger is reapplied after any backup restore, so a restore cannot resurrect a dream.
- Backups expire on a set schedule. Workers recheck that the dream exists before every write.
- Erasure covers operations, snapshots, FTS, symbol rows, images, traces, gateway logs and devices.
- Rule 8 yields: « nothing is lost » holds until the dreamer erases.

**Sync stays honest.**
- Operations carry a per-user sequence, allocated under the per-user lock. A global sequence can
  commit out of order and make a cursor skip a row.
- Clients have a snapshot path for first sync and for falling behind.
- Operations are versioned. An old app that meets an unknown type stops applying and fetches a
  snapshot, and never guesses.

**« Sent » has two visible states.**
- The input zone autosaves continuously, so a dreamer who falls asleep before sending loses nothing.
- The UI distinguishes saved on device from saved on server.
- Agent jobs live in a Postgres queue (`FOR UPDATE SKIP LOCKED`), never in process memory. That also
  removes V1's single-replica constraint.

**Diffs cannot overwrite silently.**
- Every diff carries the base version it was computed from; a stale diff is rejected and re-derived.
- Reversal is a new compensating operation with conflict detection, never a restore of `before`.
- The server decides whether a diff is additive. The agent's label is not trusted.

**RLM is contained.**
- One OS process per job, with memory and CPU limits, so a hang cannot touch the API.
- Per-call byte caps on sub-LM calls limit what generated code can send out.
- Traces are dream content: short retention, included in erasure.
- The gateway does not redact names; redaction damages character matching.

**Budgets degrade quietly.** Per-user caps fire before the global cap. Past a limit, Vu pauses and
agent work queues. Capture always works, and a raw beat never depends on any agent result, including
a provider refusal.

**The disclaimer is static**, so it never depends on classification running.

---

## 3. Data model sketch

A shape to test in M2, not a schema. Every table carries `user_id`.

```
  dream ─< scene ─< beat
    │        │       │
    └────────┴───────┴──── anchor (polymorphic target: beat, scene, dream, symbol)
                              │
       attachment ────────────┤   image, symbol occurrence (portée, déduit), note, trou
       fil ─< message ────────┤   anchored; a fil can emit a diff
       diff ──────────────────┤   status, base_version, before, after, class
       lecture ───────────────┤   noyau text, evidence, snapshot of the reading
       reaction ──────────────┘   durable: kind, anchor, symbol, count, reversible

  vocabulary_entry ─< symbol occurrence      per-user, as in V1
  synthese ─< synthese_passage               reception stroke, source lecture
  finding_snapshot                           evidence dreams, base rate, denominator

  operation    user_id, seq, type, version, dream_id, actor, before, after, idempotency_key
  tombstone    user_id, dream_id, erased_at
  erasure_ledger, job, budget_ledger, consent, subscription, device
  v1_archive   raw_text, chats, readings, prompt_type, language
```

- **Polymorphic attachment is one-to-many.** An anchor set lets a fil keep one anchor and a finding
  hold many. P1 keeps them distinct in provenance and vocabulary.
- **Refusal count key is anchor plus symbol**, not text, so rewording cannot reset it and no matcher
  is needed. After two refusals the agent stops proposing; the dreamer can still ask, and refusals
  stay reversible. A different idea on the same span can be blocked until the dreamer asks.
- **Lexique identity** reuses V1's lesson: write with insert-skip-duplicates plus a read-back, and
  keep the matcher conservative, because a wrong merge is permanent.

---

## 4. Milestones

```
  M0 Grounding ─► M1 Spikes ─► M2 Walking skeleton ─► M3 Narration alpha ──► GATE narration
                     │ kill                                                       │
                     └─ back to owner                                             ▼
         M4 Corpus import ─► M5 Interpretation alpha + M6 Web reader ──► GATE interpretation
                                                                                  │
                                                                                  ▼
                             M7 Exploration design + alpha ──► GATE exploration
                                                                                  │
                                   M8 Platform + compliance + V1 kit              ▼
                                         ─► M9 Closed beta ─► GATE ─► M10 Public ─► V1 sunset
```

### M0 — Grounding

Goal: replace assumption with ground before any code exists.

- [x] Get the owner's go-ahead for a read-only corpus dump from V1 production, and confirm the corpus
      is there. Dumped 2026-11-10: `dreamer-v2/tools/dump-corpus.sh`, kept out of git.
- [x] Measure the corpus: 108 dreams, 33,955 words (median 248), 134 chat messages, 740 vocabulary
      entries, 1,496 elements. Mockup counts held: eau 10, femme 37, peur 30.
- Moved by D25: the narration scenario goes before M3's gate. The walking skeleton replaces the
  traces and its own specification. Provider terms and legal review go to M8.
- [ ] Write the narration scenario: named dreamer, night, screen, with yes or no criteria.

**Exit:** closed by D25 with the open items moved.

### M1 — Spikes

Each spike answers one question with a number. All are throwaway code.

| Spike | Question | Pass | On failure |
| --- | --- | --- | --- |
| S1 RLM | Does RLM in wazero + CPython classify a chunk on real dreams, with a hang and OOM contained, cold start cached, and no OOM reaching the API process? | ≤15s p95, correct on a labelled sample | Owner decides: sandbox, fallback, or budget. No silent switch |
| S2 STT | Is on-device French usable half asleep, on mid-range iOS and Android? | Accuracy on real dictation, acceptable model size | Owner decides: larger model, or server STT when online |
| S3 Sync | Do outbox and cursor survive kills, offline erasure, delayed commits, job coalescing and a cursor older than retention? | Fixtures below all pass | Fix before M2 |
| S4 Gateway | Can the platform gateway enforce two budget layers, stream, and erase a subject? | Budgets hold under concurrent load; `EraseSubject` leaves no row | Adjust scope |

**S1 so far (2026-11-07, synthetic fixtures, macOS; `dreamer-v2/spikes/s1-rlm/README.md`):**
- Containment probes held; start-up is 1s with the compile cache and leaves the latency path with
  a warm pool of one-job children.
- Beats: one direct call beats the REPL, p95 1.45s against 2.85s with gemini-3.5-flash-lite, at
  equal accuracy. Reasoning off matters more than model choice. Since then OpenRouter refuses
  reasoning off for that model; M2 sends effort minimal, and live beats on the real corpus reached
  p95 2.3s (2026-11-11).
- Corpus questions: the REPL wins at 400 dreams (0.74–0.75 against 0.44–0.63) and ties or loses at
  100. It needs parallel sub-calls, a visible budget and a batching `classify` helper; without them
  it lost to its own budget.
- Real corpus (2026-11-10/11, 108 dreams, haiku, D24): one dream per call reaches 0.94 precision
  and 1.00 recall on the mother question. The whole-corpus call invents quotes. The REPL with
  structure is precise and cheap, but its recall stops at the tags.
- Linux (2026-11-11, Docker): under cgroup pressure the kernel kills children, never the parent.
  Guest caps do not bound host memory: a child costs about 160MB plus its guest cap, so size pods by
  jobs x (160MB + cap).
- Still open: the 7am load, a strong root model over a cheap
  sub-model.

**S1 is the main risk.** One write-up reports RLM sub-calls running synchronously, so a 100-chunk scan
costs about 100 times one chunk. CPython WASI builds also have reduced stack and recursion limits.
Both are unverified here. S1 also runs a 7am load replay, because dreamers wake at the same hour.

**Exit:** closed by D25. S1 closes; its open measures run on M2's corpus job. S3 and S4 are built
as real code in M2. S2 moves to M8, with server STT until then.

### M2 — Walking skeleton

The thinnest thing that crosses every boundary, on real infrastructure. Order (D25): Go server and
`proto/` first, so the flow and beats are testable early; CI and deploy after.

- [ ] New repo, CI, image build and deploy to the cluster; Postgres backups running off-site.
- [ ] `proto/` generates Go, Dart and TypeScript with `buf`; `buf breaking` gates CI.
- [ ] authentik clients by blueprint, JWKS validation with issuer and audience pinned, device
      registration with device secret.
- [ ] Gateway platform app deployed through infra-bootstrap, with a stub provider for previews.
      S4's budget and `EraseSubject` checks are its tests.
- [ ] Each store's encryption at rest and retention written down.
- [ ] Flutter: speak, see text in the input zone, send, see a raw beat, offline included. STT runs
      on the server until M8 (D25).
- [x] Go API: idempotent write, operation row, stream to the client. S3's fixtures are its tests.
- [x] One narration job: a direct call attaches symboles through the diff API. Live on 3 real
      dreams: 29 of 30 beats tagged, p95 2.3s, 1 of 106 items dropped by the quote check.
- [x] One corpus job: the REPL answers one question in the sandbox. Strong root measured (D26:
      Sonnet root, haiku sub-calls). The 7am load is still to measure.
- [ ] Erase a dream on every surface, with tombstone.
- [ ] Nocturne tokens ported to Flutter.

**Exit:** the founder records one real dream on a real phone, and erases it, end to end.

### M3 — Narration alpha

- [ ] Beats, scènes, coupes franches, trous, uncertain order.
- [ ] Agent classification: dimension, operation and intent, within budget.
- [ ] Symboles: five categories, portée, déduit, counts.
- [ ] Diffs: silent additive, proposed modification, base-version check.
- [ ] Cliquer vise, parler modifie: the composer's three aim states.
- [ ] Fils anchored to beat, scène, symbole and rêve; a fil can emit a diff.
- [ ] Historique with compensating reversal; « je ne sais plus » becomes a doute.
- [ ] Vu behind a flag, with the pre-generation sexual-content check and its four states.
- [ ] Hidden budgets and quiet degrade.
- [ ] End-of-narration and wake-up entry, designed from the judged scenario.

**Rules changed from the baseline:** rule 1 stands as explicit send, so slide 4a's cut on silence is
void. Rule 8 yields to erasure. Rule 3 runs without Vu if no image route qualifies.

**Gate:** the judged scenario passes on a real night. Explicit send is under test here: if the tap
breaks the feel, it reopens.

### M4 — Corpus import

- [ ] Importer from a V1 dump into `v1_archive`, raw text preserved.
- [ ] Decompose every dream into beats and scènes, in its original language.
- [ ] Chat user turns are recorded statements. Only inferences are marked déduit.
- [ ] Assistant turns and all readings stay archived; other lenses never feed new readings.
- [ ] Re-extract symbols; V1's dream-level elements have no beat location.
- [ ] Decomposition is free and re-runnable, for the same reason V1's extraction is.

**Exit:** the founder's corpus reads correctly in v2, and sample errors are understood.

### M5 — Interpretation alpha

- [ ] Decide vocabulary first: the 21 proposed terms, noyau versus hypothèse, reception verbs.
- [ ] Récit and lecture as two states of one document.
- [ ] Lecture agent: turn lead, closed questions, duration announced.
- [ ] Noyau card, receptions, two déploiements, passer stack.
- [ ] Refusal key and the second-refusal stop.
- [ ] Synthèse written live, gouttière strokes, voice revision.
- [ ] Accepted lecture writes to synthèse, symbole and lexique; inter-dream counts.
- [ ] Résonance marks, question finale as a fil, trajectoire and its corpus query.

**Gate:** the interpretation test passes on a named dream.

### M6 — Web reader

Parallel with M5. SvelteKit reader for récit, synthèse and trajectoire, and for sorting lectures.
Design erasure and consent screens here too; a dreamer must reach them from desktop.

**Exit:** a full interpretation session works on desktop.

### M7 — Exploration design and alpha

Exploration has no model, rules or usable test, so this milestone starts with design.

- [ ] Walk a real exploration moment and define the model and rules.
- [ ] Define lucidity-like dream properties and the base-rate denominator. « lucide » is not an
      object today, and a guessed set can display a plausible base rate and still be wrong.
- [ ] Rewrite the test so it can be judged, including what « survives refusal » means.
- [ ] Separate recorded from inferred across the corpus, visually.
- [ ] Decide how to resist corpus poisoning: a finding that steers later narration manufactures its
      own evidence.
- [ ] Build corpus RLM, finding snapshots with evidence, reactions.

**Gate:** the rewritten test passes on real questions.

### M8 — Platform, compliance and V1 kit

Runs alongside the regimes, and must finish before beta.

- [ ] Subscription, free tier, entitlements. Store billing rules are unverified.
- [ ] Measure unit cost, then set prices and budgets.
- [ ] Consent screen naming every recipient; AI disclosure; DPIA; privacy policy; terms; age statement.
- [ ] Export, plus an erasure audit against a seeded phrase.
- [ ] Provider contracts. No named image provider means launch without Vu.
- [ ] From M0 (D25): read signed provider terms, book the legal review.
- [ ] S2 (D25): on-device French STT spike; then offline transcription.
- [ ] Monitoring, restore drills, on-call for one, security review, penetration test.
- [ ] V1 kit: mail, verified notice, opt-in, export, account deletion, removal of the V1 copy after
      migration. This is new V1 work, within V1's locked decisions.

**Exit:** legal review closed, restore drill passed, V1 kit live.

### M9 — Closed beta

- [ ] Invite testers; V1 users opt in, confirm age and consent, and migrate.
- [ ] Their V1 accounts turn read-only after import.
- [ ] Watch: spend per user, the morning peak, import errors, erasure requests.

**Gate:** the founder's judgment.

### M10 — Public, then sunset

- [ ] Store submissions and launch.
- [ ] V1 sunset 90 days after public launch: export offered, unmigrated data deleted.

---

## 5. Required test fixtures

These encode failures the review found. Each must exist before its feature ships.

| Fixture | Must prove |
| --- | --- |
| Erase on web while a phone is offline, then replay the outbox | Dream stays erased everywhere |
| Erase during a running job | No write lands after erasure |
| Restore a backup, then search for a seeded phrase | Ledger erases it again |
| Delay a lower sequence's commit, read by cursor | No operation skipped |
| Kill app and pod between send and acknowledgement | Dream survives, state is truthful |
| Rotate the local key | No silent loss |
| Reverse a non-latest operation | Conflict detected, later edit kept |
| Mislabelled additive diff | Server rejects it |
| Queued diff landing after a correction | Rejected as stale |
| Provider refuses a dream | Raw beat intact, dream usable |
| Generated code sends the whole corpus to a sub-call | Byte cap stops it |
| Hung or OOM sandbox | Job fails; API unaffected |
| Sexual-content fixtures on Vu | Nothing generated |
| App killed overnight with text in the input zone, never sent | Draft restored on launch |
| Phone offline past op retention while a dream is erased | Snapshot carries the tombstone; dream gone |
| Old app under `must_upgrade` while a dream is erased | Tombstone still applied |
| Account erased while a phone is offline | `DeviceStatus` answers `wipe`; local store deleted |
| Erasure while a job is mid-`llm()` | No write lands; no gateway row survives |
| Job killed after commit, then re-run | No duplicate proposals |
| Lease expires during a slow model call | Late worker's commit fails |
| Twelve offline beats sync at once | One job runs; diffs on earlier beats survive later ones |
| Beat sent while its dream's job is being claimed | Beat processed by a new job |
| Generated code loops on `llm()` | Per-job allowance stops it before spend |
| Child blocks in a host call | Wall-clock deadline kills it |
| Token from another authentik app | Rejected |
| V1 import after changing authentik email to someone else's | Import refused |
| Token expires or user disabled during an open stream | Stream closes |
| Restore gateway and authentik databases | Ledger re-erases; app access flag re-asserted |

---

## 6. Risks accepted

| Risk | Consequence | Owner's position |
| --- | --- | --- |
| No help link or crisis detection | A user in crisis gets no help from the app; app review may object | Accepted, D20 |
| 15+, one global rule | Some countries may require more; vendors may set their own age terms (unverified) | Accepted pending legal review |
| Own cluster for public sensitive data | Uptime, backups and security rest on one person and a home network | Accepted |
| Four runtimes, solo, no deadline | Nothing forces scope cuts | Accepted |
| Subjective gates | Launch can be blocked or rushed by mood | Accepted |
| Exploration before design | Its test cannot be judged yet | M7 |
| Cloudflare terminates TLS | A third party sees dream text in clear; named as a subprocessor in consent | Accepted, D22 |
| authentik is the public login | An IdP outage blocks login, not capture; its directory is shared with cluster operators | Accepted, D22 |
| One pod | A deploy interrupts jobs, which drain or re-run; CPython shares CPU with the API | Accepted, D22 |

**Still unverified, and able to change the plan:** zero-retention availability, especially for images;
flagged-content retention under such terms; single-key enforcement risk; all legal points; RLM
latency; on-device French STT quality; that the corpus is in V1 production; Cloudflare's idle cut-off
on streams; whether authentik re-verifies an email change; per-domain brands in authentik.

---

## 7. First moves

1. Name the judged scenario.
2. Start S1. It carries the largest share of the plan's risk.
3. The corpus is dumped and measured (2026-11-10). S1's corpus questions are closed by D24.
