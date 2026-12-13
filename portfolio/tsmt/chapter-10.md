---
title: "Chapter 10 — Prove a Pattern by Induction"
description: "Chapter 10 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Some problems ask about a pattern that continues without end: a sum with $n$ terms, for every positive integer $n$. Checking the first few cases suggests the pattern, but never proves it for all $n$. This chapter introduces the standard way to make the step from "some cases" to "every case".

Picture a row of numbered tiles. Tile 1 is pushed over. In addition, tile $k$ falling knocks over tile $k+1$. Together, those two facts fell every tile in the row — there is nowhere for the chain to stop.

**Induction** is the same chain, with statements instead of tiles. We prove the first statement, and we prove that each statement implies the next one. If both links hold, the statements stand for all $n$, one after another.

The picture is worth keeping, because it names the two places an induction can break. If the first tile never falls, nothing happens. If one tile fails to knock over the next, the chain stops there. A complete induction checks both links.

## Worked example

Let us run the chain on a concrete pattern: the sum of the first $n$ positive odd integers.

The claim is that it equals $n^2$. Test the pattern on small cases first, to see what we are aiming at. For $n=1$, the sum is just 1, and $1^2 = 1$. For $n=2$, the sum is $1+3=4=2^2$. For $n=3$, adding 5 gives 9, which is $3^2$. The pattern holds so far.

Now we need links, not more examples. First, the starting link. At $n=1$ the sum is 1, which equals $1^2$. This first check is the **base case**.

Next, the connecting link. Assume the pattern holds after $k$ terms — that is, the first $k$ odd integers sum to $k^2$. We want to reach $k+1$ terms. The next odd number after the first $k$ odds is $2k+1$, so the new sum is

$$k^2+2k+1=(k+1)^2.$$

That is exactly the pattern at $k+1$. This second check is the **inductive step**: get the next case from the current one.

With both links in place, the chain runs to every $n$: the base case starts it, and the step keeps it going. Notice how the algebra at the heart of the step, $k^2+2k+1 = (k+1)^2$, is the whole content. Induction does not replace computation; it organises it into a chain a reader can verify.

One practical warning before you write your own inductions: make sure the step starts where the base case ends. If your base case is $n=1$ but your step quietly assumes $n\ge 2$ in a way that skips a case, the chain has a gap. Match the two links deliberately, every time.

## Try it

For both problems, write the base case and the inductive step as two clearly labelled paragraphs. In Practice, do the arithmetic for the step on paper, one line at a time. In Stretch, notice that one step forward needs only the previous case, but the step we ask for may need more.

- **Practice.** Prove $2^n\ge n+1$ for all integers $n\ge0$.
- **Stretch.** Prove every integer $n\ge2$ is prime or a product of primes. Use **strong induction**: the step may use all earlier cases.

## Check your work

**Practice.** Base case: at $n=0$, $2^0 = 1$, and $n+1 = 1$, so $2^n \ge n+1$ holds, with equality.

Inductive step: assume $2^k \ge k+1$ for some $k \ge 0$. Double both sides: $2^{k+1} \ge 2(k+1)$. Now $2(k+1) = 2k+2 \ge k+2$, since $k \ge 0$. Chaining the inequalities, $2^{k+1} \ge k+2$. That is the pattern at $k+1$, so the chain continues. The base case starts at $n=0$ and the step works for every $k \ge 0$ — the links meet, with no gap.

**Stretch.** This claim needs the stronger version of the chain, because a number's factors can be much smaller than its immediate predecessor. Strong induction lets the step use *all* earlier cases, not just the last one.

Base case: 2 is prime, so the claim holds at the start.

Inductive step: take any $n \ge 2$, and assume the claim holds for every integer from 2 up to $n-1$. If $n$ itself is prime, we are done. If $n$ is composite, write $n = ab$ with $2 \le a, b < n$. Both factors are smaller than $n$, so the assumption applies to each of them: each is prime or a product of primes. Multiply those prime factors together, and they multiply to $n$. So $n$ is a product of primes too.

Notice what strong induction bought us. Ordinary induction would have assumed only the case $n-1$, which tells us nothing about the factors $a$ and $b$. Allowing the step to reach back to every earlier case is exactly the extra strength this proof needed.

---

Previous: [Chapter 09 — Use Symmetry Without Losing Cases](/homepage/portfolio/tsmt/chapter-09/)

Next: [Chapter 11 — Look at the Smallest or Largest Case](/homepage/portfolio/tsmt/chapter-11/)
