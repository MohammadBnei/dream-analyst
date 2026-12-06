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
anything the founder sees. Server before app. The first five slices make images testable end
to end; the reading follows.

| # | Slice | Repo | Needs |
| --- | --- | --- | --- |
| 0 | Venice route on llm-gateway-private for dreamer: image generation, the vision model; zero-retention terms written down | infra-bootstrap (founder merges) | — |
| 1 | Image store: S3 bucket on Garage, per-user encryption key (erasure = delete the key), signed short-lived URLs on the sync stream | dreamer-v2 server, infra | 0 |
| 2 | Vu server: `scene_image` versions, job kind `image` (prompt writer + sexual check + generation), triggered by narrate when a scène gains something to see; first version silent, later ones as an image diff; daily image quota; ops on the sync stream | dreamer-v2 server, proto | 1 |
| 3 | ukubi-ui viewer: one-tap full screen for images and mermaid, Flutter and web, fixtures | ukubi-ui | — |
| 4 | Vu app: image item in the flow, the four states (prêt, en cours, en file, échec), the abstract mark, the viewer, the image avant / après card and historique undo | dreamer-v2 app | 2, 3 |
| 5 | Agent sight: vision read after an image is ready when the agent asks for it; questions marked « vu · d'après l'image »; a Say aimed at an image yields a récit proposal and a new image | dreamer-v2 server, app | 4 |
| 6 | Lecture server: vocabulary first (the 21 terms, noyau versus hypothèse), lecture job and chat, noyau proposals on spans, receptions, refusal rules, synthèse writes, start after the fin recap and from the menu | dreamer-v2 server, proto | — |
| 7 | Lecture app: the lecture state of the document (p1 rule A), noyau card, four receptions, synthèse view, ending by leaving or deciding | dreamer-v2 app | 6 |
| 8 | Visual memory: traits and portrait per lexique entry, variants, symbole sheet, fed to prompts and to the reading | dreamer-v2 server, app | 5, 6 |
| 9 | HQ at the end of the reading: the scènes it touched most, 20 per month | dreamer-v2 server, app | 2, 7 |
| 10 | Sketches: photo or gallery aimed at a scène, vision read, seed for the image | dreamer-v2 app, server | 5 |
| 11 | Web viewer adopted in the game and fleet | ukubi-game, agent-fleet | 3 |
| 12 | End-to-end QA on the emulator with real models, one real night | all | 4–9 |

The game and fleet adoption (11) waits for the interaction rethink unless the founder says
otherwise; the web component ships in slice 3 regardless.

## How an image is made (slice 2)

1. Narrate commits beats. When a scène gains a place, a figure, an object, light or colour,
   narrate sets `wants_image` on the scène (its existing call, no extra model call).
2. A job `image` per (user, dream, scène), coalesced like the other jobs, so a burst of beats
   makes one image.
3. The prompt writer (a cheap text model) reads the scène's beats, the visual memory of the
   people and places in it, and the house style, and returns `{prompt, mood, sexual: bool}`.
   The dreamer's hedges stay hedges: what the récit does not say, the prompt leaves vague.
4. `sexual: true` makes the prompt an abstract mood image and sets the mark.
5. Generation on the cheap model; the bytes go to the image store; a `scene_image` version is
   written; an operation tells the app.
6. The first version applies at once. A later version is a diff of kind `image` that waits
   for Appliquer, the same card as text.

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

## Open, to settle in the doubt round

- Image storage: Garage holds only one replica today (rf1). Is that acceptable for dream
  images in the alpha, given erasure works by deleting the per-user key?
- Cost per dream at the cheap tier: about 3–6 scènes with refinements at $0.01, plus a vision
  read now and then: under $0.15 a dream.
- The reading's 21 vocabulary terms: decided in slice 6, with the founder.
