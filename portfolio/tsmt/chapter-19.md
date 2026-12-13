---
title: "Chapter 19 — Recognize the Same Structure in Disguise"
description: "Chapter 19 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

Chapter 1 opened the guide with structure: boxes on shelves matched marks in rows, because the arrangement underneath was the same. This chapter returns to that idea, now with precise language and a harder test: structures that look different but are secretly identical, and structures that look identical but are not.

Start with two road maps. They may draw towns in different places and roads as straight or curvy lines, yet connect the towns in exactly the same way. Rename the towns — swap the labels around — while keeping exactly which pairs have roads, and every claim about connectivity carries over unchanged. Distances on the page may differ; the connection pattern does not.

So the question to ask of two diagrams is not "do they look alike?" but "is there a renaming that matches everything that matters?"

## Worked example

Let us make that precise with two small graphs. Recall from Chapter 5 that a graph has vertices (points) and edges (connections between pairs of vertices).

Graph 1 has vertices $A, B, C, D$ and edges $AB, BC, CD, DA$ — a loop of four towns in a cycle. Graph 2 has vertices $1, 2, 3, 4$ and edges $24, 41, 13, 32$. They look nothing alike on the page.

Now try to rename Graph 1's towns so that every edge matches. Match $A \leftrightarrow 2$, $B \leftrightarrow 4$, $C \leftrightarrow 1$, $D \leftrightarrow 3$. Check each edge of Graph 1 under this renaming: $AB$ becomes $24$, which is an edge of Graph 2. $BC$ becomes $41$, also an edge. $CD$ becomes $13$, and $DA$ becomes $32$. All four edges match — and the matching works both ways, so nothing extra appears in Graph 2 either.

This is a graph **isomorphism**: a one-to-one matching of vertices that preserves adjacency, meaning matched vertices are joined by an edge exactly when the originals were — and it preserves non-adjacency too. Isomorphic graphs are the same structure in disguise. Any claim phrased purely in terms of edges and vertices, such as "every vertex has two neighbours", needs proving only once, for one of them.

There is a second, looser relative worth meeting. A **duality** swaps roles instead of renaming within them. Picture a seating chart as a table: people as rows, seats as columns, with a mark where a person sits in a seat. Now turn the whole chart sideways. Rows become seats and columns become people. The statement "each person has exactly one seat" — one mark per original row — becomes "each column has one mark" in the turned chart. But the turned chart also asks new questions about its rows, which are seats: a seat shared by two people shows up as a row with two marks.

So a duality helps only once you have checked the dictionary: what swaps, and what stays true under the swap. Unlike isomorphism, which preserves everything about the structure, duality transforms the questions. Both are powerful, and confusing them is a common error — duality does not promise that every claim survives translation, only that *some* questions become natural in the new language.

## Try it

For both problems, the hint in each statement points at a property to compare first. Neighbor counts are the cheapest test: an isomorphism must send each vertex to a vertex with the same number of neighbours, because it preserves edges exactly.

- **Practice.** Can a 4-vertex chain match a 4-vertex star (center joined to three leaves)? Use neighbor counts.
- **Stretch.** Can a 6-vertex ring match two separate triangles? Every vertex has two neighbors. Find a property they do not share, and why any isomorphism would preserve it.

For Practice, list the neighbour count of every vertex in each graph before attempting any matching. For Stretch, neighbour counts will *not* separate the two graphs — every vertex has two neighbours in both — so you will need a property about the graph as a whole.

## Check your work

**Practice.** No, the chain cannot match the star. In the star, the centre vertex has three neighbours. In a 4-vertex chain, the largest neighbour count is 2, at the two middle vertices. An isomorphism would have to send the centre to a vertex with three neighbours, and no such vertex exists in the chain. So no matching preserves all edges, both ways. One mismatched neighbour count settles it.

**Stretch.** No, the ring cannot match two separate triangles, even though every vertex in both graphs has exactly two neighbours.

Consider the property: *every* pair of vertices is joined by a path — a route along edges, possibly through other vertices. In the 6-vertex ring, you can walk from any vertex to any other, going around the ring. In two separate triangles, a vertex in one triangle has no path to a vertex in the other triangle, because there are no edges between the triangles at all.

Why would any isomorphism preserve this property? Because an isomorphism renames vertices while keeping all edges, and therefore keeps all paths: a walk in one graph becomes a walk, step for step, in the other. If a path existed between every pair in the ring, its image would be a path between every pair in the triangles — but there is none between triangles. Contradiction. The graphs are not isomorphic, and the path property is the witness.

Notice the lesson connecting Practice and Stretch. First check cheap local properties, like neighbour counts. If they match, look at global ones, like paths. Isomorphism claims must survive every such check.

---

Previous: [Chapter 18 — Generalize Without Breaking the Argument](/homepage/portfolio/tsmt/chapter-18/)

Next: [Chapter 20 — Prove an Answer Is Best](/homepage/portfolio/tsmt/chapter-20/)
