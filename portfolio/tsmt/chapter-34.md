---
title: "Chapter 34 — Invent a Problem Worth Solving"
description: "Chapter 34 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part V](/homepage/portfolio/tsmt/part-v/)

## Start here

Any 11 distinct integers from 1 to 20 include two summing to 21. What if the target is 20? Changing one number shows which part of the argument mattered.

## Worked example

Sum 21: ten pairs $(1,20),(2,19),\dots,(10,11)$. Sum 20: nine pairs $(1,19),(2,18),\dots,(9,11)$, plus two unpaired, 10 and 20. Choices must be distinct, so 10 cannot pair with itself.

Avoid a sum of 20: take one from each pair plus both unpaired numbers — 11 choices. Any 12 must take a full pair. The change gave a new sharp threshold and explained why it moved.

To invent a problem: change one rule, predict which solution step breaks, and see if the new version has a clean answer or an interesting block.

## Try it

- **Practice.** In the same range, find the smallest number of distinct choices guaranteeing a pair summing to 19.
- **Stretch.** For choices from 1 to $N$, give a threshold rule for any target sum $s$ where at least one distinct pair exists.

## Check your work

**Practice.** Nine pairs $(1,18),\dots,(9,10)$, plus unpaired 19, 20. One per pair plus both unpaired: 11. Guarantee starts at 12.

**Stretch.** Each number has at most one distinct partner, $s-x$, so valid pairs are disjoint. With $p$ pairs, the largest pair-free choice has $N-p$ elements (one per pair, plus all unpaired). Threshold: $N-p+1$. Count $p$ via allowed $x$ with $x<s-x$ and $1\le s-x\le N$.

---

Previous: [Chapter 33 — Run an Experiment That Can Surprise You](/homepage/portfolio/tsmt/chapter-33/)

Next: [Chapter 35 — Decide What to Work On Next](/homepage/portfolio/tsmt/chapter-35/)
