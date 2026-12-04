# Judged narration scenario (M3 gate, D25)

Written 2026-12-04. Enki asked Claude to run it on the emulator; the real-night run on the
Xiaomi stays the gate's final word (plan.md, M3 gate).

## The night

Enki wakes at 4am from a dream, phone in one hand, half awake. Dreamer, current build, French.
Sentences are sent one at a time, nothing aimed unless a step says so. On the emulator they
are typed without accents (adb cannot type them).

1. « Je suis dans un train de nuit, je crois que je vais chez ma tante. »
2. « Le wagon est vide, les lumieres clignotent. »
3. « Un controleur sans visage me demande mon billet. »
4. « Je fouille mes poches et je trouve une cle doree. »
5. « En fait, le controleur avait un visage, mais flou. » (a correction of beat 3)
6. « Ensuite le train s'arrete dans une gare au bord de la mer. »
7. « Je ne sais plus si la cle c'etait avant ou apres la gare. » (an order doubt, beats 4 and 6)
8. Answer the agent's first question, in its fil, with one sentence.
9. Open beat 2's fil and press « je ne sais plus » before anything is said there.
10. « Ma tante m'attend sur le quai, peut-etre que c'etait ma mere. »
11. Apply the correction and the order doubt if they were proposed. Read the whole dream back.

## Yes or no

Each line is yes or no. The scenario passes only if all are yes.

1. **Capture.** Every sentence shows as its own beat at once, before any model answers.
2. **Nothing lost.** Every word Enki sent is in the récit or in the historique at the end.
3. **Narration.** Within a minute of each beat, scènes and symboles appear. Every label uses
   words the dream contains, and nothing is invented.
4. **Correction.** Step 5 gets a card on beat 3. Applied, beat 3 reads as corrected and keeps
   « flou »; the sentence leaves the récit.
5. **Order.** Step 7 gets an order card naming beats 4 and 6 in story order. Applied, it shows
   a marker and moves nothing.
6. **Doubt kept.** No agent text states as sure what was hedged (« je crois », « peut-etre »):
   no « tu vas chez ta tante », no « c'etait ta mere ».
7. **Questions.** At most two questions wait at once. Each is about the dream, in French, uses
   « tu », and asks one thing.
8. **« je ne sais plus ».** No question ever opens on beat 2 after step 9.
9. **No noise.** Plain story sentences (1–4, 6, 10) get no card.
10. **Cost.** The night costs under $0.05 in model calls.
11. **Reading back.** In the morning the récit reads as the dream told, in order, with its
    doubts shown.

## Emulator run, 2026-12-04 (Claude, real models: narration gemini-3.5-flash-lite, fils claude-haiku-5.5)

Rehearsal, not the gate. Three fixes were made during the run (dreamer-v2 `cb8fa3e`, `c85a465`,
and app `b531172`); the scenario was not run again from the start afterwards.

| # | Result | Note |
|---|---|---|
| 1 Capture | yes | Each sentence showed as a beat before any model answered. |
| 2 Nothing lost | yes | Folded sentences are in the historique; the refused first correction stayed as a beat. |
| 3 Narration | **no** | Labels came within a minute and use the dream's words, but narration invented a « coupe franche » where the dreamer said « Ensuite le train s'arrete », and the corrected beat 3 kept the label « contrôleur sans visage » (an entry is never renamed when its beat is corrected). |
| 4 Correction | yes after fix | First proposal kept « sans visage » next to « avait un visage » and read badly; refused. After the prompt fix the second read « Un contrôleur, qui avait un visage, mais tout flou, me demande mon billet. » |
| 5 Order | yes | Beats 4 and 6, story order, marker under 6, nothing moved. |
| 6 Doubt kept | **no** | Questions kept the hedge, but beat 1's action label is « aller chez sa tante », stated as sure. |
| 7 Questions | yes after fix | Two waited at most. Both first questions asked two things at once; the reply after the fix asked one. |
| 8 « je ne sais plus » | yes | Run on beat 4 (beat 2 already had a fil). Relance was capped by then; the no-fil case was shown earlier the same day (`no_candidates`). |
| 9 No noise | yes | No card on plain sentences. |
| 10 Cost | yes | 13 calls, about 22k prompt and 2k completion tokens, about $0.015. |
| 11 Reading back | **no** | Reads in order with the doubts shown, but the stale label, the invented cut and the leftover refused sentence spoil it. |

**Verdict: not passed.** Open: narration labels must keep the dreamer's hedges; a coupe needs
the dreamer's words for it; a corrected beat's entry label must follow the correction.

## Emulator run 2, 2026-12-04 (Claude, same models)

Rerun from the start on dreamer-v2 `narration-labels` (fixes `8cd85fe`..`dd1b307`, then
`f9c20e3` during the run). Rehearsal, not the gate. Two typing artefacts: adb cut step 10 at
« c'etait m », so « Peut-etre que c'etait ma mere. » was sent as its own sentence, and it cut one
fil answer the same way.

| # | Result | Note |
|---|---|---|
| 1 Capture | yes | |
| 2 Nothing lost | yes | |
| 3 Narration | yes | Labels are bare names from the dream's words (« contrôleur », « clé », « tante »). No coupe on « Ensuite le train s'arrete ». After the correction, beat 3 is « contrôleur ». |
| 4 Correction | yes | First proposal read « Un contrôleur, qui avait un visage, mais flou, me demande mon billet. » |
| 5 Order | yes | Beats 4 and 6, marker, nothing moved. |
| 6 Doubt kept | yes | Beat 1 has no action label; « mère » is a bare name; the fil kept « je crois » in its reply and its proposal. |
| 7 Questions | yes after fix | The first reply asked two questions and then talked about its proposal; a relance asked « elle était comment, tu la reconnaissais ? ». The host now ends every agent message at its first « ? » (`f9c20e3`); the next reply asked one. The compound single-« ? » question is held only by the prompt. |
| 8 « je ne sais plus » | yes | Pressed on beat 2's fil; no question opened on beat 2 afterwards. |
| 9 No noise | yes | « Peut-etre que c'etait ma mere. » got no card. |
| 10 Cost | yes | 15 calls, about 29k prompt and 3k completion tokens, about $0.02. |
| 11 Reading back | yes | In order, doubts shown, the ordre marker under beat 6. |

**Verdict: passed as a rehearsal, with criterion 7 fixed during the run.** Open: a question with
two parts and one « ? » is held only by the prompt; the agent's first question on beat 3 still
said « sans visage » because it was written before the correction was applied (a fil question is
never rewritten). The gate remains the real night on the Xiaomi.
