---
title: "Chapter 09 — Use Symmetry Without Losing Cases"
description: "Chapter 9 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

An invariant, from Chapter 8, is a quantity that moves refuse to change. Symmetry is a related gift: sometimes the *problem itself* refuses to change when we swap two labels. When that happens, we can save work by handling only one side of the swap — provided we first check that swapping really changes nothing.

Start with two numbers, $a$ and $b$, whose names were assigned arbitrarily. Can you simply assume that $a \le b$?

The answer is: yes, *if* swapping the names changes neither the problem nor the conclusion you want. If $a$ and $b$ are just two names for two numbers with no special role, then either $a \le b$ or $b \le a$, and the two cases are mirror images. Proving one should prove the other.

So the first move is always a check: what do the labels mean, and does either one carry a special job? Symmetry is powerful, but it must be earned, not assumed.

## Worked example

Let us see the saving in action. We want to show, for numbers $a$ and $b$, that

$$a+b \le 2\max(a,b),$$

where $\max(a,b)$ means the larger of the two.

Suppose we have checked that $a$ and $b$ play identical roles — nothing in the claim distinguishes them. Then we may assume $a \le b$. In this case $\max(a,b) = b$, and the claim becomes $a+b \le 2b$, which is true because $a \le b$ implies $a+b \le b+b$.

The other case, $b \le a$, follows by swapping the names. Nothing needs to be rewritten, because the claim treats $a$ and $b$ symmetrically. Handling one case and appealing to the swap for the other is what **without loss of generality** means — often shortened to WLOG. It is a promise to the reader: "the missing case is the same argument with names exchanged, and here is why that is safe."

Now the warning, which matters just as much. Suppose instead that $a+b = 10$ and $a$ is a multiple of 3. Now the labels do *not* play identical roles: $a$ carries an extra rule that $b$ does not.

Swapping can break things. The pair $(6,4)$ is allowed — the sum is 10, and 6 is a multiple of 3. Swap the names and you get $(4,6)$, where now the first number, 4, is not a multiple of 3. The swapped pair belongs to a different problem.

So symmetry vanishes when one label has a special role. Before writing "without loss of generality", name the condition under which the swap is harmless. If you cannot name one, you must handle both cases, or find the asymmetry and use it.

## Try it

For Practice, ask what object stays the same when the two coin flips trade places. For Stretch, remember that "acquaintance" is assumed symmetric — if Ana knows Bo, then Bo knows Ana — and look at one person's five relationships. The number five is doing quiet work there.

- **Practice.** Two fair coins flip. By symmetry, why do "first heads, second tails" and "first tails, second heads" have equal probability? Assume independent flips.
- **Stretch.** Among any six people, some three are all mutual acquaintances or all mutual strangers (assume acquaintance is symmetric). Pick one person and look at their five relationships.

## Check your work

**Practice.** Swapping the two flips swaps the outcomes "first heads, second tails" and "first tails, second heads", but it does not change either outcome's probability, because the coins are fair and independent. Swapping labels in situations that are truly symmetric preserves probabilities, so the two outcomes have equal probability. Each is $1/4$: one specified face on the first coin (probability $1/2$) and one specified face on the second (probability $1/2$), multiplied.

**Stretch.** Pick any one of the six people. They have five relationships, each either "acquaintance" or "stranger". By the pigeonhole idea you will meet formally in Chapter 13 — five relationships, two kinds — at least three of them must be of the same kind. Say the person knows three people, call them X, Y, and Z. If any two of those three know each other, then that pair together with our person forms three mutual acquaintances, and we are done. Otherwise, X, Y, and Z are mutual strangers, and we are also done.

If instead the person has at least three strangers, the argument mirrors itself: if two of those three are strangers to each other, they plus the person form three mutual strangers; otherwise the three are mutual acquaintances. Swapping the words "acquaintance" and "stranger" turns one argument into the other — a genuine symmetry, because the claim itself treats the two outcomes symmetrically. That is WLOG used honestly.

---

Previous: [Chapter 08 — Track What Stays the Same or Moves One Way](/homepage/portfolio/tsmt/chapter-08/)

Next: [Chapter 10 — Prove a Pattern by Induction](/homepage/portfolio/tsmt/chapter-10/)
