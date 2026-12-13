---
title: "Chapter 14 — Split Problems and Choose a Standard Form"
description: "Chapter 14 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Large problems become tractable when they are split into smaller pieces that fit together cleanly. This chapter covers two related habits: decomposition, splitting a problem into parts, and choosing a standard form, so that equal things can be recognised as equal.

Start with a homely picture. Sorting socks by colour works if every sock lands in exactly one pile. If a sock could land in two piles, or in none, the piles would stop telling you anything useful.

**Decomposition** is the same discipline applied to problems: split a problem into parts, then check that the parts still cover the whole — nothing missing, and ideally nothing counted twice. When the parts overlap messily, decompose again, differently, until they fit.

## Worked example

The second habit in this chapter — a standard form — is how we handle objects that have many names. Fractions are the familiar case.

The fractions $2/6$, $3/9$, and $1/3$ are the same number wearing different clothes. To see that officially, divide the top and bottom of each fraction by their greatest common divisor. For $2/6$ the greatest common divisor of 2 and 6 is 2, giving $1/3$. For $3/9$ it is 3, also giving $1/3$. And $1/3$ is already there. Three descriptions, one result.

With a positive denominator, this gives a **canonical form**, also called a standard form: one standard representative for each rational number. Lowest terms, with a positive denominator, is the usual choice.

A standard form has two jobs, and both need proof:

1. Show every allowed object *can* be put in standard form — reachability.
2. Show two descriptions of the *same* object give the *same* standard form — uniqueness.

Those jobs are easy to blur together, so keep them apart. A tidy description alone does not prove the second job. Plenty of tidy-looking rules fail uniqueness: Chapter 2's Stretch problem showed "the numerator" fails it, because $1/2$ and $2/4$ are the same number with different numerators. Lowest terms passes both jobs, but each job still needs its own check — the Stretch problem below asks you to do the uniqueness check for fractions.

Why go to this trouble? Because standard forms turn equality questions into mechanical checks. Instead of asking "are these two fractions secretly the same?", reduce both and compare. That trade — a little upfront proof for a lot of later ease — is worth it throughout mathematics.

## Try it

Practice is about decomposition with no overlap. Stretch is about the two jobs of a standard form, with the emphasis on the second job, uniqueness.

- **Practice.** Count integers from 1 to 30 divisible by 2 or 3. Use cases that do not overlap.
- **Stretch.** Show a positive rational has exactly one lowest-terms fraction with positive denominator. You may use: if $b$ divides $ad$ and $a,b$ share no factor $>1$, then $b$ divides $d$.

For Practice, the danger is counting integers divisible by *both* 2 and 3 twice. Split into cases that cannot overlap, then add them. For Stretch, suppose two lowest-terms fractions name the same rational, and try to force them to be identical, line by line.

## Check your work

**Practice.** Split the integers from 1 to 30 into non-overlapping cases. First, the integers divisible by 2: there are 15 of them. Second, the integers divisible by 3 but *not* by 2 — the odd multiples of 3. The multiples of 3 up to 30 are 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, ten in all, of which five are odd: 3, 9, 15, 21, 27. Adding the cases, $15 + 5 = 20$. Because the cases were chosen to be disjoint and to cover every "divisible by 2 or 3" integer exactly once, no double counting sneaks in.

**Stretch.** Suppose a positive rational has two lowest-terms forms with positive denominators, $a/b$ and $c/d$, where in each fraction the numerator and denominator share no factor greater than 1. Since they name the same number, $a/b = c/d$, so $ad = bc$.

Now use the hint. The equation $ad = bc$ says $b$ divides $ad$. Since $a$ and $b$ share no factor greater than 1, the hint tells us $b$ divides $d$. By the same reasoning with the fractions exchanged, $d$ divides $b$. Two positive integers that each divide the other must be equal, so $b = d$. Substituting back into $ad = bc$ gives $a = c$.

So the two lowest-terms fractions are identical. Existence was the easy half — divide by the greatest common divisor. This argument is the uniqueness half, and together they show lowest terms with a positive denominator is a genuine standard form: every positive rational has exactly one.

---

Previous: [Chapter 13 — Use the Pigeonhole Principle](/homepage/portfolio/tsmt/chapter-13/)

Next: [Chapter 15 — Change the Representation](/homepage/portfolio/tsmt/chapter-15/)
