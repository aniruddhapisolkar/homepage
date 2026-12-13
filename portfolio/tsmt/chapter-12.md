---
title: "Chapter 12 — Count the Same Objects Two Ways"
description: "Chapter 12 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Counting problems often feel hard because the objects are tangled together. This chapter introduces a calm way through: count the *same* objects, organised in two different ways, and let the two counts inform each other.

First, a tool for translating between two collections. A **bijection** pairs each object on one side with exactly one object on the other, both ways — nothing left unpaired on either side, and nothing paired twice.

Here is a small example to feel it. Take a menu of 5 items. Each subset of the menu can be recorded as five yes/no choices — yes or no for each item, in order. Every subset gives exactly one pattern of choices, and every pattern gives back exactly one subset. So subsets and yes/no patterns are in bijection, and counting patterns is easier: each of the 5 choices has 2 options, giving $2^5 = 32$ patterns, hence 32 subsets.

The moral generalises: if you can pair up two collections exactly, they have the same count, and you may count whichever side is easier.

## Worked example

Double counting is the next step: count one collection twice, by two different groupings, and equate the results.

Count club attendance over a week. There are two natural ways to add things up.

First, go day by day. For each day, add up the names on that day's sign-in sheet. Then add those daily totals together.

Second, go person by person. For each person, count the days they attended. Then add those personal totals together.

Are these the same number? They must be, because both count the same underlying things: pairs consisting of one person and one day they attended. The first method groups those pairs by day; the second groups them by person. Grouping does not create or destroy pairs, so the totals agree.

That method is called **double counting**. Its power is that neither count is wasted: one grouping often gives you a number you can compute directly, and the other gives you a number related to the unknown you actually want. Equating them produces an equation.

One discipline makes double counting work: name the one thing you are counting first. Is it pairs $(\text{person}, \text{day})$? Friendship ends? Handshakes? Once the object is named precisely, repeats and gaps are easier to spot, because you can ask of each count: "did every such pair get counted exactly once in this grouping?" Most errors in counting arguments are really failures to name the object.

## Try it

For both problems, start by writing down, in one sentence, exactly what you are counting. Then count it two ways, or match it to something easier to count.

- **Practice.** Six people each send one card to every other person. How many cards? Why is this not the handshake count?
- **Stretch.** In a finite group with mutual friendship, prove the number of people with an odd friendship count is even.

For Practice, return to Chapter 5's dots and lines, and ask what changes when connections gain a direction. For Stretch, count something that each friendship contributes to exactly twice.

## Check your work

**Practice.** Each of the 6 people sends a card to each of the other 5 people, giving $6 \cdot 5 = 30$ cards. Ana-to-Bo is a different card from Bo-to-Ana, because sending has a direction: the sender and the receiver swap roles. A handshake, by contrast, is one undirected event shared by two people, counted once — with 6 people that would be $6\cdot5/2 = 15$. The difference between 30 and 15 is exactly the direction that handshakes lack and cards have.

**Stretch.** Count friendship ends: one "end" for each person at the end of each friendship they are part of. Count these ends in two ways.

Grouped by person, the total is the sum of everyone's friendship counts.

Grouped by friendship, each friendship has exactly two ends, so the total is twice the number of friendships — in particular, an even number.

So the sum of all friendship counts is even. Now group the people by parity. The people with an even friendship count contribute an even amount each, so together they contribute an even total. An even total minus an even contribution leaves an even contribution from the remaining people — those with odd counts. A sum of odd numbers is even only when there are an even number of terms. Therefore the number of people with an odd friendship count is even.

Notice both solutions began by naming one counted object — directed cards, friendship ends — and then counted it in two groupings. That naming step is the whole craft.

---

Previous: [Chapter 11 — Look at the Smallest or Largest Case](/homepage/portfolio/tsmt/chapter-11/)

Next: [Chapter 13 — Use the Pigeonhole Principle](/homepage/portfolio/tsmt/chapter-13/)
