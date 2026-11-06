# Dreamer v2 — build plan

Living document. Last rewrite: 2026-11-06. Decisions behind it: D17–D21 in `00-decision-log.md`.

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
  PHONE (Flutter)                          HOME CLUSTER
  ┌──────────────────────────┐             ┌──────────────────────────────────────────┐
  │ on-device French STT     │             │ Go API                                   │
  │ input zone, autosaved    │  outbox     │  ├─ idempotent writes                    │
  │ encrypted local store    │ ──────────► │  ├─ one diff + operation API             │
  │ outbox + idempotency     │             │  └─ operation stream, per-user cursor    │
  │ local dream copy         │ ◄────────── │                                          │
  └──────────────────────────┘  operations │ Postgres                                 │
                                           │  ├─ rows + typed operations              │
  DESKTOP (SvelteKit reader)               │  ├─ job queue, tombstones, erasure ledger│
  ┌──────────────────────────┐             │  └─ French FTS + symbol counts           │
  │ read récit, synthèse,    │ ◄─────────► │                                          │
  │ trajectoire; sort lectures│            │ Go workers ─ spawn per job               │
  └──────────────────────────┘             │  └─ OS process, memory limit             │
                                           │     └─ wazero + CPython WASI + one       │
                                           │        user's data, no network           │
                                           │                                          │
                                           │ LLM gateway: routing, budgets, audit     │
                                           └───────────────┬──────────────────────────┘
                                                           │ zero-retention terms
                                                           ▼
                                              commercial models, image provider
```

### Decisions

| Area | Choice | Rejected, and why | Door |
| --- | --- | --- | --- |
| Dream store | Postgres rows plus one typed operation per change, same transaction. Rows are truth; no replay promise | Event log: event versioning, hard erasure. CRDT: agent diffs harder to review | One-way |
| Voice loop | Explicit send, raw beat at once, agent result within ~15s p95 | Auto on silence: misheard text lands. End of session: loses the live document | Two-way |
| Offline | On-device STT plus local outbox; agent runs after sync | Audio-only capture: no offline beats. Online only: lost dreams | One-way |
| Agents | RLM in every regime, all writes through one API, no fallback | Three roles, one tiered agent | Two-way, S1 decides |
| Sandbox | wazero + CPython WASI | gVisor, Firecracker, Starlark | Two-way, S1 decides |
| Clients | Flutter for phones; separate SvelteKit reader for desktop | Flutter web: weaker prose. Native: two apps | One-way |
| Server | Go + Postgres | TypeScript, Python | One-way |
| Sync | Outbox up, operation stream down, per-user cursor | Redis pub/sub, polling | Two-way |
| Spend | Hidden per-user and global budgets; quiet degrade | Dream counts, global cap only | Two-way |
| Findings | Computed snapshots with evidence; the reaction is the durable row | Stored with matcher, final refusal | One-way |
| Retrieval | French FTS plus symbol rows; pgvector when an evaluation shows a miss | pgvector now, vector DB | Two-way |
| Hosting | Own cluster throughout | EU cloud, cloud later | Two-way |
| Models | Owned gateway forwarding to commercial models under zero-retention terms | Self-hosted models, hybrid | Two-way |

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

- [ ] Get the owner's go-ahead for a read-only corpus dump from V1 production, and confirm the corpus
      is there (assumed, never verified).
- [ ] Measure the corpus: dream count, length, chat density, real symbol counts. The mockup counts
      are placeholders.
- [ ] Write the narration scenario: named dreamer, night, screen, with yes or no criteria.
- [ ] Trace four or five scenarios end to end across P1, P2 and P3, and record where each stalls.
- [ ] Specify the walking skeleton.
- [ ] Read signed terms for each candidate model and image provider: retention, flagged-content
      exceptions, minimum age, transfers, enforcement on a single org key.
- [ ] Book a legal review. Bring: Art. 9 consent, DPIA, transfers, age, AI disclosure, store rules.

**Exit:** scenario written, corpus measured, skeleton specified, provider shortlist exists.

### M1 — Spikes

Each spike answers one question with a number. All are throwaway code.

| Spike | Question | Pass | On failure |
| --- | --- | --- | --- |
| S1 RLM | Does RLM in wazero + CPython classify a chunk on real dreams, with a hang and OOM contained? | ≤15s p95, correct on a labelled sample | Owner decides: sandbox, fallback, or budget. No silent switch |
| S2 STT | Is on-device French usable half asleep, on mid-range iOS and Android? | Accuracy on real dictation, acceptable model size | Owner decides: larger model, or server STT when online |
| S3 Sync | Do outbox and cursor survive kills, offline erasure and delayed commits? | Fixtures below all pass | Fix before M2 |
| S4 Gateway | Can a small Go gateway enforce budgets and stream? | Budgets hold under concurrent load | Adjust scope |

**S1 is the main risk.** One write-up reports RLM sub-calls running synchronously, so a 100-chunk scan
costs about 100 times one chunk. CPython WASI builds also have reduced stack and recursion limits.
Both are unverified here. S1 also runs a 7am load replay, because dreamers wake at the same hour.

**Exit:** every spike passed, or the owner has decided again.

### M2 — Walking skeleton

The thinnest thing that crosses every boundary, on real infrastructure.

- [ ] New repo, CI, image build and deploy to the cluster; Postgres backups running off-site.
- [ ] One schema generates Go, Dart and TypeScript types.
- [ ] Auth and device registration.
- [ ] Flutter: speak, see text in the input zone, send, see a raw beat, offline included.
- [ ] Go API: idempotent write, operation row, stream to the client.
- [ ] One job: RLM attaches one symbol through the diff API.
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

**Still unverified, and able to change the plan:** zero-retention availability, especially for images;
flagged-content retention under such terms; single-key enforcement risk; all legal points; RLM
latency; on-device French STT quality; that the corpus is in V1 production.

---

## 7. First moves

1. Authorize the read-only corpus dump.
2. Name the judged scenario.
3. Start S1. It carries the largest share of the plan's risk.
