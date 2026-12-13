---
title: "Chapter 33 — Run an Experiment That Can Surprise You"
description: "Chapter 33 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part V](/homepage/portfolio/tsmt/part-v/)

## Start here

Chapter 32 hunted boundaries by dropping assumptions. This chapter goes one step earlier in the research process: generating the small cases from which conjectures and boundaries are discovered in the first place.

Start with paper and scissors — literally. How many pieces can $n$ straight cuts make in a sheet of paper?

Sketch the cases before theorising. With 0 cuts there is 1 piece. One cut across the sheet gives 2. Two cuts, made to cross, give 4. Three cuts give 7, and four cuts give 11, if every cut crosses all the previous ones inside the sheet. The maxima for 0 to 4 cuts are:

$$1,\ 2,\ 4,\ 7,\ 11.$$

Look at the increases between successive maxima: 1, 2, 3, 4. What explains them? That question — asked of a table you built yourself — is the experiment. The next section turns the observed increase into a reason.

## Worked example

Take a convex sheet (a rectangle will do) and straight cuts across it. Number the cuts $1, 2, 3, \dots$ in the order they are made, and watch the $k$-th cut carefully, because the order is where the explanation lives.

Cut $k$ meets each earlier cut at most once: two straight lines cross at most once. So cut $k$ meets the $k-1$ earlier cuts at most $k-1$ times inside the sheet, at distinct points. Those intersection points split cut $k$ into at most $k$ segments. And each segment lies inside exactly one existing piece, splitting that piece in two. So the gain from cut $k$ is at most $k$.

That explains the increases 1, 2, 3, 4 exactly: the $k$-th cut can add at most $k$ pieces, because it can be broken into at most $k$ segments by its crossings. The table suggested the pattern; intersections explain the bound.

Now the second half of any good experiment: can every gain be attained? Can we arrange cuts so the $k$-th cut really gains $k$ pieces, for every $k$? Draw lines with distinct directions through the centre, then nudge each line a little. Nudge one at a time, avoiding the finitely many shifts that would pass through an intersection point of two already-placed lines. A small enough nudge keeps each pair's intersection near the centre, hence inside the sheet — the directions differ, and there are only finitely many pairs to protect. With no three lines concurrent and no two parallel, every gain is attained: $1, 2, \dots, n$.

Total pieces after $n$ cuts, at maximum: $1 + (1+2+\cdots+n) = 1 + n(n+1)/2$, by Chapter 6's sum. The experiment started with sketches, produced a table, and ended with a formula *and* a construction attaining it.

Sketches suggested the claim. Intersections explain the bound and when it is attainable. Notice also what the experiment taught about its own method: the bound came from counting what a new cut can meet, a double-counting-flavoured idea that would have been hard to see without the picture. Running the experiment first made the proof's idea visible.

## Try it

Practice extends the table by one step and contrasts the maximum arrangement with the laziest one. Stretch removes the nudging freedom — all cuts through one point — and asks where the maximum proof loses pieces.

- **Practice.** Predict the maximum after six cuts. What if all six are parallel?
- **Stretch.** $n\ge1$ cuts all through the center, distinct directions. How many pieces? Where exactly does the maximum proof lose pieces?

For Practice, use the formula from the worked example, then reconsider what parallel cuts can cross. For Stretch, revisit the bound's key step — "$k$ meets earlier cuts at distinct points" — and ask what concurrency does to it.

## Check your work

**Practice.** Maximum after six cuts: $1 + 6\cdot7/2 = 22$ pieces, by the formula $1 + n(n+1)/2$.

Six parallel cuts inside the sheet can never cross each other, so each cut is a single segment splitting exactly one piece: each adds 1. Starting from 1 piece, six parallel cuts give 7 pieces. The gap between 22 and 7 is entirely explained by crossings — parallel cuts forfeit every intersection the maximum arrangement exploits.

**Stretch.** First cut: 2 pieces. Every later cut passes through the centre, where all cuts meet. Such a cut is split by that single common point into only 2 segments, and so adds only 2 pieces, however many earlier cuts exist. Total after $n$ cuts: $2n$ pieces — a diameter fan, like orange slices.

The loss is pinpointed exactly: in the maximum proof, cut $k$ met earlier cuts at $k-1$ *distinct* points, giving $k$ segments and a gain of $k$. With all cuts concurrent, those $k-1$ intersections collapse into one shared point, giving 2 segments and a gain of 2. The proof did not vaguely "fail"; it lost pieces at the distinctness step, by a countable amount. Experiments that end this precisely — a named step, a counted loss — are the ones worth writing up, which is the subject of the next two chapters.

---

Previous: [Chapter 32 — Find Counterexamples and Test the Boundaries](/homepage/portfolio/tsmt/chapter-32/)

Next: [Chapter 34 — Invent a Problem Worth Solving](/homepage/portfolio/tsmt/chapter-34/)
