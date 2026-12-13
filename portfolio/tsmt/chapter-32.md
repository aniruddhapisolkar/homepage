---
title: "Chapter 32 — Find Counterexamples and Test the Boundaries"
description: "Chapter 32 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part V](/homepage/portfolio/tsmt/part-v/)

## Start here

"Every odd integer is prime" looks plausible from 3, 5, 7. But 9 is odd and not prime. One **counterexample** settles a claim about every member of a group.

## Worked example

Claim: if positive integers $a,b$ share no factor $>1$, and $a$ divides $bc$, then $a$ divides $c$. Test the first assumption by dropping it, keeping the rest. Take $a=6$, $b=4$, $c=3$. Then $6\mid12$ but $6\nmid3$. The shared factor 2 in $a$ and $b$ supplies a factor $c$ lacks.

This is **boundary hunting**: drop one assumption, keep the others, search for a case breaking the conclusion. If a candidate breaks a condition you meant to keep, discard it and retry.

## Try it

- **Practice.** Disprove "If $a^2>b^2$ then $a>b$" for integers. Find a restriction on both variables that repairs it.
- **Stretch.** For positive integers $a,b$ sharing a factor $>1$, prove some positive $c$ has $a\mid bc$ but $a\nmid c$.

## Check your work

**Practice.** $a=-3$, $b=2$: $9>4$ but $-3<2$. Restrict to $a,b\ge0$: if $a\le b$ then $a^2\le b^2$, so the claim holds.

**Stretch.** Let $d>1$ divide both $a$ and $b$. Take $c=a/d$. Then $bc=a(b/d)$ is a multiple of $a$, while $0<c<a$ rules out $a\mid c$.

---

Previous: [Chapter 31 — Turn a Pattern Into a Conjecture](/homepage/portfolio/tsmt/chapter-31/)

Next: [Chapter 33 — Run an Experiment That Can Surprise You](/homepage/portfolio/tsmt/chapter-33/)
