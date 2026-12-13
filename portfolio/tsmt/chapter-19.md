---
title: "Chapter 19 — Recognize the Same Structure in Disguise"
description: "Chapter 19 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

Two road maps can look different yet connect towns the same way. Rename the towns while keeping exactly which pairs have roads, and every connectivity claim carries over.

## Worked example

Graph 1 has edges $AB,BC,CD,DA$. Graph 2 has edges $24,41,13,32$. Match $A\leftrightarrow2$, $B\leftrightarrow4$, $C\leftrightarrow1$, $D\leftrightarrow3$. All four edges match, both ways. This is a graph **isomorphism**: a one-to-one matching that preserves adjacency (and non-adjacency).

A **duality** swaps roles instead. A seating chart is a table: people as rows, seats as columns. Turn it sideways: rows become seats, columns become people. "Each person has exactly one seat" (one mark per original row) becomes "each column has one mark". The turned chart asks new questions about its rows (seats): a seat shared by two people is a row with two marks. A duality helps once you have checked the dictionary of what swaps and what stays true.

## Try it

- **Practice.** Can a 4-vertex chain match a 4-vertex star (center joined to three leaves)? Use neighbor counts.
- **Stretch.** Can a 6-vertex ring match two separate triangles? Every vertex has two neighbors. Find a property they do not share, and why any isomorphism would preserve it.

## Check your work

**Practice.** The star has a vertex with three neighbors. The chain has none.

**Stretch.** In the ring, every pair has a path between them. In two triangles, vertices in different triangles have none. Renaming that keeps all edges keeps paths, so it keeps this property.

---

Previous: [Chapter 18 — Generalize Without Breaking the Argument](/homepage/portfolio/tsmt/chapter-18/)

Next: [Chapter 20 — Prove an Answer Is Best](/homepage/portfolio/tsmt/chapter-20/)
