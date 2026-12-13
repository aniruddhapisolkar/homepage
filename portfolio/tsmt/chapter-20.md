---
title: "Chapter 20 — Prove an Answer Is Best"
description: "Chapter 20 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

Which rectangle with perimeter 20 has the largest area? A $5\times5$ square gives 25, a candidate. To prove it best, show every allowed rectangle has area at most 25.

## Worked example

Sides $a,b>0$ with $a+b=10$. Then

$$4ab=(a+b)^2-(a-b)^2\le100.$$

So every area is at most 25, and $5\times5$ reaches it. Bound plus example meet. That pair is a **certificate**: a short way for others to check the optimum.

One way to get a bound is a **relaxation**: allow more choices than the rules permit, solve the easier problem. For a maximum this can only raise the best value, giving an upper bound. Then check an original choice reaches it.

## Try it

- **Practice.** Perimeter 22, positive integer sides. Find the maximum area and prove it. What changes if fractions are allowed?
- **Stretch.** Positive integer sides sum to $n\ge2$. Show moving 1 unit from the longer side to the shorter improves area whenever they differ by at least 2.

## Check your work

**Practice.** $ab\le121/4=30.25$, so integer areas are at most 30. Sides 5 and 6 reach 30. Fractions reach 30.25 at 5.5 by 5.5.

**Stretch.** If $b\ge a+2$, then $(a+1)(b-1)-ab=b-a-1>0$. Repeat until sides differ by at most 1. This is an **exchange argument**: improve any unbalanced candidate.

---

Previous: [Chapter 19 — Recognize the Same Structure in Disguise](/homepage/portfolio/tsmt/chapter-19/)

Next: [Chapter 21 — Reason With Probability](/homepage/portfolio/tsmt/chapter-21/)
