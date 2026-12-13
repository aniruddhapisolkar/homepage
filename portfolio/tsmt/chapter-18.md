---
title: "Chapter 18 — Generalize Without Breaking the Argument"
description: "Chapter 18 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

A $3\times5$ grid has 15 cells. The same reasoning gives $ab$ cells for $a$ rows and $b$ columns. **Generalizing** means finding a family of problems that share one argument.

## Worked example

Three positive numbers, each at most 5, sum to at most 15. For $n$ numbers each at most $M$, the sum is at most $nM$. Just add the $n$ inequalities. Positivity was never used, so it also holds for negative numbers and negative $M$. But every term must be at most $M$. Knowing only the first term is, is not enough.

To generalize: look at each step of the proof, swap specific values for variables, and keep the conditions that make each step legal.

## Try it

- **Practice.** A $4\times4$ grid has 16 cells. Generalize to a grid, then to a stack of grids.
- **Stretch.** Six players, every pair plays once: 15 games. Give a formula for $n$ players. Now each pair plays twice, but some games are canceled. What extra information fixes the new total?

## Check your work

**Practice.** $a\times b$ grid: $ab$ cells. Stack of $c$ grids: $abc$.

**Stretch.** Each player is in $n-1$ games, giving $n(n-1)/2$ games. Twice per pair: $n(n-1)$ scheduled, minus the number canceled. Knowing only *who* had cancellations may not give their count.

---

Previous: [Chapter 17 — Work Backwards From the Goal](/homepage/portfolio/tsmt/chapter-17/)

Next: [Chapter 19 — Recognize the Same Structure in Disguise](/homepage/portfolio/tsmt/chapter-19/)
