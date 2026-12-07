# Decision log — Dreamer

Append-only. Dated. Never edited, only read backwards.
One entry per decision: what was decided, why, what it closes.
Superseded thinking survives here and nowhere else.

---

## 2026-09-20 · D1 — This project is research, not implementation

**Decided.** The Claude project is for understanding and imagining the system before building it. No code, no stack proposals, no implementation plans unless explicitly asked.

**Why.** Enki wants the mental model formed first. Claude Code runs on another machine and has a different grain: pointed at a research question it produces artifacts instead of understanding.

**Closes.** Whether to do this research inside the repo with Claude Code. Not yet — see D8.

---

## 2026-09-20 · D2 — The frame is three planes

**Decided.** All work sits on P1 (UI/UX), P2 (technical system), or P3 (agentic system), or on an intersection between two.

**Why.** Enki works alone and manages the project himself; the frame exists to prevent drift and to make it visible when a discussion has moved without being noticed.

**Closes.** The shape of the research. Not the content of any plane.

---

## 2026-09-20 · D3 — The intersections are the workspace; the centre stays unnamed

**Decided.** The three pairwise intersections are where decisions are forced. Something may sit where all three meet; it is not named, and will not be named on purpose. A candidate is flagged, not declared.

**Why.** Enki does not have the vision for the centre yet and wants it to arrive on its own rather than be manufactured.

**Closes.** Nothing. Deliberately leaves an opening.

---

## 2026-09-20 · D4 — Two fixed premises

**Decided.**
1. The cost of capture at 4am is the first test of any decision, on all three planes.
2. The corpus (100+ dreams, interpretations, clarification chats) is the ground against which claims are tested.

These are argued *from*, not *about*.

**Why.** (1) is the named failure of V1: a dream entered as one block of typing, ~15 minutes, tedious, so most dreams went unrecorded. (2) the corpus already exists and makes empirical claims testable rather than imagined.

**Closes.** Re-litigating why the rewrite exists.

---

## 2026-09-20 · D5 — Everything else is reopenable, including the eight rules

**Decided.** The narration model in the PDF (iteration 12, eight rules) is the current baseline for P1, not settled ground. When P2 or P3 puts a rule under tension, the tension is named plainly rather than designed around.

**Why.** The eight rules were derived on P1 alone. They have not yet been costed against a data model or an agent's latency.

**Closes.** Nothing.

---

## 2026-09-20 · D6 — English for thinking, French vocabulary frozen

**Decided.** All research and discussion in English. The product is French. The domain vocabulary stays exactly as it stands — *beat, scène, rêve, narration, vu, symboles, portée, fil, trou, coupe franche, déduit, doute, historique* — untranslated. A genuinely new term is proposed as a term and waits.

**Why.** Enki's stated view: English is the better language for research and thinking, French for imagination. Multi-language for the product is a long-term perspective, not a current concern.

**Closes.** Language of the instructions, of the discussion, and of the domain terms.

---

## 2026-09-20 · D7 — Two document types with opposite rules

**Decided.** An append-only dated decision log (this file), plus four plane documents — P1, P2, P3, intersections — each rewritten whole when that plane moves. Invalidated content disappears from a plane document entirely and survives only here. Claude proposes updates at the end of a session; Enki replaces the project files himself.

**Why.** Append-only documents become unreadable and self-contradictory. A record of how we got here and a statement of where we are want opposite rules, so they are separate files.

**Open inside this decision.** Giving the intersections their own file avoids duplicating them across three, but puts the most active material in the file touched most often. Reopen if it proves wrong in practice.

---

## 2026-09-20 · D8 — Stay in chat for now; move to Claude Code when the documents stop changing shape

**Decided.** Research continues in the Claude project. The move into the repo happens when the plane documents stop changing shape and start accumulating detail.

**Why.** This phase is dialogue-shaped and benefits from inline diagrams. At the switch, git becomes the decision log for free — dated, append-only, never rewritten — and the plane documents become markdown in the repo.

**Closes.** The "should I switch now" question, for now.

---

## 2026-09-20 · D9 — The research moves into the repo

**Decided.** Research continues in Claude Code, inside the repo, with the five
documents in v2_research/ as working files. Supersedes the timing set in D8.

**Why.** The documents are the working surface, and chat cannot edit them —
every update meant a manual re-upload. In the repo they are editable in place
and git carries the dated, append-only history for free.

**Cost accepted.** Inline diagrams are lost, and Claude Code's grain pulls
toward implementation. The dreamer-research skill exists to counteract the
second.

**Closes.** Where the research happens.

---

## 2026-09-20 · D10 — The session ritual and the phase's end

**Decided.** Appetite: ten sessions of one hour, fixed time and variable scope.
Each session opens on one concrete moment of the built world, walked twice —
pre-parade, then pre-mortem on the same moment, with a failure nobody designed
for. Each session closes with a fixed sequence: dispositions, claim promotions,
log entries with consequences, plane rewrites, next moment, commits. The phase
ends on four checks and hands over one vision document in the register of the
narration mockups, its final section specifying the walking skeleton.

**Why.** A research phase has no natural end and otherwise stops at boredom.
Projection into a finished world is a known method — Amazon's working-backwards
press release, Klein's pre-mortem — and it is the register Enki will sustain for
ten hours, which a risk register is not.

**Term proposed.** *Pre-parade* — Enki, 2026-09-20. Project-local, paired with
Klein's pre-mortem. Not an established method; not to be presented as one.

**Cost accepted.** Ten hours buys the most valuable incomplete model, not a
complete one. The vision document sits outside the appetite and is not counted
in it. Claude Code's register is terser than the imaginative mode this phase
asks for; section 6 exists to counteract that, and if it fails to, the opening
half of each session moves elsewhere.

**Closes.** When the research phase is done, and what it hands over.

---

## 2026-09-20 · D11 — Use is three regimes, not one

**Decided.** Dreamer's use is segregated into three regimes: **narration**,
**interpretation**, **exploration**. Each has its own intent, its own budget and
its own rules. They cut across all three planes rather than sitting on P1 alone.

- *narration* — 4am, half asleep, a tired hand. Intent: get it down. Zero wait,
  zero choice. The agent edits while the dreamer speaks.
