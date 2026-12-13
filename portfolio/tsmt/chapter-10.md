---
title: "Chapter 10 — Prove a Pattern by Induction"
description: "Chapter 10 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

A row of numbered tiles: tile 1 falls, and tile $k$ falling knocks over $k+1$. Together that fells every tile. **Induction** is the same chain, with statements instead of tiles.

## Worked example

Show the first $n$ positive odd integers sum to $n^2$. At $n=1$ the sum is 1. Assume it is $k^2$ after $k$ terms. The next odd number is $2k+1$, so the new sum is

$$k^2+2k+1=(k+1)^2.$$

The first check is the **base case**. The second is the **inductive step**: get the next case from the current one. Make sure the step starts where the base case ends.

## Try it

- **Practice.** Prove $2^n\ge n+1$ for all integers $n\ge0$.
- **Stretch.** Prove every integer $n\ge2$ is prime or a product of primes. Use **strong induction**: the step may use all earlier cases.

## Check your work

**Practice.** $2^0=1$. If $2^k\ge k+1$, then $2^{k+1}\ge2(k+1)\ge k+2$ for $k\ge0$.

**Stretch.** 2 is prime. If $n$ is composite, write $n=ab$ with $2\le a,b<n$. Apply the assumption to both factors and combine their prime factors.

---

Previous: [Chapter 09 — Use Symmetry Without Losing Cases](/homepage/portfolio/tsmt/chapter-09/)

Next: [Chapter 11 — Look at the Smallest or Largest Case](/homepage/portfolio/tsmt/chapter-11/)
