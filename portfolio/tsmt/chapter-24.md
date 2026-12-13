---
title: "Chapter 24 — Combine Strategies and Know When to Switch"
description: "Chapter 24 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

One method often opens the door, another finishes. If a direct proof stalls, write what would finish it. Then pick a method that supplies that step.

## Worked example

Show $x^2=2y^2$ has only the integer solution $(0,0)$. Parity (Chapter [4](/homepage/portfolio/tsmt/chapter-04/)) forces $x,y$ even. If a nonzero solution exists, take one with smallest positive $|y|$ (nonempty sets of positive integers have a least member; $y=0$ would force $x=0$).

Halve both coordinates. The equation still holds, with smaller positive $|y|$: contradiction. So no nonzero solution exists. The chain: parity gives a legal move, an extremal choice makes it decisive, and **descent** names the smaller-solution argument.

## Try it

- **Practice.** Name a method when moves seem to preserve something. Name a different one when you must show a candidate is best.
- **Stretch.** Prove $x^2+y^2=3z^2$ has no nonzero integer solution. Start with square remainders mod 3.

## Check your work

**Practice.** Invariant for the first. Bound plus attaining example for the second.

**Stretch.** Squares are 0 or 1 mod 3. Their sum is 0 mod 3 only if both are 0, so $3\mid x,y$. Then $x^2+y^2$ is divisible by 9, so $3\mid z^2$, hence $3\mid z$. Divide all by 3. A smallest positive $|z|$ solution would give a smaller one. If $z=0$, then $x=y=0$.

### Stretch further

Write a positive integer $n$ as an ordered list of 1s and 2s. Count lists two ways. First by last entry: find a rule for consecutive counts. Then by the number $k$ of 2s: there are $n-k$ entries total, so choose positions for the $k$ twos. Compare what each count helps you compute.

---

Previous: [Chapter 23 — See the Same Fact in Two Ways](/homepage/portfolio/tsmt/chapter-23/)

Next: [Part III checkpoint](/homepage/portfolio/tsmt/part-iii/#part-iii-checkpoint)