- *interpretation* — later, one dream. Intent: make sense of it. Some wait, some
  choice. The agent proposes a reading.
- *exploration* — thirty dreams deep. Intent: find what recurs. Real wait is
  acceptable and choice is the point. The agent proposes findings and is refused.

**Decided.** The 4am premise (D4, premise 1) governs **narration**.
Interpretation and exploration each need their own first test. **Neither is
written.** Until one is, a decision taken inside those regimes has no test at
all, and the honest answer is to say so.

**Decided.** The eight rules (D5) were derived inside narration only. They are
not a general model of the product. Before applying a rule, name the regime.

**Why.** The regimes were being collapsed into one, and the collapse was
invisible because every worked example sat in narration. A moment in exploration
— the dreamer awake, thirty dreams in, actively interrogating his own corpus —
does not obey the narration budget at all: there the dreamer *wants* to choose,
and waiting is not a defect. Applying the 4am test there would have killed the
regime's whole point, and applying narration's rules there silently mis-shapes
what gets built.

**Cost accepted.** The scope on premise 1 creates an escape hatch: any slow or
heavy feature can be relabelled "exploration" to get out from under the only
fixed test the project has. The cost is real and is accepted because the
alternative — one budget for three different bodies at three different hours —
was already producing wrong answers. Mitigation is to write the other two tests,
which is now owed work and is not yet scheduled.

**Cost accepted.** The three-way split is decided as a *distinction*; every
detail of each regime is undecided. Stating the distinction in the plane
documents before the details exist risks the sketch being read as settled.

**Open.** Whether the transitions between regimes are themselves designed
objects, or merely the absence of one regime and the presence of another.

**Closes.** Whether there is one mode of use or several. Supersedes nothing;
scopes D4's first premise and bounds D5's eight rules.

---

## 2026-09-20 · D12 — An open item is retired only by a log entry

**Decided.** An item in a plane document's *Open* section may not disappear in a
rewrite. It is removed only when a dated log entry names it and says it was
retired, accepted, or deferred to the build — the same three dispositions the
phase-end check in D10 requires.

**Why.** The plane documents are rewritten whole and invalidated content is
deleted outright (D7). That is correct for *settled* content, which survives in
the log. It is wrong for open questions, which were never written to the log at
all: a question dropped in a rewrite leaves no trace anywhere, and D10 ends the
phase on every open risk being retired, accepted or deferred. A question that
evaporated is none of the three, and nothing would detect it.

**Rejected.** A fourth document holding open questions. The plane documents and
`intersections.md` already carry them, and `intersections.md` exists precisely to
stop edges being duplicated across three files or dropped between them. A second
surface reintroduces the duplication it was built to prevent, and gives two
places to forget to update.

**Cost accepted.** Retiring a question now costs a log entry, so it is no longer
free to tidy one away. That friction is the point, and it will occasionally be
paid on a question that genuinely deserved deleting.

**Closes.** How open questions survive whole-document rewrites. Supersedes
nothing; qualifies D7's delete-outright rule for *Open* sections only.

---

## 2026-09-22 · D13 — The session opens on the moment and its PPM

**Decided.** A session opens on the moment and its PPM (pre-parade, then pre-mortem on the same
moment). The table of contents is written from what the two walks demanded, never before them.
Enki supplies the moment unprompted; Claude proposes none, and never asks which regime a moment
sits in — it reads the regime off the moment and names it back for confirmation. If a session
opens without a moment, Claude asks for the moment, not for the regime.

**Why.** Opening on regime-and-agenda selection made every session start as administration — the
register §6 already names that as failure. The two walks are what the session is for; the agenda
is their output.

**Rejected.** TOC first — the complaint itself. An explicit backcast step emitting build steps —
roadmap-shaped, §0 bans it. Claude proposing the moment — steers every session into narration.
Killing the TOC — nothing left for §7 step 1 to close against.

**Cost accepted.** Scope is unknown until the two walks are done, so the hour is less predictable
and a PPM can open more than an hour holds; the TOC is then also the cut. And **Claude now decides
which regime's budget applies**, by reading it off the moment rather than being told. That is the
escape hatch D11 named — a heavy feature landing under a looser regime — now reachable by
misreading instead of by argument. Naming the regime back is what keeps the correction cheap.

**Also recorded.** This change edits `.claude/skills/dreamer-research/SKILL.md`, which is not one
of §4's five documents. It is written on Enki's explicit instruction; §0's existing exception
covers the no-code list, not this rule.

**Closes.** The order of the ritual. **Supersedes D10's close-sequence step 5** — "propose the
next session's moment in one line" — replacing it with a narrower step that names material and
leaves the moment to Enki. Qualifies D10 elsewhere; supersedes nothing else.

---

## 2026-09-22 · D14 — The first test is the feel, not the cost at 4am

**Decided.** Narration is judged first by whether it feels **immersive and fun** — not like a
school dissertation. 4am is an example of the hour where that feel is hardest to hold, and it
stays an example. It is not the test, and the test is not "on all three planes".

**Why.** 4am was an illustration that hardened into the premise by repetition — exactly what §3
warns about — and every document downstream inherited it: P1 called it « the test (decided, fixed
premise) », P2 said it applied there too, intersections.md argued from « the dreamer must never
wait », and §8 ended the phase on it having a measurable scenario. A cost test optimises for
cheapness. Cheap and dull is the failure V1 shipped: fifteen minutes of typing was not expensive,
it was a school exercise where an experience belonged.

**Cost accepted.** A cost test is mechanical — anyone can apply it and get the same answer. A feel
test is not, and without something pointable every decision becomes taste, which is a worse failure
mode than the one being fixed. §8 therefore keeps demanding at least one concrete scenario that can
actually be judged. Until one exists, the feel premise is a direction, not an instrument, and
saying so is the accurate answer.

**Closes.** What the first test of a decision is. **Supersedes D4's first premise as framed.** D4's
second premise — the corpus is the ground — is untouched and still stands.

---

## 2026-09-22 · D15 — The appetite is an estimate, not a cap

**Decided.** Ten sessions of roughly an hour is a projection of how long this phase takes, not a
fixed budget that ends it. The phase ends on §8's four checks, not on a count.

