---
title: "Part III — Advanced Mathematical Thinking"
description: "Overview and checkpoint for Part III."
---

[Guide contents](/homepage/portfolio/tsmt/)

Part II gave you eleven named moves, each introduced one at a time, with a clue to look for. Part III removes the name tags. A problem here may need two moves in sequence, or one move applied at a larger scale, and nobody will say which.

That is why the first pages of this part may feel different. The chapters still begin gently, with a small example you can check by hand. But after that opening, you are expected to do more of the steering yourself. Two habits, introduced here, will carry you through:

- **Do the first example in each chapter before reading further**, even if it looks obvious. Part III is about recognising moves in new clothing, and recognition starts with seeing the move work once, slowly.
- **Try the Stretch problem before checking it.** If you get stuck, do not just peek at the answer. Name what you lack: a better bound, a translation into another representation, an invariant, an extreme case. Naming the missing ingredient tells you which earlier chapter to revisit, and *that* is the real skill of this part — knowing when to switch strategies.

The chapters move through a natural progression. Chapter 18 looks at arguments that survive being made more general. Chapter 19 looks at structures that stay the same under renaming, or that swap roles entirely. Chapter 20 asks a new kind of question — not just "what is the answer?" but "how do you prove it is the *best* answer?" Chapter 21 brings in probability, first as careful bookkeeping about groups, then as a surprising way to prove that a good object exists. Chapter 22 estimates how quantities grow when exact values are too costly to compute. Chapter 23 returns to Chapter 1's theme — the same fact seen in two ways — now with pictures and algebra side by side. And Chapter 24, the last of the part, combines moves explicitly and introduces descent, an argument that produces a smaller solution to contradict a smallest one.

If a chapter stalls you, that is information, not failure. Write down the missing ingredient in one sentence, as suggested above, and go back to the Part II chapter that supplies it. Switching strategies *because* you identified what was missing is exactly the judgement this part is training.

## Chapters in this part

- [Chapter 18 — Generalize Without Breaking the Argument](/homepage/portfolio/tsmt/chapter-18/)
- [Chapter 19 — Recognize the Same Structure in Disguise](/homepage/portfolio/tsmt/chapter-19/)
- [Chapter 20 — Prove an Answer Is Best](/homepage/portfolio/tsmt/chapter-20/)
- [Chapter 21 — Reason With Probability](/homepage/portfolio/tsmt/chapter-21/)
- [Chapter 22 — Estimate Growth With Bounds](/homepage/portfolio/tsmt/chapter-22/)
- [Chapter 23 — See the Same Fact in Two Ways](/homepage/portfolio/tsmt/chapter-23/)
- [Chapter 24 — Combine Strategies and Know When to Switch](/homepage/portfolio/tsmt/chapter-24/)

## Part III checkpoint

By now you should expect a checkpoint that mixes moves without naming them. This one asks about a best possible answer, so Chapter 20 is in the background, but read it as a whole problem first.

Find the largest product of two positive integers summing to 17. Prove it two ways: an exchange argument, then a bound. Now let the sum be any integer $n\ge2$. How does the best pair depend on odd vs even? Compare what each proof says about equality.

Take the parts in order. First, guess the best pair for 17 by trying nearby splits — 8 and 9 is a natural candidate, and its product is 72. Then prove it twice, in two genuinely different styles. An exchange argument says: take any pair that is not the best candidate, move one unit from the larger side to the smaller, and watch the product increase. A bound says: show algebraically that *every* allowed pair has product at most 72, and that 8 and 9 reach 72.

Then generalise, as Chapter 18 teaches. Let the sum be any integer $n\ge2$. When $n$ is even, the two numbers can be equal. When $n$ is odd, they cannot, and the best pair differs by 1. Finally, compare the proofs: what does each one say about *when* equality holds — which pair achieves the maximum, and how the proof knows there are no others?

### Further challenge

This challenge revisits a claim from Chapter 21 and asks you to prove it without chance — a good test of whether you understand *why* the probabilistic proof worked.

Prove the coloring claim from Chapter [21](/homepage/portfolio/tsmt/chapter-21/) without chance. Pick a coloring with the most crossing edges. If you flipped one vertex's color, what would happen? Show each vertex has at least half its neighbors in the other color, then count crossing-edge ends. Compare this local guarantee with the probability proof.

In other words: the probabilistic proof showed a good coloring *must* exist, on average. This proof picks the best coloring directly and interrogates it locally, one vertex at a time. Both routes reach "at least half the edges cross between colours". Comparing them — what each makes easy, what each hides — is the point of the exercise.

Next: [Part IV — Applied Mathematical Reasoning](/homepage/portfolio/tsmt/part-iv/)
