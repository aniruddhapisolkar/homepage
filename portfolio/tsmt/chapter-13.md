---
title: "Chapter 13 — Use the Pigeonhole Principle"
description: "Chapter 13 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

If 13 people each pick a favorite month, some month gets at least two picks. With at most one per month, the total would be at most 12.

## Worked example

Pick six distinct integers from 1 to 10. Two must be consecutive. Use five boxes:

$$(1,2),\quad(3,4),\quad(5,6),\quad(7,8),\quad(9,10).$$

Six picks in five boxes put two in one box, and those two are consecutive. The real work was choosing boxes where a collision proves the claim.

## Try it

- **Practice.** Among eight integers, prove two differ by a multiple of 7.
- **Stretch.** Pick any $n+1$ distinct integers from 1 to $2n$ ($n\ge1$). Prove one divides another. Hint: divide by 2 while even.

## Check your work

**Practice.** Box by remainder mod 7 (seven boxes). Same remainder means difference is a multiple of 7.

**Stretch.** Write each pick as $2^k m$ with $m$ odd. Only $n$ odd values of $m$ lie up to $2n$, so two picks share $m$; the smaller then divides the larger.

---

Previous: [Chapter 12 — Count the Same Objects Two Ways](/homepage/portfolio/tsmt/chapter-12/)

Next: [Chapter 14 — Split Problems and Choose a Standard Form](/homepage/portfolio/tsmt/chapter-14/)
