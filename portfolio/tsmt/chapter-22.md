---
title: "Chapter 22 — Estimate Growth With Bounds"
description: "Chapter 22 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

Sometimes an exact value is not worth its cost. What you need instead is how a quantity *grows* as the input gets large: does it double, triple, or crawl? Two simple bounds — one below, one above — can answer that question without an exact formula.

An exact value can be costly. Two simple bounds can still show how a value grows for large inputs. **Asymptotic reasoning** compares growth at large sizes: it asks how a quantity behaves as $n$ becomes big, and tolerates a factor of, say, 3 between the bounds, if the growth pattern is clear.

This chapter's example is the harmonic sum $H_k = 1 + 1/2 + \cdots + 1/k$, the sum of reciprocals up to $k$. It grows slowly, and estimating it well is a model for many growth estimates.

## Worked example

Let us estimate $H_k$ by grouping terms into blocks. Start small, at $k=8$, so every block is visible:

$$H_8 = 1 + \frac12 + \left(\frac13+\frac14\right) + \left(\frac15+\cdots+\frac18\right).$$

Group the terms after 1 by their ranges: indices 2 alone; then 3–4; then 5–8. Each new block doubles in length, and its denominators lie in a matching range. The last block, indices 5 to 8, has four terms, each between $1/8$ and $1/4$ — two of those terms, $1/5$ and $1/6$, sit strictly inside that range.

Estimate each block from below and above. A block with denominators up to $2^j$ has every term at least $1/2^j$; a block with denominators above $2^{j-1}$ has every term at most $1/2^{j-1}$. Each block adds between $1/2$ and 1. That is the whole trick: blocks are coarse, but they are easy to bound.

Now generalise to $k = 2^m$, a power of two. There are $m$ blocks after the initial 1. Block $j$ has $2^{j-1}$ terms, with denominators above $2^{j-1}$ and at most $2^j$. Each block contributes between $1/2$ and 1, and there are $m$ blocks, so

$$1+m/2 \le H_{2^m} \le 1+m.$$

Read the conclusion as a growth statement. Each doubling of the cutoff adds exactly one block. Both bounds grow linearly in $m$: the harmonic sum at least doubles its lower bound and at most doubles its upper bound whenever the cutoff doubles. That is *logarithmic* growth in $k$ — because $m$ counts the doublings needed to reach $2^m$. The exact value of $H_k$ is messy; its growth rate is now pinned between two simple lines.

For cutoffs that are not powers of two, compare with the nearest powers of two. The harmonic sum only increases as $k$ grows, so squeezing $k$ between $2^m$ and $2^{m+1}$ squeezes $H_k$ between the corresponding bounds.

## Try it

Practice applies the formula at a specific power of two. Stretch changes the sum entirely, to a convergent one, and asks for a bound by comparison and cancellation.

- **Practice.** Bound $H_{32}$ using the formulas above.
- **Stretch.** Prove $1+1/4+1/9+\cdots+1/n^2\le2$ for every positive integer $n$. Compare $1/k^2$ with $1/(k(k-1))$ for $k\ge2$; look for cancellation.

For Practice, write 32 as a power of two first. For Stretch, the hint suggests replacing each term from $k=2$ onwards by a slightly larger term that turns into a difference of two fractions — then watch adjacent differences cancel.

## Check your work

**Practice.** $32 = 2^5$, so $m = 5$. The formula gives $1 + 5/2 \le H_{32} \le 1 + 5$, that is, $3.5 \le H_{32} \le 6$. The interval $[3.5, 6]$ is wide, but it already tells us the growth story: reaching 32 by five doublings from 1 keeps the sum modest, between three-and-a-half and six.

**Stretch.** Compare each term with a telescoping neighbour. For $k \ge 2$, we have $k^2 \ge k(k-1)$, so reciprocals reverse: $1/k^2 \le 1/(k(k-1))$. And partial fractions — writing one fraction as a difference of two — gives

$$\frac{1}{k(k-1)} = \frac{1}{k-1} - \frac{1}{k}.$$

Sum from $k=2$ to $k=n$. The right-hand side telescopes: each term's second part cancels the next term's first part, leaving only $1 - 1/n$. Adding the first term of the original sum, which is 1, gives a total of at most $1 + (1 - 1/n) = 2 - 1/n$, which is certainly at most 2.

Notice the contrast with the worked example. There, blocks grew without bound, slowly. Here, each term is trapped by a cancellation chain, and the whole sum stays below 2 forever, however large $n$ becomes. Both are asymptotic reasoning: in one case bounds track growth; in the other, a bound proves growth stops. The next chapter steps back from estimates to exact identities, seen in two ways at once.

---

Previous: [Chapter 21 — Reason With Probability](/homepage/portfolio/tsmt/chapter-21/)

Next: [Chapter 23 — See the Same Fact in Two Ways](/homepage/portfolio/tsmt/chapter-23/)