**Why.** Enki's own statement. D10 recorded the appetite in Shape Up's hard sense — "fixed time,
variable scope" — which was never the intent.

**Cost accepted.** The cap was doing real work: a research phase has no natural end and otherwise
stops at boredom. Removing it removes that brake, and §8's four checks now carry the whole load of
ending the phase. If they turn out not to bite, the phase can run indefinitely, and nothing else
will notice.

**Closes.** Whether the ten sessions bound the phase. **Supersedes D10's "fixed time and variable
scope" clause**; the rest of D10 stands.

---

## 2026-09-22 · D16 — The interpretation regime has a baseline

**Decided.** The lecture model — mockup deck iterations 13, 14 and 15, committed at `b891655` —
is P1's baseline for the **interpretation** regime. Standing: decided as baseline, reopenable,
**derived inside interpretation only**. Promoted by Enki, directly asked, 2026-09-22 (§7 step 2).

D5 is deliberately **not** cited for it. D5 names narration's PDF, iteration 12 and eight rules;
citing it here would widen an append-only entry from outside the file, which §4 forbids.

**Why.** The regime had an intent and nothing else. The deck now carries a worked model: six rules,
an inverted three-station loop, the noyau and its two déploiements, the synthèse written live, the
trajectoire, and a question finale that reopens the document.

**Retires.** P1's open item « The interpretation regime is undesigned. Intent only: make sense of
one dream. No model, no rules, no first test. » — **retired in full**. The model and the rules
arrive; the third clause is not lost, because P1's separate item « The two missing first tests »
holds it independently, names interpretation and exploration both, and is **not touched** by this
pass.

**Does not retire.** Anything else. In particular, interpretation still has **no first test of its
own**: refusability without regret is visible in the deck as a candidate, not as a test, and per §1
a decision taken inside that regime is untested rather than loosely tested.

**Cost accepted.** P1 now carries two rule sets across two regimes; each needs its own
derived-inside-X guard or the leak D11 cost a session to close reopens. The model arrives with new
French vocabulary D6 does not cover — *noyau, déploiement, réception, lecture, synthèse, hypothèse,
empan, lexique, résonance, trajectoire, lentille, gouttière, veto, greffier, continuité, fil
narratif, question finale*, and the reception verbs *ça me touche, ça m'intéresse, passer, ça me
parle*. **Term proposed, all of them** — the deck's words, awaiting ratification, recorded here so
a whole-document rewrite cannot delete them. And P2 gains five obligations nothing has sized while
P3 gains a third candidate role inside an existing question; both are recorded as open questions in
those documents and decided in neither.

**Closes.** Whether the interpretation regime has a baseline. Supersedes nothing.

---

## 2026-11-06 · D17 — The research phase ends; the build plan begins

**Decided.** Enki ended the research phase directly, in the interviews of 2026-11-06, with none of
the four phase-end checks recorded as met. Further work runs from `v2_research/plan.md`.

**Supersedes.** D1 (research, no implementation plans). D10's end condition and its handover as a
separate vision document. D15's "the phase ends on §8's four checks". The phase-end rule in §8 of the
dreamer-research skill, which this entry overrides without editing that file.

**Kept.** The outputs those rules demanded become the first milestones: the judged scenario, the
end-to-end traces and the walking skeleton are all M0 work. This log stays append-only.

**Why.** Enki's call. The research had stopped moving after 2026-09-22 (a guess at the motive, not a
stated reason), and the plan turns its open items into spikes and milestones.

**Cost accepted.** Decisions on P2 and P3 were taken without the corpus test or a feel scenario.
Several are one-way doors. The corpus still has not been reached, and D4's second premise is honoured
only from M0 onward.

**Closes.** Whether research continues as a phase.

---

## 2026-11-06 · D18 — What v2 is

**Decided.** A clean rewrite in a new repo, with all three regimes, staged by regime through private
alpha and closed beta to a public launch for all French speakers. Solo with agents, no deadline.
Subscription with a free tier. Jungian lens only for new readings. Age 15+. All sexual imagery banned,
checked before generation. V1 stays live until each user opts in and migrates, and sunsets 90 days
after public launch.

**Decided, the tests.** Narration: one named judged scenario. Interpretation: a noyau refused without
regret, and at least one reading that moves the founder, on a named dream. Exploration: every finding
shows its dreams and base rate, and survives checking or refusal. Closed beta and public open on
Enki's judgment alone. These fill the owed tests of D11.

**Why.** Enki's choices, with doubt review folded in. The imagery ban covers all sexual content
because prose rarely states an age, so a ban on minors alone cannot be enforced.

**Rejected.** In-place evolution of V1; narration-only release; credits; several lenses; client-side
encryption; local-first storage; import without opt-in.

**Cost accepted.** The largest scope on offer. The interpretation test rests on one person's feeling,
which §1 of the skill warned about. The exploration test cannot be judged as written. Import without
opt-in was rejected because V1 has no consent text, so other users may not all move.

**Closes.** The product scope of v2. Scopes D14's feel test to the narration gate.

---

## 2026-11-06 · D19 — The v2 architecture

**Decided.** Postgres rows plus typed operations, with no replay promise. Explicit send. On-device
STT with a local outbox. RLM in every regime through one write API, with a ~15s p95 budget and no
fallback. wazero + CPython WASI as the sandbox. Flutter for phones and a separate SvelteKit reader.
Go server. Operation stream by per-user cursor. Hidden budgets with quiet degrade. Computed findings
with durable reactions; refusals count per anchor and symbol, the agent stops after two, the dreamer
can still ask. French FTS plus symbols. Own cluster throughout. An owned LLM gateway forwarding to
commercial models under zero-retention terms. Launch without Vu if no image provider qualifies.

Full table with rejected options: `plan.md` §2.

**Rule changes.** Rule 1 stands as explicit send, so slide 4a's cut on silence is void. Rule 8 yields
to erasure. Rule 3 runs without Vu if no route qualifies. P3's "hypothesis" on RLM becomes a decision
subject to spike S1.

**Reconciles.** The tension recorded in P2 and intersections: the deck's final refusal against
non-final refusal. The agent stops; the dreamer does not.

