---
title: "Chapter 28 — Compute, Simulate, and Check"
description: "Chapter 28 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part IV](/homepage/portfolio/tsmt/part-iv/)

## Start here

A simulation reapplies a rule to see what happens. A fast computation can still mislead through rounding, a bug, or a bad model. Test cases you can do by hand.

## Worked example

A calculator rounds to four significant digits. Find $\sqrt{10001}-100$. The root is $\approx100.005$, rounding to 100.0; subtracting gives 0. The error was tiny next to the root, huge next to the difference wanted. This is **cancellation**.

Rewrite with the conjugate before computing:

$$\sqrt{10001}-100=\frac{10001-10000}{\sqrt{10001}+100}=\frac{1}{\sqrt{10001}+100}.$$

Now the rounded root gives $\approx0.005$. An exact rewrite fixed it. For simulations separate **verification** (did the computation follow your rules?) from **validation** (do the rules describe reality?).

## Try it

- **Practice.** Rewrite $\sqrt{n+1}-\sqrt n$ to avoid subtracting near-equal roots, for large positive $n$.
- **Stretch.** Estimate by simulation the chance two fair dice sum to 7. How can you verify exactly? What evidence would validate the fair-independent model for real dice?

## Check your work

**Practice.** $1/(\sqrt{n+1}+\sqrt n)$.

**Stretch.** Simulate independent faces 1–6; count pairs summing to 7. Exactly: 6 of 36 ordered pairs, so $1/6$. For real dice, collect many pairs and compare face and joint frequencies with the model, allowing sampling noise.

---

Previous: [Chapter 27 — Check Units and Scaling](/homepage/portfolio/tsmt/chapter-27/)

Next: [Chapter 29 — Ask What the Data Can Tell You](/homepage/portfolio/tsmt/chapter-29/)
