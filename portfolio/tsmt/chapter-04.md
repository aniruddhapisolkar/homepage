---
title: "Chapter 04 — Write a Proof Someone Can Check"
description: "Chapter 4 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part I](/homepage/portfolio/tsmt/part-i/)

## Start here

We now have precise definitions (Chapter 2) and careful logic (Chapter 3). This chapter puts them together into the central activity of mathematics: writing a proof.

Start again with examples, and notice their limit. $7 + 9$ is even. So is $11 + 13$. Examples like these *suggest* a rule — perhaps two odd numbers always add to an even number. But no list of examples, however long, covers every pair. There are infinitely many odd numbers, and you cannot check them all.

A **proof** is how we close that gap. A proof shows *why* a claim holds for every allowed case, using only the definitions and assumptions we started with. Someone else should be able to check each step, without having to trust you and without having to guess what you meant.

That last phrase is worth keeping in mind as you read: a proof is writing for a checker. If a step needs a reason, give the reason.

## Worked example

Let us prove the claim the examples suggested, slowly, one step at a time:

> Prove: two odd integers always add to an even integer.

First, translate the claim using Chapter 2's definitions. Take any odd $a$ and any odd $b$. We do not pick particular numbers like 7 and 9. We pick *arbitrary* odd numbers, standing for all of them at once. By the definition of odd, $a = 2j+1$ and $b = 2k+1$ for some integers $j$ and $k$.

That small move — using letters for "any" numbers — is what will let one short argument cover infinitely many cases.

Now add them, and simplify step by step:

$$a+b = (2j+1)+(2k+1) = 2(j+k+1).$$

Look at the right-hand side. It is 2 times the whole number $j+k+1$. By Chapter 2's definition of even — twice an integer — that means $a+b$ is even.

That is the whole proof. It works because $a$ and $b$ stand for *any* two odd integers, not just the examples we tried. We used only the definitions and ordinary arithmetic. Writing the sum in the form the definition asks for — "twice an integer" — finishes the proof.

Different goals need different first moves. Not every claim is "show a rule always holds". This table is a useful map to keep beside you:

| Goal | First move |
|---|---|
| Show a rule always holds | Start with an arbitrary allowed case; use only the assumptions. |
| Show something exists | Build one; check every requirement. |
| Show something is impossible | Assume it exists; find a contradiction. |
| Disprove a rule | Give one allowed case where it fails. |

Notice that only the first row looks like the proof above. If your goal is existence, do not start with arbitrary letters — build a specific example. If your goal is impossibility, Chapter 3's contrapositive and proof by contradiction will be your tools. Choosing the right first move is half the battle, and the Stretch problem below asks you to do exactly that.

## Try it

Try Practice first, using the same method as the worked example: write both odd numbers in the form $2j+1$ and $2k+1$, multiply, and reshape the result until it matches the definition of odd. Then, for Stretch, pause and choose your first move from the table before you write anything.

- **Practice.** Prove the product of two odd integers is odd. Why does the last step hold?
- **Stretch.** Prove $\sqrt{2}$ is irrational. Use Chapter [3](/homepage/portfolio/tsmt/chapter-03/): assume $\sqrt{2}=a/b$ in lowest terms.

For Stretch, "irrational" means not expressible as a fraction of integers. The table suggests the move for impossibility claims: assume such a fraction exists, in lowest terms, and look for a contradiction. Follow where the evenness leads, step by step.

## Check your work

**Practice.** Let the two odd integers be $2j+1$ and $2k+1$. Their product is

$$(2j+1)(2k+1) = 2(2jk+j+k)+1.$$

The last step holds because the expression is now "twice an integer, plus 1", which is exactly Chapter 2's definition of odd. Since $j$ and $k$ were arbitrary, this covers every pair of odd integers at once.

**Stretch.** Suppose, for contradiction, that $\sqrt{2} = a/b$, where $a$ and $b$ are integers in lowest terms — meaning they share no common factor greater than 1. Squaring both sides gives $a^2 = 2b^2$, so $a^2$ is even. By Chapter 3's result, if a square is even then its root is even, so $a$ is even. Write $a = 2k$. Substituting back: $(2k)^2 = 2b^2$, so $b^2 = 2k^2$, and the same argument shows $b$ is even too.

Now both $a$ and $b$ are even, so they share the factor 2. That contradicts "lowest terms". The assumption must be wrong: no such fraction exists, and $\sqrt{2}$ is irrational.

Notice how this proof used earlier chapters without announcing it: precise definitions, the contrapositive from Chapter 3, and the contradiction move from the table. Proofs often chain tools together like this. The next two chapters will show two more habits — abstracting and rebuilding — that make proofs shorter and easier to remember.

---

Previous: [Chapter 03 — Follow the Logic](/homepage/portfolio/tsmt/chapter-03/)

Next: [Chapter 05 — Abstract the Rule](/homepage/portfolio/tsmt/chapter-05/)
