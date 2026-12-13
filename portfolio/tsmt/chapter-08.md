---
title: "Chapter 08 — Track What Stays the Same or Moves One Way"
description: "Chapter 8 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Coins start all tails. A move flips exactly two. Can you get exactly one head? Each move changes the head count by $-2$, 0, or 2. It stays even, so one head is impossible.

## Worked example

A value that every legal move preserves is an **invariant**. Here it is parity: whether the count is even or odd. Use a simpler value when the full state is too much to track.

A **monovariant** only moves one way. Take a pile of stones. If each move removes at least one stone, the pile strictly shrinks. It cannot shrink forever below 0, so the process must stop. Both facts matter: a real-valued quantity can halve forever.

## Try it

- **Practice.** Start at 5. Each move adds or subtracts 6. Can you reach 28? Find an invariant that rules it out.
- **Stretch.** Remove opposite corners from an $8\times8$ chessboard. Can dominoes (each covering two adjacent squares) cover the rest?

## Check your work

**Practice.** Remainder mod 6 is always 5. But 28 leaves remainder 4.

**Stretch.** The removed corners share a color. Each domino covers one square of each color, so a tiling needs equal counts. But 30 remain of one color, 32 of the other.

---

Previous: [Chapter 07 — Read the Shape of a Problem](/homepage/portfolio/tsmt/chapter-07/)

Next: [Chapter 09 — Use Symmetry Without Losing Cases](/homepage/portfolio/tsmt/chapter-09/)
