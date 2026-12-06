# Vu and lecture: the build plan

Status: draft for the founder, 2026-12-06. Decisions from seven interview rounds the same
day (D37). Goal, in the founder's words: "incorporate image generation and interpretation so
we can start testing the full end to end product".

## What the founder decided

### Vu (images)

| Topic | Decision |
| --- | --- |
| Purpose | Images give a visual sense to **both** the agent and the dreamer |
| When | **While the dream is told**: a first image as soon as a scène has something to see, refined when a beat adds a visual detail. This overrides mockup 3b (« la génération attend la fin de la narration ») |
| How many | **One image per scène**, updated in place |
| Where | An item in the discussion flow at the scène; one tap opens it full screen |
| Changes | Text rules: the first image lands silently; every later change (agent's or the dreamer's) is an avant / après card, Appliquer or Non, undoable in the historique |
| A correction from the image | « non, plus sombre, il y avait des lits » does **both**: a proposed récit change and a new image. Images pull out details the dreamer had not said |
| Agent sight | Its own prompt always; a vision read of the generated image when it sees fit; it may ask about what the picture invented (« elle brillait, dans ton rêve ? ») |
| House style | One style for every dream: **C · pastel onirique** (soft pastel and gouache on toned dark paper, grainy chalk, low detail, vignette into a dusk blue ground, violet and pale gold light); the scène's mood moves light and colour inside it. Canvas: claude.ai/artifact/N7N7M4ZbXpxSoWjgZkL99r |
| Sexual content | Checked before generation; on a hit, an **abstract** mood image, with « une partie de la scène n'est pas montrée ». The récit is never touched |
| Real people | Drawn from the dreamer's description only; a face if one is described |
| Budget | A cheap model during the telling, no per-scène cap, the daily quota only. **High quality** is offered at fin du rêve for the scènes the reading touched most; **20 per month** |
| Provider | **Venice** |
| Visual memory | A person or place (lexique entry) keeps the visual traits the dreamer confirmed (text) and a portrait (an accepted image), with **variants** when a dream changes their look. Seen and changed on the symbole: aim, speak, avant / après, historique. The reading may cite it |
| Sketches | The dreamer can bring a drawing by photo or gallery, aimed at a scène; the agent reads it with vision and it can seed the image |
| V1 corpus | No automatic images; the dreamer asks per scène |
| Viewer | A shared full-screen viewer in ukubi-ui for images **and mermaid diagrams** (one tap, full screen), **Flutter and web now** |

### Who gets images (founder, 2026-12-06, after the plan)

Images are costly, so they are a privilege:

- **Special users**, marked by an admin (`account_setting.image_tier = special`, admin RPC,
  logged like the moderation override), get everything above: automatic images while
  telling, refinements, the vision read, and high quality (20 a month). **HQ is for special
  users only.**
- **Regular users**, those who told a dream on **8 or more different days in the last 30**
  (rolling, checked when they ask), get **3 images a month**. Nothing is automatic: under a
  scène with something to see, a quiet « voir cette scène · 2 ce mois-ci » offer; a tap spends
  one and makes the cheap image (safety check and vision read included). Works on old dreams
  too. A new version of that image, asked by the dreamer, spends another; the agent never
  refines on its own for them, and offers no HQ.
- **Everyone else**: no images. No offer is shown; the récit is unchanged.
- The month is the calendar month in Paris time; unused images do not carry over.

### Lecture (the reading, M5)

| Topic | Decision |
| --- | --- |
| What | The Jungian reading of p1-ui-ux.md: noyau cards on spans, receptions, a synthèse that writes itself |
| Start | **Automatically at fin du rêve**, after the recap; from the dream menu on any dream, V1 imports included |
| Receptions | All four: ça me touche, ça m'intéresse, non (struck, kept visible, one reproposal), passer |
| Shape | A **chat**: open-ended, it ends when the dreamer leaves or decides to end it |
| Images | Material a noyau can cite (confirmed details only), and the visual memory above |
| End order | Recap, then the reading, then the HQ offer |

## Slices

One PR per repo per slice, fresh review, green CI, a hands-on emulator look before merging
anything the founder sees. Server before app. Vu ships behind the `vu.enabled` setting, off
until an APK that knows the new operations is out (operation version 7; an older APK stops
syncing at the first unknown op, D33). Slices 1–2 build against a fake provider and a dev
bucket, so they do not wait on the founder's infra merge (slice 0). Slice 6a can start now.

