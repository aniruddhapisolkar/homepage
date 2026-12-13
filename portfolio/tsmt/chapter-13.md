---
title: "Chapter 13 — Use the Pigeonhole Principle"
description: "Chapter 13 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Some conclusions are forced not by cleverness, but by counting: there simply are not enough places to put everything without a collision. This chapter makes that idea precise.

Start with the simplest version. If 13 people each pick a favourite month, then some month gets at least two picks. Why must that be so? Suppose, for contradiction, that every month got at most one pick. There are 12 months, so the total number of picks would be at most 12. But there were 13 picks. Contradiction — so some month received at least two.

That argument pattern — more objects than boxes, so some box holds at least two — is the **pigeonhole principle**. Chapter 9's Stretch problem used it quietly: five relationships, two kinds, so at least three share a kind. Now we use it on purpose.

## Worked example

Pigeonhole arguments are rarely about actual pigeons or months. The real work is choosing boxes so that a collision *means* something. Let us see that choice made carefully.

Pick six distinct integers from 1 to 10. Claim: two of them must be consecutive — one more than the other.

Six picks feel like a lot of room to avoid consecutive numbers. To see why it is not enough, sort the range 1 to 10 into five boxes, each designed so that two numbers in the same box are consecutive:

$$(1,2),\quad(3,4),\quad(5,6),\quad(7,8),\quad(9,10).$$

Now the argument is one line. Six picks placed into five boxes means, by pigeonhole, that some box contains two of the picks. And any two numbers in one of these boxes are consecutive, by construction.

Pause on where the insight lived. Applying pigeonhole was trivial once the boxes existed. Choosing boxes where a collision proves the claim was the real work. In pigeonhole problems, "find the boxes" is the problem; the counting is the easy final step.

A useful way to hunt for boxes is to start from the desired conclusion and ask: what would a collision need to look like? If the conclusion is "two numbers differ by a multiple of 7", boxes should group numbers that differ by multiples of 7 — same remainder modulo 7, for instance. The conclusion designs the boxes.

## Try it

For each problem, resist the urge to argue directly. First, decide what the boxes will be, and check that a collision inside one box really gives the conclusion you want.

- **Practice.** Among eight integers, prove two differ by a multiple of 7.
- **Stretch.** Pick any $n+1$ distinct integers from 1 to $2n$ ($n\ge1$). Prove one divides another. Hint: divide by 2 while even.

For Practice, there are very few natural ways to sort integers into boxes, and Chapter 2's "mod 5" example is a close cousin of the sorting you need. For Stretch, follow the hint: repeatedly divide an even pick by 2 until it becomes odd, and ask how many odd results are available.

## Check your work

**Practice.** Sort the eight integers into boxes by their remainder after division by 7. There are only seven possible remainders: 0, 1, 2, 3, 4, 5, 6. So we have seven boxes and eight integers. By pigeonhole, two integers land in the same box — they share a remainder modulo 7. Two numbers with the same remainder differ by a multiple of 7, since their difference leaves remainder 0. That is exactly the claim.

**Stretch.** Take any pick from 1 to $2n$, and divide it by 2 as many times as its evenness allows. What remains is an odd number: every pick can be written as $2^k m$ with $m$ odd, for some $k \ge 0$.

Now count available odd results. The odd numbers from 1 to $2n$ are $1, 3, 5, \dots, 2n-1$ — exactly $n$ of them. Our picks number $n+1$, and each pick determines one of those $n$ odd values. By pigeonhole, two distinct picks must share the same odd part $m$. Say the picks are $2^{k_1}m$ and $2^{k_2}m$, with $k_1 \le k_2$. Then the smaller pick divides the larger: the larger is the smaller times $2^{k_2-k_1}$. That proves the claim.

Notice the pattern across this chapter. In each problem, the moment the boxes were chosen well, the proof became a short counting step. When a problem asks you to prove that *some* pair must share a property, ask early: what are the boxes, and what does a collision buy me?

---

Previous: [Chapter 12 — Count the Same Objects Two Ways](/homepage/portfolio/tsmt/chapter-12/)

Next: [Chapter 14 — Split Problems and Choose a Standard Form](/homepage/portfolio/tsmt/chapter-14/)