**Cost accepted.** Four runtimes for one person. wazero + CPython is the least proven option and no
fallback exists, so S1 returns to Enki on failure rather than switching silently. Public sensitive
data sits on home infrastructure. A self-hosted gateway does not itself give zero retention; vendors
still receive dreams.

**Closes.** The named-but-undecided topics of P2, subject to M1.

---

## 2026-11-06 · D20 — Crisis content: disclaimer only

**Decided.** v2 shows a static disclaimer. No crisis detection and no help link. Enki was asked twice,
with a no-cost help link offered, and chose disclaimer only. Age stays 15+ with no country logic,
because Enki holds that a journal and LLM app should face no stricter terms than comparable apps.

**Why.** Enki's position on what the product is: a journal and an LLM, not a care service.

**Cost accepted.** A user in crisis gets no help from the app. App review may object. Some countries
may require a higher age, and vendors may set their own terms; legal points are unverified and go to
the M0 review. Claude advised a help link and records that here.

**Closes.** The safety position, until legal review or a store decision reopens it.

---

## 2026-11-06 · D21 — Disposition of every open item

**Decided.** Per D12, each open item in the plane documents is disposed of here. *Retired* means
answered by D17–D20. *Accepted* means a known cost is kept. *Deferred* names the build milestone.

**P1 · carried.** Exploration undesigned: deferred, M7. Two missing first tests: retired, D18, with
exploration's deferred to M7 for sharpening. Transitions between regimes: deferred, M3 and M5. Wake-up
moment: deferred, M3. Placeholder counts: deferred, M0. Feel of the assembled screen: deferred, M3
gate.

**P1 · deck lines.** Trajectoire: retired, it exists. Lentille: retired, named, Jungian. Refuse by
reformulating: deferred, M5. Rereading a synthèse a month later: deferred, M5. Fate of a refused
lecture: retired, D19. Noyau length, « ça me touche » with silence, an entirely refused dream, who
reformulates the single reprise: deferred, M5.

**P1 · deck against itself.** Sept objets versus eight; trois réceptions versus four; two reception
vocabularies; noyau or hypothèse; rule B widening déduit; the twenty-one proposed terms: all deferred,
M5, decided before that milestone's build, by Enki's choice.

**P2.** V1 data shape: deferred, M0. Cost of « nothing is lost »: retired, D19. Narration write path:
retired, D19. Historique versus event log: retired, D19, as typed operations. Finding stored or
computed: retired, D19. One-to-many attachment: retired, D19. Cost of exploration and interpretation,
and of inter-dream counts: deferred, M8. Synthèse write path: deferred, M5. Lexique identity: accepted,
V1's matcher discipline carries over. Trajectoire stored or computed: deferred, M5. Refusal history:
retired, D19.

**P3.** Recursion depth; what the variable is; the write path; sandbox and failure modes: deferred,
M1, spike S1. One animal or several: retired, D19, one RLM with one write API. The corpus query from
the trajectoire: deferred, M5.

**Intersections.** Finding as object or fil: retired, D19, one anchor shape, distinct provenance.
Fast and confident agent, corpus poisoning, refusal training toward resonance: deferred, M7. Durable
row: retired, D19, the reaction. P2×P3 dream as variable: deferred, M1. Latency tension: accepted,
D19. The centre stays unnamed; the reactions ledger remains a flagged candidate.

**Cost accepted.** Most deferrals land in M5 and M7, which is where the undesigned work actually is.
The plane documents are not rewritten by this entry and now describe the state on 2026-09-22;
`plan.md` is the current statement. A rewrite remains open if they are to stay live.

**Closes.** D12's obligation for the end of the phase.

---

## 2026-11-07 · D22 — Components and how they communicate

**Decided.** Enki chose each part in a second architecture interview. `plan.md` §2 holds the detail.

- **Topology.** A Go modular monolith in one pod. Agent jobs run as child processes with limits.
- **Contract.** Connect RPC and protobuf in `proto/`, generating Go, Dart and TypeScript. Operation
  types are a versioned `oneof`, and `buf breaking` gates CI.
- **Push down.** A server stream from the client's cursor, woken by Postgres LISTEN/NOTIFY. A phone
  in the background gets an empty APNs/FCM ping. The reader relays the stream as SSE.
- **Agent seam.** Python calls host functions `llm()`, `query()` and `log()` and returns proposals.
  Go validates them and commits through the same `domain.Apply` as clients. Agent code is baked into
  the image.
- **Gateway.** Its own Go service in its own repo, deployed as a cluster platform app through
  infra-bootstrap. It offers an OpenAI-compatible surface and a Connect admin API. Budgets sit in two
  layers: product caps in dreamer, per-app and global hard caps in the gateway.
- **Reader.** A SvelteKit BFF that calls Go server-side. The browser holds only a cookie.
- **Identity.** authentik OIDC, on the pattern of Wird's ADR-0050 in infra-bootstrap. Enki's choice
  over the recommended own auth in Go.
- **Client store.** drift on SQLCipher. **Telemetry.** OpenTelemetry to the cluster Grafana stack.
  **Delivery.** Local compose, per-PR previews on fixtures, ArgoCD to prod. **Repo.** One new
  monorepo.

**Folded.** Two single-model doubt cycles ran on the wiring; cross-model was offered and skipped.
Cycle 1 found 15 issues and cycle 2 found 12. All but one were fixed in the plan. The main fixes:
- V1 import proves ownership of the V1 account.
- Tokens are pinned to Dreamer's issuers and audiences.
- `query()` reads only the slice.
- Job leases are fenced, and a job is marked done in the same transaction as its proposals.
- Jobs coalesce per dream, with per-beat base versions.
- Each job has an allowance inside `llm()`.
- Tombstones are operations applied even by an outdated app, and back a permanent table.
- A device wipe marker survives account erasure.
- Erasure runs in a fixed order across dreamer, gateway and authentik.
- The ledger lives outside backups.
- Streams close at token expiry.
- There is a degrade ladder that releases a paid entitlement.

**Cost accepted.**
- Cloudflare terminates TLS and sees dream text, so the consent text must name it.
- authentik becomes the public login, sharing a directory with cluster operators. An outage blocks
  login but not capture.
- A deploy interrupts jobs, and CPython shares CPU with the API.
- The gateway is a second deployable outside the repo, with a ledger to reconcile against dreamer's.
- Cycle 2 still found substantive issues, so a third cycle may find more. The new fixtures in plan §5
  are where those issues should surface.