| # | Slice | Repo | Needs |
| --- | --- | --- | --- |
| 0 | Venice route on llm-gateway-private for dreamer: passthrough for image generation and edits, the vision model on the chat route, private models only | infra-bootstrap (founder merges) | — |
| 1 | Image store: S3 bucket on Garage, **per-dream** key (erasing a dream or the account deletes its keys and objects), an object tombstone and a sweeper, an authenticated fetch endpoint that streams decrypted bytes | dreamer-v2 server, infra | — |
| 2 | Vu server: entitlement (special, regular with 3 a month, none) checked before any call; scènes flagged `wants_image` by narrate, one `image` job per dream working through flagged scènes, separate safety classifier, prompt writer, image client (binary replies, its own timeout), `scene_image` versions with their own ops, quota keys | dreamer-v2 server, proto | 1 |
| 3a | ukubi-ui image viewer: one-tap full screen, takes bytes, Flutter and web | ukubi-ui | — |
| 3b | ukubi-ui mermaid in the same viewer: web via mermaid.js, Flutter via a webview with mermaid bundled offline | ukubi-ui | 3a |
| 4 | Vu app: the « voir cette scène » offer and the count left for regular users, image item at the scène, the four states, the abstract mark, bytes fetched on view and cached in app files (deleted on DreamErased), the image card (Appliquer / Non) and historique undo | dreamer-v2 app | 2, 3a |
| 5 | Agent sight: the image job reads the first version of each scène with vision and stores a note; relance may ask one « vu · d'après l'image » question per scène; a Say aimed at an image | dreamer-v2 server, app | 4 |
| 6a | ~~Lecture chat~~ (built in dreamer-v2 #16, replaced by 6a′ per D38):  a lecture fil on the rêve, started when the close job ends (paused if a new beat reopens the dream), and from the menu; reuses the fil reply job | dreamer-v2 server, app | — |
| 6a′ | Lecture as three blocks (D38): « Les images », « La lecture », « Pour toi », one per tap after the recap; per-block reactions (ça me touche / non) and replies that steer the next blocks; narration nudges every 2–3 lines | dreamer-v2 server, app | 6a |
| 6b | Noyaux: span anchor (beat id plus a verbatim quote, checked like D24), noyau state, four receptions, the refusal key on anchor plus symbole and the second-refusal stop | dreamer-v2 server, app | 6a |
| 6c | Synthèse: its table, operations, the document view, writes from accepted noyaux | dreamer-v2 server, app | 6b |
| 8 | Visual memory: traits and portrait per lexique entry, variants, symbole sheet, fed to prompts (portrait as a reference image) and to the reading | dreamer-v2 server, app | 5, 6b |
| 9 | HQ at the end of the reading: the scènes it touched most, 20 a month (a monthly sum over the daily quota rows) | dreamer-v2 server, app | 2, 6a |
| 10 | Sketches: photo or gallery aimed at a scène, EXIF stripped, safety check on the vision read, seed for the image | dreamer-v2 app, server | 5 |
| 11 | Web viewer adopted in the game and fleet (with the interaction rethink) | ukubi-game, agent-fleet | 3b |
| 12 | End-to-end QA on the emulator with real models, one real night | all | 4–9 |

Out of this plan, listed so nobody assumes them: rule E's writes into symbole and lexique
counts beyond the synthèse, résonance marks, trajectoire, the microphone on « ça me touche »,
and the M4 corpus import (V1 dreams seeded today may have no scènes; a reading from the menu
on such a dream reads its beats).

## How an image is made (slice 2)

1. Narrate commits beats. When a scène gains a place, a figure, an object, light or colour,
   narrate sets `wants_image` on the scène in its existing call.
2. One `image` job per (user, dream), coalesced like the other kinds; it works through every
   flagged scène.
3. **Safety first, on the source text.** A classifier call reads the scène's beats and
   returns: sexual content, nudity, sexual violence or abuse, a minor in a vulnerable scene.
   A parse failure, a truncation or a refusal counts as a hit (fail closed). A hit is
   **sticky for the scène**: every later version, HQ, portrait and sketch seed there stays
   abstract, and the abstract prompt is built by the server from a mood enum, so none of the
   scène's words reach Venice. No vision read of an abstract image.
4. Otherwise the prompt writer reads the beats, the visual memory of the people and places in
   the scène, and the house style, and returns the prompt. Hedges stay hedges.
5. Generation with `safe_mode` on as a second net: a blurred result becomes the abstract
   image. Every version stores its prompt, seed and model, so a lost object is re-rendered.
6. `scene_image` versions carry their own status and operations (`ImageProposed`,
   `ImageResolved`); only the card UI is shared with text diffs, whose table is per beat. The
   first version applies at once; later ones wait for Appliquer. One pending version per
   scène, a newer one marks the pending one stale. The base check is a hash of the scène's
   beats when the prompt was written: if they changed, the result is dropped and the scène
   re-flagged. Reversing restores the previous version; undoing the first image dismisses it
   so narrate does not remake it at once. Two refused versions stop automatic refinement of
   that scène; the dreamer can still ask.
   **Per-account override (founder, 2026-12-06):** an admin can turn image moderation off
   for a specific account. Off means sexual content and nudity between adults are drawn, the
   scène is not made abstract for them, and Venice `safe_mode` is off for that account's
   calls. **The minors check never turns off**: a minor in a sexual or vulnerable scène, or
   any doubt about age, stays abstract for every account; sexual violence stays abstract too
   unless the founder decides otherwise. The flag lives on the account
   (`account_setting.image_moderation`, default on), is set only by an admin (authentik group
   `platform-admins`, through an admin RPC, never from the app's own settings), and every
   change is logged with who and when. Venice models that refuse or black out adult content
   still do; the override picks a model that allows it.
7. Every running image job rechecks erasure before it writes, and deletes its own upload if
   the dream is gone.
8. Quota: each call has its own key (classifier, prompt, image, vision). Over quota, images
   **wait** for the next quota day like narration (D32).

A Say aimed at an image picks a beat in the scène and proposes a revision or an insert, run
through the safety check; the image is remade only when that proposal is accepted. A scène
dropped by an edit takes its image with it; undoing the edit brings both back.

## Venice: what it offers (checked 2026-12-06, docs.venice.ai and live calls)

- **Generation.** Native `POST /api/v1/image/generate` (seed, style preset, negative prompt,
  `safe_mode`, `return_binary`) and OpenAI-compatible `POST /api/v1/images/generations`.
  Cheap tier `z-image-turbo` $0.01, 300 requests a minute on our key; HQ `flux-3-1-image`
  2K $0.07. An unknown model name on the compat route silently falls back to Venice's
  default: the server must pin and check the model.
- **Edits and references.** `/image/edit` and `/image/multi-edit` (a base image plus up to
  5–14 reference images, no mask), from $0.02 (`flux-3-1-image-fast-edit`,
  `qwen-image-2-1-turbo-edit`). This covers portraits (slice 8) and sketch seeds (slice 10).
  Likeness quality is untested.
- **Vision.** 91 chat models accept `image_url` parts; cheap ones at about $0.10 per million
  input tokens. A vision read costs well under a cent.
- **Privacy.** "Prompt and response content is processed for inference only and is not
  retained after the request completes" (docs.venice.ai/overview/privacy). Billing metadata
  is kept. Each model carries `privacy: private | anonymized`: Dreamer uses **private** models
  only, and the server refuses others.
- **Moderation.** No moderation endpoint. `safe_mode` blurs adult output and says so in
  `x-venice-is-blurred`; some models black out or answer 422 (charged). Dreamer checks the
  prompt itself in the prompt-writer call (step 3) and keeps `safe_mode` on as a second net:
  a blurred result becomes the abstract image.
- **Gateway.** agentgateway has no images route type; its passthrough forwards unknown paths
  as-is, without token metrics or body policies. Slice 0 proves it on the private instance
  or falls back to a dedicated route; budgets for images stay in dreamer (the daily quota and
  the 20 HQ a month).

## Open

- Garage holds one replica today (rf1) and lost blocks on 2026-12-04. Generated images can be
  re-rendered from their stored prompt and seed; **sketches cannot**. Default: back sketches up
  with the database backups; the founder can accept their loss instead.
- Cost per dream at the cheap tier: 3–6 scènes with refinements, each image about 3 calls
  (classifier, prompt, image at $0.01), a vision read per scène, and charged 422s: about
  $0.20 a dream.
- The reading's vocabulary (21 terms, noyau versus hypothèse): decided in slice 6b with the
  founder.
- The reading as a chat overrides p1: rule C (« tu ne rédiges qu'une fois »), the announced
  ~15 min, the question finale as the only place to write, and passer's progress bar. Recorded
  in D37.
