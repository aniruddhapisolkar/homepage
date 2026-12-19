---
title: "11.6 Kirchhoff’s Loop Rule"
description: "Kirchhoff’s Loop Rule in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 11](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-11/)

Two opposing batteries of 12 V and 4 V share a loop with resistances 2 Ω and 6 Ω. Traverse from minus to plus across the larger battery. The loop equation $12-2I-4-6I=0$ gives 1 A. A potential graph starting at zero visits 12, 10, 6 and 0 V.

When no changing magnetic flux threads the circuit loop, choose either direction around it and add the signed potential changes:

$$
\sum_{\text{loop}}\Delta V=0,
$$

because a charge returning to its start has the same potential energy; the electrostatic field is conservative, $\oint\mathbf{E}\cdot d\mathbf{s}=0$.

Choose a traversal direction and keep signs consistent:

- Battery, negative to positive: $+\varepsilon$; positive to negative: $-\varepsilon$.
- Resistor, along assumed current: $-IR$; opposite: $+IR$.

If the calculated current is negative, its actual direction is opposite the direction you chose. Any point can be the zero of potential because the loop sum uses only differences. Choose any sequence of branches that returns to its starting point; it does not need to follow the outer boundary.

A battery branch with internal resistance contributes $\varepsilon-Ir$ when traversed from negative to positive along the current.

One independent equation per independent loop; with $b$ branches and $n$ nodes, $b-n+1$ loop equations plus junction equations solve all currents.

A plot of $V$ versus position rises across a battery and falls across resistors along the current, returning to its starting value after one loop.

![Potential versus position around a two-resistor series loop, showing rises at the battery and drops across resistors](/homepage/static/images/physics-c/electromagnetism/11.6-loop-potential-graph.svg)

The rule is the circuit form of $\Delta V=-\int\mathbf{E}\cdot d\mathbf{s}$. It is independent of loop shape or path, because the static field is conservative, and with $V=IR$ it determines the currents. With changing magnetic flux the field is nonconservative, and the loop rule must include the induced emf.

---

Previous: [11.5 Compound Direct Current Circuits](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-5/)

Next: [11.7 Kirchhoff’s Junction Rule](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-7/)
