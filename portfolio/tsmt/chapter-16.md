---
title: "Chapter 16 — Build an Object or an Algorithm"
description: "Chapter 16 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

To prove something exists, try to build it. If you claim a procedure always works, show its steps are correct *and* that it finishes.

## Worked example

Find $\gcd(48,18)$. Divide: $48=2\cdot18+12$. A number divides both 48 and 18 exactly when it divides both 18 and 12. Repeat: $(18,12)\to(12,6)\to(6,0)$.

This is **Euclid's algorithm**. Shared divisors stay the same each step. The second entry is a nonnegative integer that shrinks until 0. Then the first entry is the gcd, since its divisors also divide 0. Answer: 6.

## Try it

- **Practice.** Use Euclid's algorithm for 84 and 30. Why can 84 be dropped after step one?
- **Stretch.** Given any finite list of positive integers, build a positive integer with remainder 1 mod every list entry $>1$.

## Check your work

**Practice.** $(84,30)\to(30,24)\to(24,6)\to(6,0)$. Shared divisors stay put because $84=2\cdot30+24$.

**Stretch.** Multiply all entries, add 1. Each entry $>1$ divides the product, so it leaves remainder 1.

---

Previous: [Chapter 15 — Change the Representation](/homepage/portfolio/tsmt/chapter-15/)

Next: [Chapter 17 — Work Backwards From the Goal](/homepage/portfolio/tsmt/chapter-17/)
