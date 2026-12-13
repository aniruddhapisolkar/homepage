---
title: "Chapter 31 — Turn a Pattern Into a Conjecture"
description: "Chapter 31 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part V](/homepage/portfolio/tsmt/part-v/)

## Start here

$n^2+n+41$ gives 41, 43, 47, 53, 61 at $n=0,1,2,3,4$. All prime. Always? At $n=41$ the value is $41\cdot43$, composite.

## Worked example

A **conjecture** is a precise claim you suspect is true but have not proved. "Looks prime often" is too vague. "For every nonnegative integer $n$, $n^2+n+41$ is prime" has a clear domain and a clear way to fail.

The failure raises a sharper question: when is the expression divisible by 41? It equals $n(n+1)+41$, so 41 divides it exactly when 41 divides $n(n+1)$. A prime dividing a product divides a factor, so this happens exactly when $n$ or $n+1$ is a multiple of 41. A vague guess about all primes became a provable claim about one factor.

## Try it

- **Practice.** State a precise conjecture about $n^2+n$ for all integers, and prove it.
- **Stretch.** For prime $p$, characterize all integers $n$ with $p$ dividing $n^2+n+p$. Then find a composite $p$ where that claim fails.

## Check your work

**Practice.** $n^2+n=n(n+1)$ is even: one of two consecutive integers is even.

**Stretch.** Prime $p$ divides the expression exactly when $p$ divides $n$ or $n+1$. Counterexample: $p=6$, $n=2$. Then $6\mid2\cdot3$, but 6 divides neither factor.

---

Previous: [Chapter 30 — Follow Feedback Through a System](/homepage/portfolio/tsmt/chapter-30/)

Next: [Chapter 32 — Find Counterexamples and Test the Boundaries](/homepage/portfolio/tsmt/chapter-32/)
