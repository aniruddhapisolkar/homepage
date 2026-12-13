---
title: "Chapter 33 — Run an Experiment That Can Surprise You"
description: "Chapter 33 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part V](/homepage/portfolio/tsmt/part-v/)

## Start here

How many pieces can $n$ straight cuts make in a sheet of paper? Sketch cases. For 0 to 4 cuts, the maxima are 1, 2, 4, 7, 11. Increases: 1, 2, 3, 4. What explains them?

## Worked example

Take a convex sheet (say a rectangle) and straight cuts across it. Cut $k$ meets earlier cuts at most $k-1$ times inside, at distinct points. Those points split it into at most $k$ segments, and each segment splits one region. So the gain is at most $k$.

Can every gain be attained? Draw lines with distinct directions through the center, then nudge each line a little. Nudge one at a time, avoiding the finitely many shifts that would pass through an intersection of two placed lines. A small enough nudge keeps each pair's intersection near the center, hence inside (directions differ; pairs are finite). Now gains are $1,2,\dots,n$, total $1+n(n+1)/2$.

Sketches suggested the claim. Intersections explain the bound and when it is attainable.

## Try it

- **Practice.** Predict the maximum after six cuts. What if all six are parallel?
- **Stretch.** $n\ge1$ cuts all through the center, distinct directions. How many pieces? Where exactly does the maximum proof lose pieces?

## Check your work

**Practice.** Maximum $1+6\cdot7/2=22$. Six parallel cuts inside give 7 pieces: each adds one.

**Stretch.** First cut: 2 pieces. Each later cut meets all earlier ones at the same point, making only 2 segments and 2 new pieces. Total $2n$. The loss: many intersections share one point.

---

Previous: [Chapter 32 — Find Counterexamples and Test the Boundaries](/homepage/portfolio/tsmt/chapter-32/)

Next: [Chapter 34 — Invent a Problem Worth Solving](/homepage/portfolio/tsmt/chapter-34/)
