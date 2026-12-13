---
title: "Chapter 17 — Work Backwards From the Goal"
description: "Chapter 17 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Prove $x^2-6x+9\ge0$. A square is always $\ge0$. Can you match the expression with a square? $(x-3)^2$ expands to it exactly.

## Worked example

Prove $a^2+b^2\ge2ab$. Read backwards. What would guarantee it? If $a^2+b^2-2ab$ were a square, it would be $\ge0$. The missing square is $(a-b)^2$. Now write it forwards:

$$(a-b)^2\ge0\quad\Longrightarrow\quad a^2+b^2-2ab\ge0\quad\Longrightarrow\quad a^2+b^2\ge2ab.$$

An **auxiliary object** is something you add to make the proof work, like this square or a line in a diagram. Working backwards, check each step is strong enough to reach the goal.

## Try it

- **Practice.** Prove $x^2+4x+5\ge1$ for all real $x$.
- **Stretch.** Prove $ab\le25$ when $a+b=10$, and say exactly when equality holds. Hint: a square in the difference.

## Check your work

**Practice.** $x^2+4x+5=(x+2)^2+1\ge1$.

**Stretch.** $(a+b)^2-4ab=(a-b)^2\ge0$, so $4ab\le100$. Equality needs $a=b$; with sum 10, $a=b=5$.

---

Previous: [Chapter 16 — Build an Object or an Algorithm](/homepage/portfolio/tsmt/chapter-16/)

Next: [Part II checkpoint](/homepage/portfolio/tsmt/part-ii/#part-ii-checkpoint)
