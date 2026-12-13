---
title: "Chapter 06 — Rebuild a Result From Scratch"
description: "Chapter 6 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part I](/homepage/portfolio/tsmt/part-i/)

## Start here

The previous chapters gave you tools for defining, arguing, and abstracting. This last chapter of Part I adds one more habit, and it closes the part by tying the others together.

Suppose you have forgotten how to add up the numbers from 1 to 100 quickly. It feels like a memory failure. But mathematically, you do not need to remember a formula. You can *rebuild* one.

That is the idea of this chapter: when a result escapes you, start from a small fact you can explain and defend, and derive the result again, step by step. First find a fact about how the numbers sit together that you can explain. Then let that fact do the work.

Rebuilding is slower than recalling, the first time. But a rebuilt result is yours in a way a memorised formula is not. You know why each step is allowed, and you can repair the argument when a case changes.

## Worked example

Let us rebuild the sum $S = 1 + 2 + \cdots + 100$ from scratch, and take the steps slowly.

The key fact is about pairing. The smallest number, 1, and the largest, 100, add to 101. The next pair inwards, 2 and 99, also add to 101. In fact every such pair adds to 101. That is a fact you can check and explain: as one number goes up by 1, its partner goes down by 1.

Pairing within a single list has one awkward case: when there are an odd number of terms, a middle term is left unpaired. To avoid that annoyance, use a small trick. Write the sum twice — once forwards, once backwards — and line the two copies up in columns:

$$
\begin{aligned}
S&=1+2+\cdots+99+100,\\
S&=100+99+\cdots+2+1.
\end{aligned}
$$

Now add column by column. Every column adds to 101: the first column is $1+100$, the next is $2+99$, and so on. How many columns are there? Exactly 100 — one for each term in the list.

So two copies of the sum equal $100 \cdot 101$. Divide by 2 to undo the doubling: $S = 5050$.

Now step back and name what we actually used, because that is what makes this a method rather than a trick. We used the pairing fact (pairs from opposite ends have the same total), we used counting (100 columns), and we used division by 2 (to undo writing the sum twice). Nothing else. That is reasoning from first principles: start from facts you can defend, derive the result, and name what you used.

And because the argument never depended on 100 in particular, it rebuilds the general formula at the same time. For 1 to any positive integer $n$: there are $n$ columns, each summing to $n+1$, so $2S = n(n+1)$ and $S = n(n+1)/2$. The specific case and the general formula are one rebuild, seen at two sizes.

## Try it

Use the doubling trick from the worked example, even though these lists are short. Writing both copies out is what makes the column totals impossible to miss.

- **Practice.** Sum $4,7,10,13,16$ by pairing a forward list with a reverse list.
- **Stretch.** Show the average of any evenly spaced list equals the average of its first and last terms. Why does even spacing matter?

For Practice, check first what each column totals before you count columns or divide. For Stretch, follow the hints in the check below only after trying to explain, in your own words, what happens to a pair when you step in from both ends.

## Check your work

**Practice.** Write the list forwards and backwards in columns:

$$4+16,\quad 7+13,\quad 10+10,\quad 13+7,\quad 16+4.$$

Each column totals 20, and there are 5 columns, so two copies of the sum total $5 \cdot 20 = 100$. One copy is therefore 50.

**Stretch.** Take an evenly spaced list — each step adds the same amount. Now step in from both ends toward the middle. The left-hand number of a pair gains the spacing, while the right-hand number loses the same amount. The gains and losses cancel, so every pair sums to the same total: the first term plus the last term.

That one fact does all the work. Double the sum by writing the list backwards underneath it, giving one column total (first + last) per term. Then divide by twice the count to undo the doubling, and the result is (first + last) / 2 — exactly the average of the first and last terms.

Why does even spacing matter? Because the cancellation depended on it. In the uneven list $1, 2, 9$, stepping in from both ends gives pairs that do not share a total, and the average of the whole list is not the average of 1 and 9. The method breaks precisely where its assumption breaks — and now you can say where that is, because you rebuilt it rather than memorised it.

That completes Part I. You can now define terms precisely, follow logic without swapping directions, write proofs a checker can follow, abstract away what does not matter, and rebuild results from facts you can defend. The checkpoint on the Part I page puts those tools together. Part II will start asking a new question: not *how* to argue, but *which* strategy to choose when several might work.

---

Previous: [Chapter 05 — Abstract the Rule](/homepage/portfolio/tsmt/chapter-05/)

Next: [Part I checkpoint](/homepage/portfolio/tsmt/part-i/#part-i-checkpoint)
