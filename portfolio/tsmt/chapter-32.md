---
title: "Chapter 32 — Find Counterexamples and Test the Boundaries"
description: "Chapter 32 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part V](/homepage/portfolio/tsmt/part-v/)

## Start here

Chapter 31 formed a conjecture and watched $n=41$ kill the first version. This chapter generalises that moment into a method: to understand a claim, find exactly where it breaks.

Start with the simplest possible breakage. "Every odd integer is prime" looks plausible from 3, 5, 7 — the first odd numbers many of us list. But 9 is odd and not prime, since $9 = 3\cdot3$. One **counterexample** settles a claim about every member of a group: a single member violating the claim is enough, and no number of confirming members can outweigh it.

Notice the asymmetry, because it shapes research strategy. Proving "every" claims is work; the claim covers infinitely many cases. Disproving one takes a single well-chosen case. When a claim is handed to you, the cheapest first test is often to hunt for its counterexample — especially at the boundaries: the smallest cases, the largest, the ones where an assumption is strained.

## Worked example

Here is a true claim, used as a specimen for boundary hunting. Suppose positive integers $a$ and $b$ share no factor greater than 1 — they are coprime — and suppose $a$ divides $bc$. Claim: then $a$ divides $c$.

You may already believe this; it was used in Chapter 14. Instead of proving it again, interrogate it. Which assumption is load-bearing? Test the first assumption by dropping it, keeping the rest.

Keep $a$ dividing $bc$, allow $a$ and $b$ to share a factor, and search for a case where $a$ does not divide $c$. Try $a=6$, $b=4$, $c=3$. Then $bc = 12$, and $6$ divides 12 — the divisibility assumption holds. But $6$ does not divide $3$. The conclusion fails.

Now examine the specimen. Why did it break? The shared factor 2 in $a$ and $b$ supplies a factor that $c$ lacks: $a=6$ needs a factor 2, $b=4$ provides it, and $c=3$ has no 2 to offer. When $a$ and $b$ are coprime, no such borrowed factor exists, and every prime of $a$ must be found inside $c$. The boundary hunt has located the load-bearing assumption by removing it.

This is **boundary hunting**: drop one assumption, keep the others, search for a case breaking the conclusion. If a candidate breaks a condition you meant to keep, discard it and retry — a counterexample must obey every condition except the one under test, or it proves nothing about that condition.

Boundary hunting repays its small cost twice over. When it finds a counterexample, you have learned the claim is false as stated, and often how to repair it. When a serious hunt fails, you have evidence — not proof, but evidence — that the assumption may be droppable, and a hint about why the claim might hold more generally. Either outcome sharpens the claim you actually believe.

## Try it

Practice hunts a boundary in an inequality claim about integers, where negative numbers are the usual hiding place. Stretch asks you to prove that the boundary found in the worked example is real: once the coprime assumption is dropped, counterexamples always exist.

- **Practice.** Disprove "If $a^2>b^2$ then $a>b$" for integers. Find a restriction on both variables that repairs it.
- **Stretch.** For positive integers $a,b$ sharing a factor $>1$, prove some positive $c$ has $a\mid bc$ but $a\nmid c$.

For Practice, squares erase sign, so test negative values of $a$ first. For Stretch, build your $c$ from $a$ and the shared factor, as the worked example's specimen suggests.

## Check your work

**Practice.** Take $a=-3$ and $b=2$. Then $a^2 = 9$ and $b^2 = 4$, so $a^2 > b^2$ holds. But $a = -3$ is not greater than $b = 2$. The claim fails for integers in general, because squaring cannot distinguish a number from its negative.

Repair it by restricting both variables to be nonnegative: suppose $a, b \ge 0$. If $a \le b$, then multiplying the inequality by itself (legal for nonnegative numbers) gives $a^2 \le b^2$. Contrapositively, $a^2 > b^2$ forces $a > b$. The restriction excludes exactly the sign ambiguity the counterexample exploited, and the repaired claim covers every case the original intended.

**Stretch.** Let $d > 1$ be a common divisor of $a$ and $b$, which exists by assumption. Take $c = a/d$, a positive integer smaller than $a$.

Then $bc = b\cdot(a/d) = a\cdot(b/d)$, and since $b/d$ is a whole number, $bc$ is a multiple of $a$: $a$ divides $bc$. But $0 < c < a$, and no positive multiple of $a$ is smaller than $a$, so $a$ cannot divide $c$.

So whenever the coprime assumption is dropped, a counterexample can be manufactured on demand, not merely found by luck. The boundary is exact: coprimality is precisely the condition separating "always divides $c$" from "sometimes does not".

---

Previous: [Chapter 31 — Turn a Pattern Into a Conjecture](/homepage/portfolio/tsmt/chapter-31/)

Next: [Chapter 33 — Run an Experiment That Can Surprise You](/homepage/portfolio/tsmt/chapter-33/)
