---
title: "Chapter 20 — Prove an Answer Is Best"
description: "Chapter 20 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

Up to now, most problems asked for *an* answer: a value, a construction, a proof that something exists. This chapter asks a stricter question: among all allowed answers, which one is *best* — largest, smallest, fastest — and how do you prove nothing beats it?

Start with a rectangle of perimeter 20. Which such rectangle has the largest area?

Guess first, as always. A $5\times5$ square has perimeter 20 and area 25, and it feels like a strong candidate. But a candidate is not a proof. A long thin rectangle stretches the perimeter without the area; a slightly squarer one might do better than 25 for all we know. To prove the square is best, we must show that *every* allowed rectangle has area at most 25.

That two-part shape — an example reaching a value, plus an argument that nothing exceeds it — will run through this whole chapter.

## Worked example

Let the sides be $a$ and $b$, both positive, with perimeter 20. Then $a+b = 10$; the half-perimeter is what matters.

Now find a bound. The useful identity comes from Chapter 17's backwards trick, using the square of the difference:

$$4ab=(a+b)^2-(a-b)^2\le100.$$

Take this slowly. The two squares on the right differ by $4ab$, as you can check by expanding $(a+b)^2$ and $(a-b)^2$. Since $(a-b)^2 \ge 0$, subtracting it can only make the left expression smaller, so $4ab \le (a+b)^2 = 10^2 = 100$. Dividing by 4, every allowed rectangle has area $ab \le 25$.

And the bound is reached: the $5\times5$ square has $a+b=10$ and area exactly 25. Bound plus example meet. That pair is a **certificate**: a short, checkable way for others to confirm the optimum. One line says nothing beats 25; one example says 25 is achieved. Together they are complete — no search through rectangles is needed.

One reliable way to *find* a bound is a **relaxation**: allow more choices than the original rules permit, solve the easier problem, and use its answer as a bound for the real one. For a maximum, relaxing can only raise the best value, so the relaxed optimum is an upper bound for the original maximum. Then the crucial final check: does some *original*, unrelaxed choice reach that bound? If yes, it is optimal for the original problem too. If no, the relaxation was too loose, and you have learned a bound but not the answer.

## Try it

Practice is the worked example with perimeter 22 and whole-number sides, where the bound and the best allowed example will *not* quite meet — watch what changes. Stretch introduces the exchange argument, a second way to prove optimality that Part III's checkpoint will ask you to use.

- **Practice.** Perimeter 22, positive integer sides. Find the maximum area and prove it. What changes if fractions are allowed?
- **Stretch.** Positive integer sides sum to $n\ge2$. Show moving 1 unit from the longer side to the shorter improves area whenever they differ by at least 2.

For Practice, apply the same bound with $a+b=11$, then ask whether integer sides can reach it. For Stretch, write the two sides as $a$ (shorter) and $b$ (longer), move one unit, and compare areas before and after.

## Check your work

**Practice.** With $a+b = 11$, the bound from the worked example gives $4ab \le 11^2 = 121$, so $ab \le 121/4 = 30.25$. Areas of integer-sided rectangles are whole numbers, so every such area is at most 30. The bound alone does not quite close the gap between 30.25 and 30 — here the integrality of the area does the closing.

Sides 5 and 6 reach 30, and $5+6=11$, so 30 is attainable with integer sides. Maximum area, with positive integer sides, is therefore 30, certified by the bound-plus-example meeting at the integer level.

If fractions are allowed, everything shifts slightly: sides 5.5 by 5.5 reach exactly 30.25, the bound itself. Allowing non-integer sides is a relaxation, and in this case the relaxed optimum happens to be attainable in the relaxed problem by definition — but it is *not* a rectangle with integer sides, so it does not settle the integer question. This is the relaxation caution from the worked example, in concrete numbers.

**Stretch.** Let the shorter side be $a$ and the longer side be $b$, with $b \ge a+2$ — they differ by at least 2. Move 1 unit from the longer side to the shorter: the new sides are $a+1$ and $b-1$, with the same sum $n$.

Compare areas. The new area minus the old area is

$$(a+1)(b-1)-ab = b-a-1 > 0,$$

because $b-a \ge 2$. So the more balanced rectangle has strictly larger area. Repeating this move pushes the sides closer together every time, so any optimal pair must have sides differing by at most 1.

This is an **exchange argument**: improve any unbalanced candidate by a small trade, and conclude that an optimum, if push comes to shove, must already be balanced. It proves optimality without computing a bound at all — a genuinely different style of certificate, and the Part III checkpoint will ask you to compare the two styles directly.

---

Previous: [Chapter 19 — Recognize the Same Structure in Disguise](/homepage/portfolio/tsmt/chapter-19/)

Next: [Chapter 21 — Reason With Probability](/homepage/portfolio/tsmt/chapter-21/)
