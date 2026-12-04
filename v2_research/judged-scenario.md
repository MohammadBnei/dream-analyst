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
