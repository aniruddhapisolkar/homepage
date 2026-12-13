---
title: "Chapter 31 — Turn a Pattern Into a Conjecture"
description: "Chapter 31 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part V](/homepage/portfolio/tsmt/part-v/)

## Start here

Part V begins the independent phase: no method is assigned, and the first skill is deciding what to claim in the first place.

Start with a pattern, the way researchers usually do. Consider the expression $n^2+n+41$. Evaluate it at $n=0,1,2,3,4$:

$$41,\ 43,\ 47,\ 53,\ 61.$$

All prime. Try a few more values on paper, if you like — the pattern is more stubborn than you might expect. Should we conjecture that it is *always* prime?

Before answering, look at $n=41$ itself: the value there is $41^2+41+41 = 41\cdot43$, plainly composite. The pattern breaks exactly where a sceptic told to "try special values" would look first: at the constant term itself, fed back in as the input.

That small drama contains the whole chapter. Patterns invite claims. Claims need precision. And precision — a stated domain, a stated claim — is what lets a single well-chosen case settle the matter.

## Worked example

A **conjecture** is a precise claim you suspect is true but have not proved. Both halves matter. "Suspect" means you may be wrong, and that is allowed — conjectures are meant to be tested, not believed. "Precise claim" means a reader could check, in principle, whether a given case confirms or refutes it.

Compare two candidate statements about our expression. "Looks prime often" is too vague: often compared to what, for which values of $n$? Nobody could disprove it, which means nobody could test it either. "For every nonnegative integer $n$, $n^2+n+41$ is prime" has a clear domain — nonnegative integers — and a clear way to fail: exhibit one $n$ where the value is composite. That is a real conjecture, and $n=41$ refutes it.

But refutation is not the end of the story; handled well, it raises a sharper question. The failure happened because 41 divided the value. So ask: *when* is this expression divisible by 41?

Rewrite the expression to expose the structure: $n^2+n+41 = n(n+1)+41$. Now 41 divides the whole expression exactly when 41 divides $n(n+1)$ — because the expression is that product plus a multiple of 41. And here a fact from earlier chapters does the heavy lifting: a prime dividing a product divides one of the factors. So 41 divides $n(n+1)$ exactly when $n$ or $n+1$ is a multiple of 41.

Look at what happened to the question. A vague hope — "maybe always prime" — became, through one counterexample and one rewrite, a provable, precise claim about divisibility by a single prime. That refinement is typical of real research: the valuable output is often not the original conjecture, true or false, but the sharper question it forced you to ask.

## Try it

Practice asks for a conjecture of the same shape, but one you can prove outright. Stretch generalises the divisibility question to an arbitrary prime, then asks where primality itself was used.

- **Practice.** State a precise conjecture about $n^2+n$ for all integers, and prove it.
- **Stretch.** For prime $p$, characterize all integers $n$ with $p$ dividing $n^2+n+p$. Then find a composite $p$ where that claim fails.

For Practice, compute $n^2+n$ for a few integers, positive and negative, and look for a property that holds every time before conjecturing. For Stretch, follow the worked example's rewrite with $p$ in place of 41, then hunt for a composite $p$ where "divides the product" behaves differently.

## Check your work

**Practice.** The values of $n^2+n$ at $n = 0, 1, 2, 3, 4$ are 0, 2, 6, 12, 20 — all even. A precise conjecture: *for every integer $n$, $n^2+n$ is even.* Proof: factor, $n^2+n = n(n+1)$, a product of two consecutive integers. One of any two consecutive integers is even, and a product containing an even factor is even. The domain — all integers, including negatives — is covered, because "one of $n$, $n+1$ is even" holds for negative $n$ too. Notice this conjecture, unlike the prime pattern, survives proof: the pattern had a reason, not just instances.

**Stretch.** For prime $p$, write $n^2+n+p = n(n+1)+p$. Since $p$ divides the added $p$, $p$ divides the whole expression exactly when $p$ divides $n(n+1)$. Because $p$ is prime, it divides a factor: exactly when $p$ divides $n$ or $p$ divides $n+1$. Those are all the integers $n$ asked for.

Where did primality matter? In the step "a prime dividing a product divides a factor". For composite $p$ it can fail, because the factors of $p$ can be split across the two terms. Counterexample: take $p=6$ and $n=2$. Then $n(n+1) = 2\cdot3 = 6$, so 6 divides the product — and hence divides $n^2+n+6$. But 6 divides neither $n=2$ nor $n+1=3$. The characterisation breaks, and it breaks at exactly the step that used primality. Finding that spot is boundary hunting, the subject of the next chapter.

---

Previous: [Chapter 30 — Follow Feedback Through a System](/homepage/portfolio/tsmt/chapter-30/)

Next: [Chapter 32 — Find Counterexamples and Test the Boundaries](/homepage/portfolio/tsmt/chapter-32/)
