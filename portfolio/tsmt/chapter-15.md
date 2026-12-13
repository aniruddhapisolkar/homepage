---
title: "Chapter 15 — Change the Representation"
description: "Chapter 15 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Chapter 14 chose a standard form so equal objects could be recognised. This chapter takes the next step: sometimes the *same* problem becomes easier when it is described differently — drawn instead of written, or written in algebra instead of words.

"Who can reach whom by road?" is easier to think about on a sketch, where routes are lines you can trace. Area, on the other hand, may be easier in algebra, where a formula can be manipulated without redrawing. Neither description is the "true" one. Each is a lens.

A **representation** is the description you choose: the objects, the links between them, and the notation. Changing representation means keeping the problem fixed and changing the lens. The skill is choosing a lens in which the obstacle becomes visible — and then remembering to translate the answer back.

## Worked example

Here is a small algebra problem that shows the move. Find two numbers $x$ and $y$ such that

$$x+y=10 \qquad\text{and}\qquad xy=21.$$

Read the conditions as a shape before solving. The sum being 10 says the two numbers sit symmetrically around their average, 5: one is some distance above 5, the other the same distance below. That symmetry is a hint for a better description.

So change the representation. Instead of $x$ and $y$ directly, write them as the average plus or minus an offset $t$:

$$x = 5+t, \qquad y = 5-t.$$

Watch what this buys. The sum rule is now built in automatically: $(5+t) + (5-t) = 10$, for every $t$. One of the two conditions has been absorbed into the notation, and only the product condition remains to solve.

Their product is $(5+t)(5-t) = 25 - t^2$. Set it equal to 21, as required: $25 - t^2 = 21$, so $t^2 = 4$ and $t = \pm 2$.

Translate back. With $t = 2$: $x = 7$, $y = 3$. With $t = -2$: $x = 3$, $y = 7$. Both pairs satisfy the original rules — sum 10, product 21 — and the new form covers *every* solution, because any $x$ can be written as $5+t$ with $t = x-5$, forcing $y = 5-t$. No solutions were lost in translation.

Two cautions belong with this method. First, always recheck the original rules after translating back. Some steps, like squaring both sides of an equation, can add false candidates that satisfied the new form but not the old problem. Second, check that the new form really covers every solution of the old one; a representation that quietly drops cases will give you a confident, wrong answer.

## Try it

Practice repeats the worked example's move with new numbers. Stretch introduces the caution: squaring can manufacture candidates, so state your restrictions first and check at the end.

- **Practice.** Two numbers sum to 12, product 32. Use the same form.
- **Stretch.** Solve $\sqrt{x+5}=x-1$. State the restriction before squaring; check candidates in the original equation.

For Practice, the average of the two numbers is your starting point. For Stretch, ask yourself what the square-root symbol already requires, and what the right-hand side must therefore be, before any squaring happens.

## Check your work

**Practice.** The sum is 12, so the average is 6. Write the numbers as $6+t$ and $6-t$, which builds in the sum rule. Their product is $36 - t^2$. Setting it to 32 gives $t^2 = 4$, so $t = \pm 2$. The numbers are 8 and 4 — check: $8+4=12$ and $8 \cdot 4 = 32$. As before, the two signs give the same pair in swapped order.

**Stretch.** First, restrictions. The square root requires $x+5 \ge 0$, and since a square root is never negative, the right-hand side must also satisfy $x-1 \ge 0$, that is, $x \ge 1$. Note that restriction down *before* squaring.

Now square both sides: $x+5 = (x-1)^2 = x^2 - 2x + 1$. Rearranging gives $x^2 - 3x - 4 = 0$, which factors as $(x-4)(x+1) = 0$. The candidates are $x = 4$ and $x = -1$.

Check both in the *original* equation. For $x = -1$: the right side is $-2$, which a square root can never equal — indeed, $x \ge 1$ already excluded it. For $x = 4$: $\sqrt{9} = 3$ and $4-1 = 3$. So the only solution is $x = 4$.

The candidate $-1$ is exactly the kind of false solution squaring can add. The representation helped us solve, and the final check in the original problem kept us honest.

---

Previous: [Chapter 14 — Split Problems and Choose a Standard Form](/homepage/portfolio/tsmt/chapter-14/)

Next: [Chapter 16 — Build an Object or an Algorithm](/homepage/portfolio/tsmt/chapter-16/)
