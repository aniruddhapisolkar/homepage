---
title: "Chapter 24 — Combine Strategies and Know When to Switch"
description: "Chapter 24 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

Part III's chapters each foregrounded one move, but real problems rarely announce themselves by move. This closing chapter makes the combination explicit, and teaches one new combined argument: descent.

The guiding habit is simple to state. One method often opens the door, another finishes. If a direct proof stalls, write what would finish it. Then pick a method that supplies that step.

In practice, that means pausing mid-problem and asking: "What exactly am I missing now — an invariant, a bound, an extreme case, a smaller instance?" Naming the missing ingredient, as Part III's introduction suggested, is how you know which earlier chapter to switch to.

## Worked example

Here is a problem that needs three moves in sequence. Show that $x^2 = 2y^2$ has only the integer solution $(0,0)$ — no nonzero whole numbers $x$ and $y$ satisfy it, which is another way of knowing $\sqrt{2}$ cannot help us here.

First move: parity, from Chapter 4. Suppose $x^2 = 2y^2$. Then $x^2$ is even, so by Chapter 3's contrapositive result, $x$ itself is even. Substituting back, $(2\cdot)^2 = 2y^2$ forces $y$ to be even as well. So *any* integer solution whatever — including a hypothetical nonzero one — must have both coordinates even.

Second move: the extremal principle, from Chapter 11. Suppose a nonzero solution exists. Choose one with smallest positive $|y|$. Such a choice is legal: a nonempty set of positive integers has a least member. And $y = 0$ would force $x = 0$ from the equation, so a nonzero solution must have $y \ne 0$, giving the positive value $|y|$ something to minimise.

Third move: halve. Since both $x$ and $y$ are even, halve both coordinates. The equation still holds — check: halving scales both sides by the same factor — but the new solution has smaller positive $|y|$ than the smallest one we chose. Contradiction.

So no nonzero solution exists. The chain is worth naming in full: parity gives a legal move (halving stays inside the solution set), an extremal choice makes that move decisive (there is no smallest positive $|y|$ to land on), and **descent** names the smaller-solution argument as a whole.

Descent is one of the great combined arguments. It needs a move that produces a smaller solution, and a well-founded measure — a positive whole number — that cannot shrink forever. When both are present, "assume a smallest counterexample" collapses under its own move.

## Try it

Practice asks you to name methods by their clues, as a diagnostic exercise. Stretch is a descent proof in the same family as the worked example, starting from remainders modulo 3 instead of parity.

- **Practice.** Name a method when moves seem to preserve something. Name a different one when you must show a candidate is best.
- **Stretch.** Prove $x^2+y^2=3z^2$ has no nonzero integer solution. Start with square remainders mod 3.

For Practice, think back over Part II: which chapter's opening clue was "something stays the same at every move", and which chapter's question was "how do you prove this candidate cannot be beaten?" For Stretch, list the possible remainders of a square after division by 3, and see what sums of two squares can give.

## Check your work

**Practice.** When moves seem to preserve something, name an **invariant** — the method of Chapter 8. Look for a quantity every legal move leaves unchanged, and compare its starting value with the value the goal would need.

When you must show a candidate is best, that is Chapter 20's territory: produce a bound that nothing allowed can exceed, plus an example reaching it — or an exchange argument showing any unbalanced candidate can be improved. Invariant for preservation, bound-plus-attainment for optimality. Naming the clue first is what tells you which toolbox to open.

**Stretch.** Work modulo 3 — remainders after division by 3. A square can only leave remainder 0 or 1 modulo 3: check $0^2, 1^2, 2^2$, giving remainders 0, 1, 1. Their sum $x^2 + y^2$ can therefore be 0 modulo 3 only if both squares are 0 modulo 3, since $1+1=2$ and $1+0=1$ are not 0.

So in any integer solution of $x^2 + y^2 = 3z^2$, both $x$ and $y$ are divisible by 3. Then $x^2 + y^2$ is divisible by 9, so $3z^2$ is divisible by 9, which means $z^2$ is divisible by 3, and hence $z$ itself is divisible by 3 — a square divisible by 3 must come from a number divisible by 3, by the same remainders.

Now divide all three variables by 3. The equation still holds, and we have a smaller solution. If a nonzero solution existed, choose one with smallest positive $|z|$ — legal, as before, since nonnegative integers attain a minimum among those present, and $z=0$ would force $x=y=0$. Dividing by 3 produces a solution with smaller positive $|z|$: contradiction. Hence only $(0,0,0)$ solves it. Parity's role here is played by remainders modulo 3, but the descent skeleton is identical to the worked example.

### Stretch further

This final challenge combines two Part II methods in a new place: counting the same objects two ways, applied to a recurrence.

Write a positive integer $n$ as an ordered list of 1s and 2s — for instance, $n=4$ can be written as $1+1+1+1$, $1+1+2$, $2+1+1$, or $2+2$, in that order. Count such lists two ways, and compare what each count helps you compute.

First, count by last entry. A list for $n$ ends either in a 1, preceded by any list for $n-1$, or in a 2, preceded by any list for $n-2$. So the counts for consecutive $n$ satisfy a rule: each count is the sum of the two before it. Find that rule explicitly, and see what sequence it generates starting from small cases.

Then, count by the number $k$ of 2s. Suppose a list for $n$ contains exactly $k$ twos. The ones contribute the remaining total, $n - 2k$ ones, so the list has $n-k$ entries in all. Choosing the positions of the $k$ twos among those $n-k$ entries determines the list completely. So for each $k$, the lists with $k$ twos can be counted directly, and then summed over all feasible $k$.

Compare the two counts. The last-entry count explains *how the sequence grows* step by step — useful for recurrence and induction. The by-$k$ count gives a *closed formula*: a sum you can compute in one pass, useful for jumping straight to a large $n$. Same objects, two groupings, different gifts — Chapter 12's double counting, now generating a whole sequence in two languages at once.

That completes Part III, and the part where moves stop arriving one at a time. Part IV moves out of pure problems altogether, into modelling situations where the numbers themselves must first be chosen.

---

Previous: [Chapter 23 — See the Same Fact in Two Ways](/homepage/portfolio/tsmt/chapter-23/)

Next: [Part III checkpoint](/homepage/portfolio/tsmt/part-iii/#part-iii-checkpoint)
