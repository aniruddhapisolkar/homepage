---
title: "Chapter 05 — Abstract the Rule"
description: "Chapter 5 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part I](/homepage/portfolio/tsmt/part-i/)

## Start here

Chapter 4 showed how a proof can cover infinitely many cases at once, by using letters for "any" numbers. This chapter takes a related step: before we prove anything, we can simplify the *problem* itself by keeping only the features our reasoning needs.

Start with something very concrete. You can pair up six gloves, six names, or six dots on a page. In each case, what mattered for the pairing was only the count — six things, matched one to one. Whether the things were gloves or names made no difference to the pairing.

That deliberate dropping of unneeded detail is called **abstraction**: keep the features your reasoning needs, drop the rest. It is Chapter 1's "spot the structure" made into a working method. Instead of noticing afterwards that two stories matched, we choose on purpose what to keep.

Abstraction is powerful, but it asks for honesty. If you drop a feature your argument secretly needs, the simplified problem is no longer the same problem. The worked example shows both the power and the limit: we will abstract carefully, then check what we dropped.

## Worked example

Here is a counting question that sounds specific: how many matches are there if everyone in a group plays everyone else once?

First, give the players faces no names and no personalities. Draw one dot per player. Whenever two players play a match, draw one line joining their dots. People and matches have become dots and lines — that is our abstraction, chosen before we count anything.

Now count with a small group, so you can see every step. Suppose there are 5 players, so 5 dots.

Each dot touches lines joining it to the other 4 players. So if we count, dot by dot, how many lines touch each dot, we get $5 \cdot 4 = 20$ touches.

But a touch is not a match. Each line has two ends, so each match was counted twice — once from each end. To get the number of lines, divide by 2: $20 / 2 = 10$ lines. That is the number of matches.

Pause on why this works. The division by 2 is not a trick; it repairs a double count that our explicit abstraction makes visible. Because we drew the lines, we can see exactly what was counted twice.

The same count now travels freely. It works for 5 people exchanging gifts in pairs, or for 5 towns joined pairwise by roads — because in each story, the only features we used were "things" and "pairs of things". Names, distances, and gift wrapping were never used, so dropping them costs nothing.

But watch what changes if the story changes in one important feature. Suppose each person gives a *separate* gift to each other person. Now direction matters: Ana giving to Bo is different from Bo giving to Ana. Our dots-and-lines picture, with one undirected line per pair, would undercount. The true total is 20, not 10. The abstraction must be adjusted — directed connections instead of plain lines — because the question itself changed.

Dots and lines connected this way form a **graph**: points, called vertices, and connections between them, called edges. A graph keeps who connects to whom, and drops names, distances, and how the lines happen to be drawn. When you meet graphs again in Part II and Part III, remember they began here, as a deliberate act of keeping only what matters.

## Try it

Use the same dots-and-lines method as the worked example. Draw the dots, count touches dot by dot, then divide by 2, and say out loud why each step is allowed.

- **Practice.** Count handshakes among 8 people, each pair once, with dots and lines.
- **Stretch.** What changes if only some pairs shake hands? Give a rule to get the total from each person's handshake count.

For Stretch, the graph is no longer complete — some pairs have no line. Counting touches dot by dot still works; you just have to add up touches of different sizes, instead of multiplying one number by another.

## Check your work

**Practice.** With 8 people, each person shakes hands with the other 7, giving $8 \cdot 7 = 56$ touches. Each handshake has two ends, so it was counted twice. Dividing by 2: $56 / 2 = 28$ handshakes. The formula $n(n-1)/2$ for $n$ people is this same argument with $n$ in place of 8.

**Stretch.** Let each person's handshake count be the number of lines touching their dot. Add everyone's counts together. Every handshake contributes exactly 2 to that sum — one for each of its two people — so the total number of handshakes is the sum of all the counts, divided by 2. This works even when some pairs never shake hands, because we never assumed every pair was present. We only used that each handshake has two ends.

Notice what carried over from the worked example: not the number 10, but the method — draw the abstract picture, count touches, repair the double count. That method is the real result of this chapter. The next chapter uses the same spirit in a different way: rebuilding a formula from scratch when you have forgotten it.

---

Previous: [Chapter 04 — Write a Proof Someone Can Check](/homepage/portfolio/tsmt/chapter-04/)

Next: [Chapter 06 — Rebuild a Result From Scratch](/homepage/portfolio/tsmt/chapter-06/)
