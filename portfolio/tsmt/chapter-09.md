---
title: "Chapter 09 — Use Symmetry Without Losing Cases"
description: "Chapter 9 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

For numbers $a$ and $b$, can you assume $a\le b$? Yes, if swapping the names changes neither the problem nor the conclusion. Check what the labels mean first.

## Worked example

Show $a+b\le 2\max(a,b)$. Assume $a\le b$. Then $a+b\le b+b$. The other case follows by swapping names. That is **without loss of generality**.

But suppose $a+b=10$ and $a$ is a multiple of 3. Swapping can break the rule about $a$: $(6,4)$ is allowed, $(4,6)$ is not. Symmetry vanishes when one label has a special role.

## Try it

- **Practice.** Two fair coins flip. By symmetry, why do "first heads, second tails" and "first tails, second heads" have equal probability? Assume independent flips.
- **Stretch.** Among any six people, some three are all mutual acquaintances or all mutual strangers (assume acquaintance is symmetric). Pick one person and look at their five relationships.

## Check your work

**Practice.** Swapping the flips swaps the two outcomes but keeps each probability. Each is $1/4$.

**Stretch.** The person has at least three relationships of one kind. Say they know three people. If two of those know each other, they plus the person form an acquaintance triple. Else those three are mutual strangers. For three stranger relationships, swap the words "acquaintance" and "stranger".

---

Previous: [Chapter 08 — Track What Stays the Same or Moves One Way](/homepage/portfolio/tsmt/chapter-08/)

Next: [Chapter 10 — Prove a Pattern by Induction](/homepage/portfolio/tsmt/chapter-10/)
