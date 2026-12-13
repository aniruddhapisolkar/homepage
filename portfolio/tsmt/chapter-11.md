---
title: "Chapter 11 — Look at the Smallest or Largest Case"
description: "Chapter 11 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

In a finite group, pick a shortest person. Nobody is shorter. That sounds trivial, but in hard problems an extreme choice often gives an inequality, or rules out a move, before any calculation.

## Worked example

People in a row each claim someone beside them is taller. Pick a tallest person. Neither neighbor is taller, so the claims cannot all be true. Ties are fine: the claim needs someone *strictly* taller.

This is the **extremal principle**. Choose what to maximize or minimize, check an extreme exists, then ask what would break its defining property. Finite nonempty sets of numbers have a largest and smallest member. Infinite ones need care: $1,1/2,1/3,\dots$ has no smallest member.

## Try it

- **Practice.** At a tournament each player played a different positive number of matches; each pair played at most once. Show this is impossible with at least two players.
- **Stretch.** A finite set of distinct integer points on a line has at least two points. Prove some pair of neighboring points has the smallest distance of any pair.

## Check your work

**Practice.** With $n$ players, the largest count is at most $n-1$, and there are only $n-1$ positive counts available. Or: the player with the smallest count needs $n-1$ larger distinct counts above, forcing the largest to be at least $n$.

**Stretch.** Take a closest pair. A point between them would give a smaller distance, contradicting the choice.

---

Previous: [Chapter 10 — Prove a Pattern by Induction](/homepage/portfolio/tsmt/chapter-10/)

Next: [Chapter 12 — Count the Same Objects Two Ways](/homepage/portfolio/tsmt/chapter-12/)
