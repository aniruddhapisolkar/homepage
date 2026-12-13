---
title: "Chapter 07 — Read the Shape of a Problem"
description: "Chapter 7 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Part I ended with a comfortable situation: someone told you the claim, and you worked out how to prove it. Part II begins by removing that comfort. Now the first job is to read a problem's shape before solving anything.

Try this tiny problem, and notice how little it tells you. A pen and a notebook cost \$8 together. What does each cost?

You might guess \$2 and \$6, or \$3 and \$5, and both guesses fit the one fact you were given. The total is fixed, but a price is still free to choose. So the honest answer to "what does each cost?" is: this problem, as stated, does not fix them.

That small moment of stuckness is the lesson. Before reaching for a method, ask what form the answer can take. Are you being asked to find *one* possibility, to list *all* possibilities, or to show that *none* exists? Those three tasks need different arguments, and confusing them is a common source of wasted effort at the start of a problem.

## Worked example

Now add one more fact, and watch the problem acquire a shape. Suppose the notebook costs \$2 more than the pen.

Before computing anything, name the parts of the problem. This short habit — thirty seconds, on paper — is the main tool of this chapter:

| Part | In this problem |
|---|---|
| Given | Total \$8; difference \$2 |
| Goal | The two prices |
| Rules | Sum and difference must match |
| Freedom | Choose one price, then use the total |

Read the table row by row. *Given*: the total and the difference. *Goal*: not one price, but both, and now the extra fact means they should be pinned down. *Rules*: any answer must satisfy both the sum and the difference — a guess that meets one rule but not the other is wrong, however plausible it looks. *Freedom*: there is still a choice. Pick one price freely, and the total forces the other.

With the shape named, the arithmetic is easy and, more importantly, trustworthy. Take the extra \$2 off the total: \$8 − \$2 = \$6 left. That \$6 is twice the pen's price, once the notebook's extra \$2 is set aside. So the pen costs \$3, and the notebook, being \$2 more, costs \$5.

Check the answer against both rules, as the table promised: \$3 + \$5 = \$8, and \$5 − \$3 = \$2. Both rules hold.

So the sequence in this chapter is deliberate. First, notice whether the answer is free, fixed, one of many, or impossible. Name what is given, what is wanted, what rules apply, and where you still have a choice. *Then* solve. Problems in the rest of Part II often become easy once their shape is read correctly.

## Try it

For each problem, fill in the same four rows — given, goal, rules, freedom — on paper before you solve. In particular, ask the opening question: is the answer pinned down, one of several, or impossible?

- **Practice.** 12 red and blue tokens, more red than blue, at least one of each. Is the red count fixed? List every option.
- **Stretch.** Add a difference rule that makes the answer unique. Then pick a different difference that makes it impossible. Why do the cases differ?

For Practice, the goal is not one answer but a list, so "freedom" is where your attention belongs. For Stretch, notice that sum and difference are not independent facts: changing one can force or break the other.

## Check your work

**Practice.** The red count is not fixed. Red can be 7, 8, 9, 10, or 11, with blue making up the rest of the 12. Each choice leaves a blue count that is smaller than the red count and still positive, so each option obeys both rules. Red = 6 would tie the colours, and red = 12 would leave no blue token at all, so both are excluded. The answer is a list, not a single number — the shape of the problem told us so.

**Stretch.** A difference of 2 between 12 tokens gives 7 red and 5 blue, and that answer is unique: the same "set the extra aside" move as in the worked example pins both counts down.

A difference of 3, however, is impossible. Here is why. The sum of two counts and their difference differ by twice the smaller count — an even number. So sum and difference must have the same parity: both even or both odd. Here the sum, 12, is even, while the difference, 3, is odd. They can never match, no matter what counts you choose. The cases differ because one set of facts is consistent and the other contradicts a parity rule that was there from the start.

---

Previous: [Chapter 06 — Rebuild a Result From Scratch](/homepage/portfolio/tsmt/chapter-06/)

Next: [Chapter 08 — Track What Stays the Same or Moves One Way](/homepage/portfolio/tsmt/chapter-08/)