- Claude proposed the 300ms echo target, and it is not yet tested.

**Closes.** The seams that D19 left open: how the parts are cut and how they talk.

---

## 2026-11-07 · D23 — Direct call for narration, REPL for the corpus

**Decided.** Enki chose this after spike S1.
- **Narration:** each beat is classified by one direct model call. No REPL and no sandbox.
- **Interpretation and exploration:** these run RLM in the REPL, inside the wazero + CPython
  sandbox.
- **Unchanged from D19:** every write still goes through one API, `domain.Apply`.

**Supersedes.** D19's "RLM in every regime, no fallback", for narration only.

**Why.** The REPL gave no accuracy gain on single beats and cost twice the latency. Direct p95 was
1.45s with gemini-3.5-flash-lite and 2.55s with haiku-5.5; the REPL took 2.85s and 5.71s.

On corpus questions direct got worse as the corpus grew. At 400 dreams the REPL won with both
models: 0.74 against 0.63 for haiku, 0.75 against 0.44 for flash-lite. At 100 dreams, direct tied or
won. On the base-rate question the REPL scored 1.00 and direct with flash-lite scored 0.00.

**Cost accepted.**
- There are two agent mechanisms to build and test instead of one.
- The REPL's corpus jobs take 7–33s p50 and up to 147k tokens. That is acceptable only where the
  regime allows waiting.
- The evidence is synthetic, templated French on macOS. Real dreams, Linux and the 7am load are
  untested.
- The REPL needed three fixes to compete: parallel sub-calls, a visible budget, and a batching
  `classify` helper. They are now part of its design.

**Closes.** S1's main question, whether RLM fits the narration budget. It does, but it is not worth
it there.

---

## 2026-11-11 · D24 — Corpus reading: one dream per call, quotes checked, tags as candidates

**Decided.** Enki chose this after running S1 on his real V1 corpus (108 dreams).
- **One dream per call.** Corpus questions read dreams one per sub-call, in parallel. That is the
  default for `classify`.
- **Every pick carries a quote.** The Go host drops any pick whose quote is not verbatim in the
  dream text, with no model call.
- **Structure narrows, text widens.** The REPL gets the structure as variables: symboles,
  elements, readings. Tagged dreams are candidates, never the answer. Something must still read the
  untagged dreams.
- **Readings are hypotheses.** Model-written interpretations never count as evidence. Only the
  dreamer's text does.
- **Corpus tests stop here.** The recipe that combines these rules is tuned during the build.

**Refines.** D23. The REPL stays the corpus mechanism; these are rules it follows.

**Why.** Scored on the mother question (16 dreams), against a reference built from agreeing
contestants plus Claude's rulings:

| reader | precision / recall |
|---|---|
| one dream per call | 0.94 / 1.00 |
| V1 extraction at write time | 1.00 / 0.88 |
| REPL with structure | 1.00 / 0.69 |
| 5 dreams per call | 0.71 / 0.62 |
| REPL on raw text, 25 dreams per call | 0.69 / 0.56 |
| one direct call on the whole corpus | 0.38 / 0.50 |

- The whole-corpus call invented 9 of its 21 quotes.
- The REPL with structure finished every question with verbatim quotes, at 5 to 10x fewer tokens.
  But it trusted the tags: water recall was 0.23, below V1's 0.41.
- Batch size barely moves tokens, because the dream text dominates.
- Detail is in `dreamer-v2/spikes/s1-rlm/README.md`.

**Cost accepted.**
- About 108 calls per question over the whole corpus. That is a call count the gateway must allow
  and the spend ceiling must price.
- Quote checking rejects true picks whose quote is paraphrased, so recall drops somewhat.
- The evidence is one dreamer, haiku, one run per question, and a reference that cannot see a
  dream every contestant missed.
- Claude ruled the borderline cases (`rulings.json`). Enki has not reviewed them.
- V1's mockup counts held up against the real corpus: eau 10 (mockup ×10), femme 37 (×35),
  peur 30 (×29).

**Closes.** S1's real-corpus question. Still open: a strong root model over a cheap sub-model,
Linux memory behaviour, the 7am load.

---

## 2026-11-11 · D25 — Spikes end; the build starts with the Go server

**Decided.** Enki chose each line below, from proposals.
- **S1 closes.** The 7am load and a strong root model over a cheap sub-model are measured during
  the build, on M2's real corpus job, through the real gateway.
- **S3 Sync goes into M2.** The real Go server's sync is written first. S3's fixtures become its
  tests: kills, offline erasure, delayed commits, job coalescing, a cursor older than retention.
- **S4 Gateway is built as the real service in M2,** with a stub provider. Its budget and
  `EraseSubject` tests come with it.
- **Server STT first.** M2 transcribes on the server. On-device STT, and S2 with it, move to M8.
- **The narration scenario is written before M3's narration gate.** The four or five traces are
  replaced by the walking skeleton itself. Provider terms and legal review move to M8.
- **The build starts with the Go server and `proto/`:** schema, `domain.Apply`, outbox `Push`
  and `Stream`. Enki wants the flow and beats testable as soon as possible. CI and deploy come
  after.

**Supersedes.** M1's exit rule ("every spike passed") for S2, S3 and S4. This is the owner's
"decided again" that the rule allows.

**Cost accepted.**
- A wrong outbox or cursor design is found inside the real codebase and refactored in place,
  not thrown away.
- Server STT means no offline transcription until M8. An offline beat is kept as audio in the
  outbox and transcribed on reconnect. Dictation at 4am needs the phone online to show text.
- The gateway is a second repo and deploy before anything uses it in production.
- M0 never closes as written. M2 runs without a written narration scenario, so the skeleton is
  built toward no judged test.
- The expensive-root question can surprise the spend ceiling late.

**Closes.** M1. M0 closes with its open items moved as above.

---

## 2026-11-11 · D26 — Corpus jobs: a strong root over a cheap sub-model, configurable

**Decided.** Enki chose it after the live comparison on his corpus.
- The REPL's root model is Sonnet; the sub-calls (`classify`, one dream per call) are haiku.
- Models are configuration, never code: root, sub and narration models must be changeable
  without a code change.

