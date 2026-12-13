---
title: "Chapter 18 — Generalize Without Breaking the Argument"
description: "Chapter 18 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

In Part I, Chapter 5 taught abstraction: drop details your reasoning does not need. This chapter teaches its close relative, generalizing: when an argument works for one case, ask what larger family of cases the *same* argument covers.

Start with a grid you can picture. A $3\times5$ grid — 3 rows, 5 columns — has 15 cells. Why 15? Because each of the 3 rows contributes 5 cells, and $3\cdot5 = 15$.

Now replace the specific numbers with letters. The same reasoning gives $ab$ cells for a grid with $a$ rows and $b$ columns. Nothing about 3 or 5 was special; the argument used only that rows repeat identically.

**Generalizing** means finding a family of problems that share one argument. It is one of the most satisfying moves in mathematics, because a single proof suddenly covers infinitely many cases. But it has a discipline: you must track, step by step, which conditions each step actually used. Generalize recklessly, and you prove a false statement with a true-looking argument.

## Worked example

Here is a small claim, in specific numbers first. Three positive numbers, each at most 5, have a sum of at most 15.

Why? Each number is at most 5, so adding the three inequalities — first number $\le 5$, second $\le 5$, third $\le 5$ — gives a total of at most $5+5+5 = 15$.

Now generalize, and watch the conditions carefully. For $n$ numbers, each at most $M$, the sum is at most $nM$. The argument is unchanged: write down each of the $n$ inequalities, "this number $\le M$", and add them. Left side: the sum of the numbers. Right side: $M$ added $n$ times, which is $nM$.

Next, audit the proof. Which assumptions did we actually use? We used that *every* term is at most $M$. Did we use positivity? Look at the adding step: no. Inequality addition works the same for negative numbers. So the generalized claim also holds if the numbers are negative, or if $M$ itself is negative — provided every term is still at most $M$. Dropping "positive" costs nothing, because the proof never spent it.

But here is the boundary where generalizing breaks. Knowing only that the *first* term is at most $M$ is not enough. The remaining terms could be enormous, and the sum with them. The condition "every term $\le M$" is load-bearing in every single step of the proof, so it must survive into the general statement.

That audit is the method of this chapter. To generalize: look at each step of the proof, swap specific values for variables, and keep the conditions that make each step legal. A condition you cannot point to in any step is a candidate for dropping. A condition every step leans on must stay.

## Try it

Practice generalizes a grid twice: first to any rectangle, then to a stack of rectangles. Stretch asks you to generalize a counting formula, and then to notice exactly what extra information a changed problem requires.

- **Practice.** A $4\times4$ grid has 16 cells. Generalize to a grid, then to a stack of grids.
- **Stretch.** Six players, every pair plays once: 15 games. Give a formula for $n$ players. Now each pair plays twice, but some games are canceled. What extra information fixes the new total?

For Practice, ask at each stage what the new letter stands for and whether the earlier reasoning still applies verbatim. For Stretch, the second half is the real question: a formula gives a *scheduled* total, so what does the actual total depend on?

## Check your work

**Practice.** A general $a\times b$ grid has $a$ rows of $b$ cells each, giving $ab$ cells. The argument is the one from the Start here, with letters in place of 3 and 5.

Now stack $c$ such grids. Each layer contributes $ab$ cells, and there are $c$ layers, so the stack has $abc$ cells. Notice this is the same "each unit contributes equally" reasoning applied one more time — generalizing a generalization, with no new ideas needed.

**Stretch.** With $n$ players, each player plays each of the other $n-1$ players once. Counting dot by dot as in Chapter 5 gives $n(n-1)$ player-game incidences, and each game has two ends, so the number of games is $n(n-1)/2$. Six players: $6\cdot5/2 = 15$, as stated.

Now suppose each pair is *scheduled* to play twice, but some games are canceled. Scheduled games total $n(n-1)$ — twice the previous count, since each pair now contributes two games. The actual total is that scheduled number *minus* the number of canceled games. So the extra information that fixes the new total is exactly the count of cancellations. Knowing only *who* had cancellations may not give their count: one player with three cancellations and three players with one cancellation each describe the same "who", but different totals. The generalization holds, but only once its missing condition — how many cancellations — is supplied.

---

Previous: [Chapter 17 — Work Backwards From the Goal](/homepage/portfolio/tsmt/chapter-17/)

Next: [Chapter 19 — Recognize the Same Structure in Disguise](/homepage/portfolio/tsmt/chapter-19/)
