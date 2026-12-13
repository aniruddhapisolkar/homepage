---
title: "Part I — Foundations of Mathematical Thought"
description: "Overview and checkpoint for Part I."
---

[Guide contents](/homepage/portfolio/tsmt/)

Welcome to Part I. If you have just finished [How to use the guide](/homepage/portfolio/tsmt/orientation/), you already know how to read a chapter: try the opening idea yourself, work through the example slowly, then try the problems before checking them.

This part builds the basic tools you will use everywhere else in this guide. We start small, on paper, with problems you can check by hand. By the end, you should be able to do three things and explain each one in your own words: say clearly what a claim means, say what would count as proof or as a counterexample, and write a short argument that someone else can follow step by step.

The six chapters build on each other, so it helps to read them in order:

1. **Spot the structure.** Look past the story of a problem and notice what stays the same when the objects change.
2. **Make definitions precise.** Say exactly what a term means, so there is no guessing about borderline cases.
3. **Follow the logic.** See what "if … then …", "every", and "some" really claim, and what would show them false.
4. **Write a proof someone can check.** Turn "it works in these examples" into "here is why it must work in general".
5. **Abstract the rule.** Strip away names and details your reasoning does not need, and keep only the shape that matters.
6. **Rebuild a result from scratch.** When you forget a formula, rebuild it from facts you can explain, instead of memorising it.

None of these ideas is hard on its own. The point of Part I is to take them one at a time, slowly, until using them feels natural. Later parts will ask you to choose between these tools without being told which one to use.

## Chapters in this part

- [Chapter 01 — Spot the Structure](/homepage/portfolio/tsmt/chapter-01/)
- [Chapter 02 — Make Definitions Precise](/homepage/portfolio/tsmt/chapter-02/)
- [Chapter 03 — Follow the Logic](/homepage/portfolio/tsmt/chapter-03/)
- [Chapter 04 — Write a Proof Someone Can Check](/homepage/portfolio/tsmt/chapter-04/)
- [Chapter 05 — Abstract the Rule](/homepage/portfolio/tsmt/chapter-05/)
- [Chapter 06 — Rebuild a Result From Scratch](/homepage/portfolio/tsmt/chapter-06/)

## Part I checkpoint

When you reach the end of Chapter 6, you will have all the pieces. This checkpoint mixes them together, without naming which chapter each step comes from. That is deliberate: it is a small rehearsal for the rest of the guide, where nobody tells you which tool to pick.

Prove: among any three integers, two have an even sum.

Take it in stages, and write each stage down before moving on:

- First, define even and odd in your own words, using Chapter 2's test: an integer is even if it is twice an integer.
- Then, think about what those definitions allow. There are only two possibilities for each integer, so among three integers, why must two of them share a parity — meaning both are even, or both are odd?
- Next, use Chapter 5's idea and Chapter 4's method: strip the three numbers down to their parities, and show, for the matching pair, why their sum is even.
- Finally, show the claim fails for two integers. One example is enough here, but it has to obey the rules: give two integers with no pair whose sum is even, and check it.

You are ready when your proof covers every case — no gaps for "odd" cases you did not picture — and your counterexample for two integers obeys the rules and really has no such pair. If you get stuck, look back at the chapter whose tool you are missing, reread its worked example slowly, and try again. Needing to look back is normal; that is what the chapters are for.

### Further challenge

When the checkpoint feels comfortable, try this quieter problem. It uses the same tools, but a little less directly.

Which positive integers are the difference of two integer squares? Find a rule and prove both ways.

Start by listing small cases by hand, as Chapter 1 teaches: write out squares, subtract in pairs, and look for the pattern in what appears and what never does. A hint to get you started: list square remainders mod 4 — that is, the possible remainders when a square is divided by 4. For the cases that do work, try squares whose bases are 1 or 2 apart, and see what difference that gives you.

Next: [Part II — Problem-Solving Principles](/homepage/portfolio/tsmt/part-ii/)