**Why.** On code `10f0788` (one run per question, scored against S1's reference):

| root | question | status | precision / recall | turns | wall | tokens |
|---|---|---|---|---|---|---|
| Sonnet | mother | answered | 0.89 / 1.00 | 4 | 33s | 145k |
| Sonnet | water | answered | 0.75 / 0.82 | 7 | 55s | 168k |
| haiku | mother | turns exhausted | 0.76 / 1.00 | 10 | 74s | 175k |
| haiku | water | turns exhausted | 0.58 / 0.86 | 10 | 81s | 188k |

- Haiku as root never called FINAL. The host then returned every verified sub-call yes,
  unfiltered. Sonnet concluded and filtered.
- An earlier run at `9f68825` ended partial on all four runs, from 10s timeouts and one failed
  sub-call degrading the answer. Fixed before this comparison.

**Cost accepted.**
- A pricier model on 4 to 7 root turns per question. Sub-call tokens dominate either way.
- Precision on mother (0.89) is below S1's one-dream-per-call classifier (0.94). Water
  precision is 0.75.
- One run per question, one dreamer, a reference that cannot see what every contestant missed.
  The citation-format wording was not S1's exact one.
- About 1.2M tokens spent on the two comparisons.

**Closes.** The strong-root question left open by D24 and D25. Still open: the 7am load.

## 2026-11-11 · D27 — Fils, scènes and voice pulled into the skeleton

**Decided.** Enki chose it after the first test on his Android phone: the beats were tagged
correctly, but the agent never pulled the thread.
- Fils are built now, in the Discord model of mockup 11: a conversation anchored to a beat. The
  agent opens fils with a question; the dreamer opens one by tapping a beat. Conversation only:
  a fil emits no diff yet.
- The agent's questions are free follow-up. They may ask about what was not said, not only about
  what was.
- A separate model call, not the narration call. The model is `fil.model`, default Haiku 5.5.
- The agent never opens a fil while two of its own are still waiting on the dreamer, and only on
  a beat with no fil.
- Scènes, coupes franches and trous come from the narration call itself and land silently.
  A coupe needs a reason; in doubt, none.
- Voice is built against ukubi-stt (chunked, text into the input zone, explicit send), and is
  off until deploy: no STT token on the dev machine.

**Rejected.**
- Relance as an input hint or a line under the beat: the fil already holds the conversation.
- Open-only questions: Enki chose to let the agent pull harder.
- One question per beat, and no cap: a questionnaire at 4am, or a pile-up.

**Cost accepted.**
- Free follow-up can plant what was never dreamt. Nothing in the fil writes to the récit yet,
  which limits the damage to the conversation.
- Every fil call sends the whole dream and all its fils, unbounded.
- Coupes and trous ride on flash-lite's judgement with no measurement yet.
- Mic capture and the fil prompts are untested on a real night.

**Closes.** Whether the agent relances in narration: it does, through fils. Still open: fil
diffs (« Appliquer »), doute, fils on trous, scènes and rêve as anchors.

## 2026-11-11 · D28 — What a fil adds becomes a new beat, not a rewrite

**Decided.** Enki chose it after the hands-on QA of fils and diffs.
- When the dreamer's answer in a fil corrects or clarifies the beat, the agent proposes a
  rewrite of that beat. When it tells something that happened, the agent proposes a new beat
  right after it. Accepting inserts the beat and renumbers the dream.
- A rewrite that drops a hedge the dreamer used (« je crois », « peut-être »…) is discarded by
  the server, whatever the model wrote.
- The agent never states as fact a move, place or event the dreamer did not say.
- Narration receives the dreamer's lexique and reuses its kind and label for the same thing.
  Émotion is a feeling only; action is one striking act per beat at most.

**Why.** QA on `e3edc05`: « Elle reste silencieuse… » was folded into the previous beat;
« je crois que c'est la femme » became a firm statement; « bateau » was a symbole in one dream
and a lieu in the next, so the recurrence count split; « calme » of the sea was an émotion.
Rerun on `3341af9`/`8d5bc94`: the new event became its own beat in place, the hedge stayed,
« bateau » and « mer » counted ×2 across dreams.

**Cost accepted.**
- An inserted beat cannot be undone from the historique yet.
- A kept hedge can read clumsily (« interrogée par une femme, je crois que c'est la femme… »).
- The lexique is capped at 150 entries per call and sent on every beat.
- One QA scenario, one tester, typed without accents.

**Closes.** The rewrite-or-new-beat question from the QA. Still open: reversing an insert,
the agent's own message restating a hedge as fact.

## 2026-11-11 · D29 — Checkpoint: one anchor shape, the log lives with the dream, deploy after M3

**Decided.** Enki chose it at the checkpoint, after four independent reviews of `8d5bc94`
(server, app, agents and privacy, plan against code).
- One polymorphic anchor (beat, scène, symbole, rêve), shared by fils, diffs, doutes and later
  findings. It replaces the hard beat foreign keys while every database is still dev-only.
  This re-applies D19/D21, which the build had drifted from.
- An operation lives as long as its dream: no pruning by age. Undo rebuilds earlier text from
  the log for the dream's whole life; erasure is still what removes it. The snapshot path only
  serves cursors from before a restore.
- The M2 platform half (CI deploy, image, authentik, backups, gateway) waits until M3's
  narration is judged. Development stays on the LAN and the cable.
- Every hole the reviews ranked critical or major is fixed before M3 continues.

**Why.** The reviews found the sync core sound and the edges weak: a dev header as identity
with no guard, no spend limit, the corpus root reading raw dream text, no retention flag sent to
OpenRouter, jobs lost after a short outage, an app that skipped unknown operations and could
delete its only copy after a server restore. The data model had hardened around beat-only
anchors, against D19/D21. Each further M3 slice on that model made the change costlier.

**Cost accepted.**
- The skeleton keeps running without real identity or deploy: only a dev build on loopback or a
  trusted LAN, behind an explicit dev flag.
- The anchor refactor touches proto, server and app at once and resets every dev database.
- Storage grows with every dream's full history.
- D27's safeguard ("nothing in a fil writes to the récit") stays gone: model text reaches the
  récit through a proposal the dreamer accepts, now guarded in code (words and hedges kept).

**Closes.** The anchor-shape drift and log retention. Still open: when deploy starts, and the
narration scenario M3's gate needs.

## 2026-11-11 · D30 — Hypothesis: a tap aims, the count opens the fil

**Promoted by D36.** Hypothesis taken in the autonomous build cycle Enki asked for, after a
doubt review of the plan. Only Enki promotes it.
- A tap on a beat, a scène header, a symbole chip or « le rêve » aims it; it never opens a
  screen (rule 6, mockups 7a and 7c). Tapping again releases. One target at a time.
- A sentence sent with a beat aimed becomes a Say: the agent proposes a revision of that beat
  or a new beat right after it (D28), or nothing. It never lands at the end of the dream. Every
  Say ends with an answer the device shows: a proposal, or « rien à changer ». A quota or a
  failure reads as « rien à changer ».
- A sentence sent with a scène, a symbole or the rêve aimed joins that anchor's fil.
- A fil opens from its count, now a tap target of its own. An anchor with no fil shows nothing.
- The dreamer's own Say is never blocked by the agent's two-refusal limit and supersedes a
  pending agent proposal on that beat.

**Supersedes.** D27's « the dreamer opens one by tapping a beat ».

**Why.** Tap-to-open-fil spent the only precise gesture a hand has at 4am on navigation, and
contradicted rule 6. The doubt review found the first plan's scène half (a silent portée-scène
symbole) against rule 5 and the mockups' « note point de vue », so it was cut.

**Cost.**
- A scène aim does not yet apply to all its beats (7c): it only joins the scène's fil.
- Portée widening by speech (« ça vaut pour toute la scène ») is not built.
- Opening a fil now takes a tap on a small target, or an aim then « ouvrir le fil ».
- Untested on a real night.

## 2026-11-12 · D31 — Hypothesis: a trou is filled by speaking to it, not by a fil

**Promoted by D36.** Hypothesis taken in the autonomous build cycle, after a doubt review of the
first plan for this slice. Only Enki promotes it.
- A trou can be aimed, like a beat (D30). What the dreamer says there becomes a Say. The agent
  proposes a new beat right after the trou, or « rien à changer », never a rewrite. Accepting
  the proposal fills the trou, and the trou leaves the récit.
- Trous have no fils, and no doute hangs on a trou.
- A beat inserted from a proposal is marked as an insert. Narration never marks a trou on the
  gap the dreamer just filled.
- Ordre incertain is not built in this cycle.

**Rejected.**
- Fils on trous. The agent's reply always ends with a question, so a filled trou left an
  orphaned fil still « waiting ». It counted toward the two-fil cap and starved relance.
  It also shared the pending slot and the refusal count of the beat before the trou, against
  D19.
- An ordre-incertain marker guarded by words like « avant », « après », « peut-être ». Those
  appear in nearly every beat, so the guard did not guard. A doubt said as an afterthought beat
  would also pair the wrong two beats.

**Cost.**
- The agent never asks about a trou on its own. Relance stays on beats.
- A trou cannot be talked about, only filled or left.
- Uncertain order, rule 2's other shown-not-resolved object, is still missing.

## 2026-11-12 · D32 — Hypothesis: work over budget waits, and an added beat can be taken back

**Promoted by D36.** Hypothesis taken in the autonomous build cycles, each after a doubt review.
Only Enki promotes it.
- **Deferral.** Over a daily quota, narration, fil replies and corpus questions wait for the
  next quota day instead of being dropped. Relance is skipped, so a question meant for 1am
  never arrives the next afternoon. A Say still answers « rien à changer ».
- **Quota day.** It rolls over at 12:00 Paris time, so one night's capture falls within one
  quota day.
- **Fallback.** On 429, 5xx, a timeout, or no endpoint meeting the no-retention routing, a call
  retries once on a per-kind fallback model. The fallback must be on the allowlist and takes
  one quota slot for the request.
- **Undo of an added beat.** An accepted insert can be undone from the historique, but only
  while nothing the dreamer made sits on that beat: a revision, a fil, a doute, a Say, or a
  fil or doute on a symbole found only there. When the undo is refused, the reason is shown.
  What the agent made on the beat is undone with it. The trou the insert filled does not come
  back.

**Rejected.**
- A visible marker for deferred work, as a new op type. It would stop every older phone's sync
  the moment a quota is hit. Its wording would leak the budget.
- Daily token caps for narration, fils and Says. A single call bigger than the cap would be
  deferred forever.
- Treating truncation, 400 or 402 as fallback triggers.
- The app's own copy of the server's undo-refusal checks. It disagreed with the server for
  recurring symboles. The app now shows the server's reason instead.

**Cost.**
- Nothing tells the dreamer that annotations are waiting until tomorrow.
- A failed primary call still costs latency before the fallback.
- An undone beat's trou is lost.
- Ordre incertain, « je ne sais plus » on an empty fil, and 48dp chips are not built.
- Everything was judged against fakes and short emulator QA, never on a real night.

## 2026-12-04 · D33 — Hypothesis: the agent reads an un-aimed sentence as a correction or an order doubt, and proposes it

**Promoted by D36.** Hypothesis taken in an autonomous build cycle, after a doubt review of the plan.
- A sentence sent with nothing aimed still lands as a beat at once. The narration call, with no extra call, may read it as a correction of an earlier beat (« en fait la maison était bleue ») or as a doubt about the order of two beats.
- Either way it is only a proposal, shown under the sentence. Appliquer on a correction rewrites the earlier beat and folds the sentence out of the récit; its words stay in the log. Appliquer on an order doubt writes an ORDRE INCERTAIN marker under the later beat, carrying the sentence verbatim and « avec le beat N »; the order is shown, never resolved (rule 2).
- Undoing the revision or the marker from the historique brings the sentence back where it was told.
- Guards in code: a correction keeps every hedge the sentence carries and every word the dreamer said; a pure addition is never read as a correction unless the sentence opens with a correction marker; an order doubt must name both beats through their symboles (or « ça » / « c' » for the beat just before). Narration never replaces a card already waiting. A sentence is classified once.
- Op version 6. Deploy the app before the server, since narration emits version-6 operations on its own; `narration.geste = off` holds the server back.

**Rejected.**
- A word guard on « avant », « après », « peut-être » (D31).
- A silent order marker: it pairs the wrong beats unseen.
- A separate classification call: one more call per beat and a new quota key.
- Keeping the afterthought beat after a correction: the récit would say it twice and the dreamer could not remove it.

**Cost.**
- A correction of a beat more than 8 beats back stays a beat (narration's context window).
- A trou marked before a folded sentence can stay.
- A phone on version 5 stops syncing at the first proposal and must upgrade.
- Judged against fakes and reviews only; emulator QA with real models is still to run.

## 2026-12-04 · D34 — Hypothesis: « je ne sais plus » needs no fil, and the agent never restates a doubt as sure

**Promoted by D36.** Hypothesis taken in the same cycle.
- « je ne sais plus » shows in a fil screen before any message, and stops relance from opening a fil on that beat. A doute on a scène or a symbole does not stop relance (known limit).
- The fil voice is told never to restate as sure what the dreamer doubts. A reply or relance that does is logged (`restated_hedge`) and posted unchanged; nothing is stripped until the logs show real cases.

**Rejected.** Stripping restated sentences: the doubt review found it removed good sentences and missed the common French order (hedge after the claim).

## 2026-12-04 · D35 — Decided: a scène aim keeps joining the scène's fil

**Decided by Enki.** The 7c behaviour (a scène sentence sets a scène-wide portée) waits until portée is visible in the app (the reach display) and notes exist. Rewriting the scène's beats from a scène sentence was planned, then dropped after the doubt review showed a scène-wide remark would lead nowhere.

## 2026-12-04 · D36 — Decided: D30–D34 promoted, with three changes

**Decided by Enki**, after the geste slice passed emulator QA with real models.
- D30, D31, D32, D33 and D34 move from hypothesis to decided. Their headings keep the word
  « Hypothesis » as history; this entry is what promotes them.
- **D30 changed:** an aim ends once one sentence is sent, and coming back from a fil ends it
  too. In QA, an aim still on after a fil silently turned the next sentence into a Say.
- **D32 changed:** a quiet « … demain » shows under a beat whose narration waits for the next
  quota day. The app works it out from work that has no result yet; no new operation.
- **D33 changed:** the order card shows the dreamer's sentence under « ordre incertain ? »
  instead of repeating the reason.
- D34 as built: `restated_hedge` logs are read after real nights before anything is stripped.

## 2026-12-06 · D37 — Decided: Vu while the dream is told, and the reading as a chat

**Decided by Enki** in seven interview rounds, to test the whole product end to end. The full
table and the slices are in `vu-lecture-plan.md`.
- **Vu changes from mockup 3b:** images are made while the dream is told, one per scène,
  updated in place, for the agent's visual sense as much as the dreamer's. A correction made
  from an image changes the récit (proposed) and the image. Changes after the first image
  follow the text rules.
- **House style:** « pastel onirique », one style for every dream; mood moves light and
  colour inside it.
- **Route:** Venice, private models only; a cheap model during the telling, high quality
  offered at the end of the reading, 20 a month. A sexual-content hit gives an abstract image.
- **Visual memory:** a person or place keeps confirmed traits and a portrait, with variants.
- **Lecture:** starts by itself after the fin du rêve recap, and from the menu on any dream;
  all four receptions; a chat that ends when the dreamer leaves or says so.
- Also recorded: « fin du rêve » (dreamer-v2 #13) ends the telling by the menu or a whole
  phrase, and posts a recap in the rêve fil.

**Amends D18 (2026-12-06, Enki).** All sexual imagery stays banned by default, but an admin
can turn image moderation off for a specific account. Sexual content involving a minor, or
with any doubt about age, stays banned for every account.

**Images are a privilege (2026-12-06, Enki).** Special users, marked by an admin, get Vu
in full and the only high-quality images. Regular users (a dream told on 8 or more days in
the last 30) get 3 cheap images a month, each asked for by a tap. Everyone else gets none.

**Reopens p1 (D12).** The reading as a chat overrides rule C (the dreamer writes once, at the
question finale), the announced duration and the progress bar that passer never moves back.

**Rejected.** Waiting for the end of narration before any image (mockup 3b); a style chosen per
dream; a per-scène image cap; a reading with a fixed length.

**Cost accepted.** D19 asked for zero-retention terms before Vu; Venice states no retention but
is not a signed contract, accepted for the private alpha. Dream text reaches one more vendor.

**Amends D37: veiled, not abstract (2026-12-07, Enki).** « The image d'ambiance is very wrong. We
should just hide the part not showable but still express the dream clearly. » A hit scène is still
drawn: only what cannot be shown (sexual act, nudity, whatever triggered the hit) is left out of
frame, covered or implied; place, figures, objects, action and mood stay clear. A minor in such a
scène is not drawn at all. The veiled image passes every check (safe mode, the vision read); if
it fails, that version has no image, never a mood-only one. Hits stay sticky, so every later
version is veiled. Existing abstract images of special accounts are redrawn once (dreamer-v2 #26).

## 2026-12-06 · D38 — Decided: the reading is three blocks, not a chat; the agent nudges every 2–3 lines

**Decided by Enki** after using the lecture chat (dreamer-v2 #16, APK 0.4.0) on a real dream: « nice to use », but the
Jungian interview « feels like a chatbot with a psy », which does not fit this app. « We want the user to push the dream,
then to feel the interpretation and have it in blocks. »
- **Three blocks**, V1's three parts: « Les images » (the dream's key symbols, one line each), « La lecture » (the Jungian
  reading, linked to past dreams and recurring symbols), « Pour toi » (one reflection or question to carry).
- **One per tap.** The first block appears after the fin du rêve recap; « suite » reveals the next.
- **Steering.** Under a block the dreamer can react in one tap (ça me touche / non) or reply in full. Reactions and
  replies steer the blocks that follow; a reply gets one short answer.
- **Narration nudges.** While the dream is told, the agent gently pushes or pulls the thread about every 2–3 lines, never
  more than one question waiting, quiet while the dreamer is clearly mid-flow.

**Replaces** the chat shape of D37's lecture. Noyau cards (6b) become the per-block reactions; the synthèse (6c) is fed by
what touched.
