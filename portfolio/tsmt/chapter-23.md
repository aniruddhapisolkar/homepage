---
title: "Chapter 23 — See the Same Fact in Two Ways"
description: "Chapter 23 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

Chapter 12 counted the same objects two ways and equated the counts. This chapter is about a neighbouring habit: see the same *fact* in two ways — once as a picture, once as algebra — and compare what each way reveals.

A picture can reveal a fact. Algebra can generalize it. Comparing the two shows which step does the work.

That comparison is more than decoration. A picture often makes a proof feel inevitable, but hides the exact step that needs checking. Algebra makes every step checkable, but can bury the idea. Holding both at once tells you what the proof really rests on.

## Worked example

Take an $n\times n$ square of cells — $n$ rows, $n$ columns, $n^2$ cells in all. Grow it to the next square, $(n+1)\times(n+1)$, by adding one row and one column.

Count the added cells in the picture. The new square gains a row of $n$ cells along the bottom, a column of $n$ cells along the side, and one corner cell where the new row and column meet. Extra cells: $2n+1$.

Now confirm by algebra. The bigger square has $(n+1)^2$ cells, and expanding,

$$(n+1)^2-n^2=2n+1.$$

The two counts agree. But notice what each contributed. The picture shows *where* the $2n+1$ comes from: two strips and a corner, geometrically obvious. Algebra confirms the count and, more usefully, raises a question the picture alone did not ask directly: if the side grows by $k$ instead of 1, how many cells are added? The picture can answer that too, but algebra suggests it immediately, by replacing 1 with $k$.

That interplay is the chapter's point. The picture explains; the algebra extends. Neither is redundant, because each tells you something the other tends to hide.

## Try it

Practice is the question the worked example raised, answered both ways. Stretch returns to Chapter 6's sum and asks you to see its proof in two forms at once — pairing as arithmetic, and pairing as a picture of dots.

- **Practice.** Answer that question both ways. $n,k$ positive integers.
- **Stretch.** With pairing and a dot picture, explain why $1+2+\cdots+n=n(n+1)/2$. Where does the factor 2 appear in each version?

For Practice, draw the strips and corner for a growth of $k$ in each direction, then expand $(n+k)^2 - n^2$. For Stretch, revisit Chapter 6's forward-and-backward lists, and picture rows of dots of lengths $1, 2, \dots, n$.

## Check your work

**Practice.** Picture first. Growing an $n\times n$ square to $(n+k)\times(n+k)$ adds two strips of size $n \times k$ — one along each of two sides — plus a $k \times k$ corner block where the strips meet. Added cells: $2nk + k^2$.

Algebra agrees: $(n+k)^2 - n^2 = 2nk + k^2 - n^2 + n^2 = 2nk + k^2$, by expanding the square. The picture's "two strips and a corner" is literally the algebra's three terms. When $k=1$, this collapses to the worked example's $2n+1$, a good consistency check.

**Stretch.** Arithmetic version, from Chapter 6: pair a forward list $1, 2, \dots, n$ with a reverse list $n, n-1, \dots, 1$. There are $n$ columns, each summing to $n+1$, so two copies of the sum total $n(n+1)$, and one copy is $n(n+1)/2$. Here the factor 2 is the *doubling*: we wrote the sum twice so that every column would have the same total.

Picture version: draw left-aligned rows of dots with lengths $1, 2, \dots, n$. Take a second copy of this triangular picture, rotate it by $180^\circ$, and fit it against the first. The two triangles interlock to fill an $n \times (n+1)$ rectangle exactly, with no gaps and no overlaps. So two copies of the sum count the rectangle's cells, $n(n+1)$, and one copy is again $n(n+1)/2$. Here the factor 2 is the *second triangle* needed to complete the rectangle.

Both versions count two copies of the same sum. The arithmetic makes the column totals checkable; the picture makes the "why two copies" obvious. Comparing them shows which step does the work in each: equal column sums in one, exact interlocking in the other. That comparison is the skill this chapter is training, and it is also Chapter 12's double counting wearing geometric clothes.

---

Previous: [Chapter 22 — Estimate Growth With Bounds](/homepage/portfolio/tsmt/chapter-22/)

Next: [Chapter 24 — Combine Strategies and Know When to Switch](/homepage/portfolio/tsmt/chapter-24/)
