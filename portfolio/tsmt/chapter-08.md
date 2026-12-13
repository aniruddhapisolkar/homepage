---
title: "Chapter 08 — Track What Stays the Same or Moves One Way"
description: "Chapter 8 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Chapter 7 taught us to read a problem's shape first: what is given, what is wanted, and what is still free. Often, that reading reveals a quantity that behaving in a special way under every legal move. This chapter is about finding that quantity.

Start with a row of coins, all showing tails. A move consists of flipping exactly two coins — any two you like. Question: can you ever reach a row with exactly one head?

Try a few moves on paper before reading on. Each flip changes the number of heads. Flipping two tails adds 2 heads. Flipping two heads removes 2. Flipping one of each leaves the count unchanged. So every move changes the head count by $-2$, 0, or $+2$.

Notice what that means. Starting from 0 heads — an even count — every move adds or subtracts an even number. The count stays even, forever. One head is an odd count, so it can never be reached. No amount of clever flipping helps; the parity of the count blocks it.

## Worked example

What we just used has a name, and naming it will make it easier to spot in new problems. A value that every legal move *preserves* is an **invariant**. Here the invariant is parity: whether the head count is even or odd.

The trick, in general, is to choose a simpler value when the full state is too much to track. You do not need to follow every coin. Follow only the parity, and the impossibility falls out. Invariants are often small, coarse facts — even or odd, a remainder, a colour count — that survive moves which change almost everything else.

There is a close cousin. A **monovariant** is a quantity that only moves one way: it always goes up, or always goes down, under legal moves.

Take a pile of stones. Suppose each move removes at least one stone. Then the pile strictly shrinks at every step. It cannot shrink forever, because a pile of whole stones cannot go below 0. So the process must stop, whatever choices are made along the way.

Both ingredients matter in that argument. The quantity must move strictly one way, *and* it must be the kind of quantity that cannot move forever — a nonnegative whole number, for instance. Be careful here: a real-valued quantity can halve forever without reaching a limit in finitely many steps, so "always gets smaller" alone does not prove a process stops. The discreteness is doing quiet work.

So when a problem involves repeated moves, ask two questions early. What stays the same at every step? And what moves only one way, in a way that forces the process to end? Those two questions settle many impossibility and termination problems before any detailed tracking begins.

## Try it

For Practice, look for a value that a move of $+6$ or $-6$ cannot change. For Stretch, remember that a domino covers two neighbouring squares, and ask what every domino necessarily covers, one of each.

- **Practice.** Start at 5. Each move adds or subtracts 6. Can you reach 28? Find an invariant that rules it out.
- **Stretch.** Remove opposite corners from an $8\times8$ chessboard. Can dominoes (each covering two adjacent squares) cover the rest?

## Check your work

**Practice.** The remainder modulo 6 — the remainder when the number is divided by 6 — is always 5. Starting at 5 gives remainder 5, and adding or subtracting 6 never changes a remainder modulo 6. But 28 leaves remainder 4 when divided by 6, since $28 = 4\cdot 6 + 4$. Different remainders, so 28 can never be reached. The invariant is the remainder; the starting value supplies its fixed value.

**Stretch.** Colour the board in a chessboard pattern of black and white squares. Opposite corners of an even-sized board, like $8\times8$, have the same colour. Removing them leaves 30 squares of that colour and 32 of the other.

Each domino covers two adjacent squares, which always have opposite colours, so each domino covers exactly one square of each colour. Covering the board would therefore need equal numbers of black and white squares remaining. But 30 does not equal 32, so the dominoes cannot tile what is left. The colour counts are the invariant, and the two removed corners break the balance the invariant requires.

---

Previous: [Chapter 07 — Read the Shape of a Problem](/homepage/portfolio/tsmt/chapter-07/)

Next: [Chapter 09 — Use Symmetry Without Losing Cases](/homepage/portfolio/tsmt/chapter-09/)
