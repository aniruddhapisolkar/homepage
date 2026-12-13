---
title: "Chapter 35 — Decide What to Work On Next"
description: "Chapter 35 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part V](/homepage/portfolio/tsmt/part-v/)

## Start here

Stuck for 30 minutes? "I am stuck" helps little. "I can build a case reaching 12, but have no upper bound" tells you what to do next.

## Worked example

How many squares can a knight visit on a $3\times3$ board without revisiting? You find a path of six. Before searching at random for longer, list the moves. The center is isolated. Each noncentral square has exactly two legal moves. Following them gives the cycle

$$(1,1),(2,3),(3,1),(1,2),(3,3),(2,1),(1,3),(3,2),(1,1).$$

That is a path through eight distinct squares, and eight is an upper bound since the center is unreachable from elsewhere. A failed search became a structural question: which positions connect?

Keep a short log: the precise claim, what you checked, the first gap, and one action that could close it. If you find a mistake, say which conclusions depended on it and revisit those.

## Try it

- **Practice.** Write the knight problem's upper bound in one sentence, and its construction in another.
- **Stretch.** What changes on a $3\times4$ board? Before searching, find a property every knight move preserves or changes. State what it proves and what stays open.

## Check your work

**Practice.** No moves reach the center, so a longer path uses only the eight outer squares. The cycle above (stopped before returning) visits all eight.

**Stretch.** Every move flips square color (coordinate sum changes by an odd number). So color counts on any path differ by at most 1. This board has six of each color, so coloring alone allows a full path. You still need a construction or a stronger block.

---

Previous: [Chapter 34 — Invent a Problem Worth Solving](/homepage/portfolio/tsmt/chapter-34/)

Next: [Part V checkpoint](/homepage/portfolio/tsmt/part-v/#part-v-checkpoint)
