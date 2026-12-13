---
title: "Part V — Independent Mathematical Research"
description: "Overview and checkpoint for Part V."
---

[Guide contents](/homepage/portfolio/tsmt/)

Welcome to the last part of the guide. Everything before this point had a teacher's hand on the tiller: chapters chose the problems, named the methods, and told you when to switch. Part V takes the hand away.

Now you start from questions, not assigned methods. Nobody will hand you a problem with a method attached, and nobody will say when a result is "good enough". Instead, each chapter practises one phase of working independently:

- **Turn a pattern into a conjecture** (Chapter 31): notice something in examples, state it precisely enough that it could be wrong, and see what the precise version teaches you.
- **Find counterexamples and test the boundaries** (Chapter 32): treat the assumptions of a claim as suspects, drop them one at a time, and find exactly where the claim breaks.
- **Run an experiment that can surprise you** (Chapter 33): draw, build, or compute small cases in a way that could teach you something you did not expect, then let the surprise reorganise your thinking.
- **Invent a problem worth solving** (Chapter 34): take a solved problem, change one condition, and predict — then discover — which part of the old argument was load-bearing.
- **Decide what to work on next** (Chapter 35): when you are stuck, diagnose *how* you are stuck, in words precise enough to choose your next action.

One working habit runs through all five, and it is worth adopting before you begin: keep notes on examples, guesses, failed proofs, and changes of mind. Not polished notes — honest ones. Write down what you checked, what you tried, where the proof broke, and what you changed your mind about and why. In independent work, your notes *are* the external memory that a textbook used to provide. A reader who can see your dead ends can check your surviving claims; a reader who sees only a clean final proof cannot tell a lucky guess from a justified one.

Finally, recalibrate what success looks like. There is no rule that you must settle the big question you started with. A solid counterexample, a boundary found exactly, or a smaller claim with a complete proof, can beat a big claim you cannot defend. Independent research is largely the art of trading an ambitious unclear question for a precise answerable one — and knowing, with reasons, that the trade was worth making.

## Chapters in this part

- [Chapter 31 — Turn a Pattern Into a Conjecture](/homepage/portfolio/tsmt/chapter-31/)
- [Chapter 32 — Find Counterexamples and Test the Boundaries](/homepage/portfolio/tsmt/chapter-32/)
- [Chapter 33 — Run an Experiment That Can Surprise You](/homepage/portfolio/tsmt/chapter-33/)
- [Chapter 34 — Invent a Problem Worth Solving](/homepage/portfolio/tsmt/chapter-34/)
- [Chapter 35 — Decide What to Work On Next](/homepage/portfolio/tsmt/chapter-35/)

## Part V checkpoint

This last checkpoint is the guide in miniature, done by you, without a chapter telling you the steps. It is deliberately open-ended: the finishing line is a *recorded result*, not necessarily a finished proof.

Take an earlier result and change one condition. Write a precise question with a clear domain.

Work through it in this order, keeping notes as you go:

- **State the question precisely.** "Clear domain" means a reader can tell exactly which objects are allowed — which integers, which sizes, which configurations — without asking you. If a term is ambiguous, Chapter 2's discipline applies: define it.
- **Try small and extreme cases.** Build the smallest examples by hand, and the most extreme ones the domain allows. Chapter 33's page-cutting example is the model: a table of small cases, looked at until it speaks.
- **State a conjecture, and what would disprove it.** Following Chapter 31, the conjecture must have a visible way to fail. Write the failure condition down *before* testing, so a counterexample, if it appears, is recognised rather than rationalised away.
- **Finish with something checkable.** A proof, a counterexample, or a partial result naming the exact gap — "the claim holds when this condition is present, and I do not know whether it holds without it" is a perfectly good finish, provided the gap is exact.

Then audit it. Have someone else check it, or reread it tomorrow with fresh eyes — Chapter 35 argues that a day's distance is worth real money here. Record the strongest claim that survived the audit: the largest statement you can now defend without flinching, and the boundary beyond which you are honestly agnostic.

### Further challenge

This challenge is a small counting problem with a pattern worth chasing, in the spirit of Chapter 33.

In a row of $n$ squares, how many ways are there to choose exactly $k$ squares with none adjacent? Make a small table and look for a pattern. Try describing a choice by the gaps between chosen squares.

Start with tiny cases: $n=1, 2, 3, \dots$ and each feasible $k$, counted by hand or by sketch. Look for the pattern across the table before reaching for algebra. Then, the gap description: between consecutive chosen squares there is at least one unchosen square, and before the first and after the last chosen square there may be any number, including none. Translating "no two chosen are adjacent" into "gaps of at least one" is a change of representation, and it may make the counting mechanical.

Note where you use that the squares form a row — a line, with two ends that are *not* adjacent to each other. Then ask what changes if the first and last squares are also adjacent, as they would be if the row were bent into a ring. Which step of your counting silently assumed a row? That question — finding the exact place an assumption was used — is Chapter 32 in miniature, and it is a fine place to end.
