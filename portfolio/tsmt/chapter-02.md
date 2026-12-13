---
title: "Chapter 02 — Make Definitions Precise"
description: "Chapter 2 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part I](/homepage/portfolio/tsmt/part-i/)

## Start here

In Chapter 1, we learned to look past the story and spot the structure. That only works if we are clear about what our words mean. This chapter is about making definitions precise enough to settle arguments.

Start with a question that sounds too easy, which is exactly why it is useful. Is 0 even?

Do not answer from instinct yet. Instead, test the definition. By definition, an integer is **even** if it is twice an integer — in other words, if there is a whole number you can multiply by 2 to get it.

Now test 0 against that rule: $0 = 2 \cdot 0$, so yes, 0 is even. Try a less obvious case as well: $-6 = 2 \cdot (-3)$, so $-6$ is even too, even though we rarely picture negative even numbers.

That is the value of a precise definition. A good definition does not leave borderline cases to opinion. It gives you a test you can apply, and then the answer follows, whether or not it matches your first guess.

## Worked example

Definitions also tell us when two different-looking things should count as "the same" for a particular purpose. Here is a small example to work through slowly.

Two integers are **equivalent mod 5** — read this as "equivalent modulo 5", meaning they match when we only care about remainders after dividing by 5 — if their difference is a multiple of 5.

Test the definition on a clear case first. Are 2 and 7 equivalent mod 5? Their difference is $7 - 2 = 5$, and 5 is a multiple of 5, so yes, they match by this measure, even though 2 and 7 are different numbers.

Now imagine a little game that only tracks this match. The game adds 3 to a number, and we ask: if we start from two matched numbers, do we stay matched after adding 3?

Try it with the numbers we already have. From 2, adding 3 gives 5. From 7, adding 3 gives 10. Are 5 and 10 still matched? Their difference is $10 - 5 = 5$, a multiple of 5, so yes.

That worked for one pair. Can we see *why* it must work in general, without testing every pair? Suppose $a$ and $b$ are matched, so $a - b$ is a multiple of 5. After adding 3 to both, the new difference is $(a+3) - (b+3)$. The $+3$ and $-3$ cancel, leaving $a - b$ — the same multiple of 5. So yes, matched numbers stay matched.

Mathematicians give this property a name. The rule is **well-defined**: the result, by this measure, does not depend on which starting number you picked from the matched pair. It does not matter whether the game started at 2 or at 7; by the "match mod 5" measure, the outcome is the same.

So a definition like this is worth checking in three gentle steps:

1. Name the allowed objects — here, integers.
2. Test a clear case, and also a borderline case, against the definition.
3. Ask whether changing the form changes the answer. If it does, your definition or your property is not yet well-defined.

You will meet well-defined questions again whenever one number has many names, as with fractions. Chapter 2's practice problems are a first taste of that.

## Try it

Work through these slowly. Each one asks the same three questions from the worked example: what objects are allowed, what does the proposed definition include or exclude, and does that create a problem?

- **Practice.** A teammate defines a square as "a shape with four equal sides." Give a shape that passes but should not count. Fix the definition.
- **Stretch.** A fraction can name the same number many ways. Someone proposes using its numerator as a property of the number. Show why that fails, and give a property that does not change when the fraction changes.

For Practice, picture shapes with four equal sides that are leaned over, rather than standing square. For Stretch, write the same number as two different fractions and compare their numerators.

## Check your work

**Practice.** A rhombus with angles $60^\circ$ and $120^\circ$ passes your teammate's test: it has four equal sides. But it should not count as a square, because its corners are not right angles. Fix the definition by requiring both conditions: four equal sides *and* four right angles. Now the rhombus fails, and only true squares pass.

Notice what happened. The first definition was not vague in its words; it was simply missing a requirement. Checking a borderline case like the leaned-over rhombus exposed the gap.

**Stretch.** The proposed property fails because the same number can be written in many ways. For example, $1/2 = 2/4$, but the numerators, 1 and 2, are different. So "the numerator" depends on how you wrote the fraction, not on the number itself. It is not well-defined as a property of the number.

A property that does not change is "greater than 0". Both $1/2$ and $2/4$ are greater than 0, and so is every other way of writing that number. The property belongs to the number itself, not to its spelling.

---

Previous: [Chapter 01 — Spot the Structure](/homepage/portfolio/tsmt/chapter-01/)

Next: [Chapter 03 — Follow the Logic](/homepage/portfolio/tsmt/chapter-03/)
