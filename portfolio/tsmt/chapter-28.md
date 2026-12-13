---
title: "Chapter 28 — Compute, Simulate, and Check"
description: "Chapter 28 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part IV](/homepage/portfolio/tsmt/part-iv/)

## Start here

Chapter 27 checked formulas by their units. This chapter checks computations and simulations themselves. A computer's speed makes a particular failure dangerous: a fast computation can still mislead, through rounding, a bug, or a bad model — and it misleads with many digits, which look like authority.

The defence is to test cases you can do by hand. If a procedure cannot reproduce a small case whose answer you know independently, its large-case answers deserve no trust. If it *can*, you have at least verified that it follows its own rules — which, as we will see, is only half of checking.

## Worked example

First, a rounding failure you can meet with a pocket calculator. Suppose your calculator rounds to four significant digits — four digits that matter. Find $\sqrt{10001} - 100$.

The square root is approximately 100.005, which rounds to 100.0 at four significant figures. Subtracting 100 gives 0.

But the true difference is about 0.005, not 0. The error was tiny next to the root — a few thousandths in a hundred — and huge next to the difference wanted, wiping it out entirely. This is **cancellation**: subtracting two nearly equal numbers throws away the digits where they agree, and keeps the digits where rounding errors live.

The fix is not a better calculator; it is a better form. Rewrite with the conjugate — multiply top and bottom by $\sqrt{10001} + 100$ — before computing:

$$\sqrt{10001}-100=\frac{10001-10000}{\sqrt{10001}+100}=\frac{1}{\sqrt{10001}+100}.$$

Now no cancellation occurs: the numerator is exactly 1. Even the rounded root gives approximately $1/200$, about 0.005. An exact rewrite fixed a problem that extra precision would only have postponed. Whenever a computation subtracts near-equals, suspect cancellation and look for an algebraic rewrite first.

Simulations need a broader version of the same honesty. For simulations separate **verification** from **validation**:

- **Verification** asks: did the computation follow your rules? Test cases with known answers, unit checks, and hand-checkable small runs all belong here.
- **Validation** asks: do the rules describe reality? Comparing simulation output against measured outcomes belongs here.

A simulation can pass verification perfectly while failing validation completely — the code faithfully implements a model of a world that does not exist. Chapter 25's kitchen is the picture to keep: a flawless simulation of unlimited supply would still predict 35 lunches in hour 4, and reality would serve 30. Naming which of the two checks you are doing, and which you are not, prevents the most common applied-computing overclaim.

## Try it

Practice generalises the conjugate rewrite. Stretch asks you to simulate a probability, verify it exactly, and say what evidence would validate the model for real objects.

- **Practice.** Rewrite $\sqrt{n+1}-\sqrt n$ to avoid subtracting near-equal roots, for large positive $n$.
- **Stretch.** Estimate by simulation the chance two fair dice sum to 7. How can you verify exactly? What evidence would validate the fair-independent model for real dice?

For Practice, multiply by the conjugate $\sqrt{n+1}+\sqrt n$ over itself, and see what the numerator becomes. For Stretch, keep the three questions separate: what does the simulation say, what does exact counting say, and what would real dice have to show?

## Check your work

**Practice.** Multiply numerator and denominator by the conjugate $\sqrt{n+1}+\sqrt n$. The numerator becomes $(n+1) - n = 1$, and the difference is

$$\sqrt{n+1}-\sqrt n = \frac{1}{\sqrt{n+1}+\sqrt n}.$$

For large $n$ the denominator is about $2\sqrt n$, so the difference is small — roughly $1/(2\sqrt n)$ — but now it is computed as a reciprocal, with no subtraction of near-equals and no cancellation. The rewrite is exact, so it serves for all positive $n$, not only large ones; it merely *matters* most when $n$ is large.

**Stretch.** Simulation: generate independent faces uniformly from 1 to 6 for two dice, sum them, repeat many times, and count the fraction of trials summing to 7. With enough trials the fraction settles near the true chance.

Exact verification: there are 36 equally likely ordered pairs. The pairs summing to 7 are $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$ — six of them. So the exact chance is $6/36 = 1/6$, which the simulation should approach. Agreement between simulation and exact count is *verification*: the simulation follows its rules.

Validation is a different question, about real dice. Collect many throws of the actual dice. Compare the frequency of each face with the model's uniform $1/6$, and the joint frequencies — how often each pair occurs — with independence: for instance, whether a 6 on the first die changes the distribution on the second. Systematic deviations beyond what sampling noise explains would mean the fair-independent model does not describe these dice, however correctly it was simulated. That comparison, against the world rather than against arithmetic, is validation.

---

Previous: [Chapter 27 — Check Units and Scaling](/homepage/portfolio/tsmt/chapter-27/)

Next: [Chapter 29 — Ask What the Data Can Tell You](/homepage/portfolio/tsmt/chapter-29/)
