---
title: "Chapter 22 — Estimate Growth With Bounds"
description: "Chapter 22 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

An exact value can be costly. Two simple bounds can still show how a value grows for large inputs. **Asymptotic reasoning** compares growth at large sizes.

## Worked example

Let $H_k=1+1/2+\cdots+1/k$. At $k=8$, group terms after 1 into blocks: indices 2; 3–4; 5–8. Each block adds between $1/2$ and 1. The last block has four terms, each between $1/8$ and $1/4$.

For $k=2^m$ there are $m$ blocks. Block $j$ has $2^{j-1}$ terms, denominators above $2^{j-1}$ and at most $2^j$. So

$$1+m/2\le H_{2^m}\le1+m.$$

Each doubling adds one block. Both bounds say logarithmic growth: $m$ counts the doublings to reach $2^m$. For other cutoffs, compare with the nearest powers of two.

## Try it

- **Practice.** Bound $H_{32}$ using the formulas above.
- **Stretch.** Prove $1+1/4+1/9+\cdots+1/n^2\le2$ for every positive integer $n$. Compare $1/k^2$ with $1/(k(k-1))$ for $k\ge2$; look for cancellation.

## Check your work

**Practice.** $32=2^5$, so the interval is $[3.5,6]$.

**Stretch.** $1/k^2\le1/(k(k-1))=1/(k-1)-1/k$. Summing from 2 to $n$ telescopes to $1-1/n$. Add the first term: at most $2-1/n$.

---

Previous: [Chapter 21 — Reason With Probability](/homepage/portfolio/tsmt/chapter-21/)

Next: [Chapter 23 — See the Same Fact in Two Ways](/homepage/portfolio/tsmt/chapter-23/)
