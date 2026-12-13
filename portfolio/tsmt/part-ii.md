---
title: "Part II — Problem-Solving Principles"
description: "Overview and checkpoint for Part II."
---

[Guide contents](/homepage/portfolio/tsmt/)

In Part I, you learned how to argue once you know what you are arguing about. You can define terms, follow logic, write a proof another person can check, abstract a problem down to its shape, and rebuild a result from scratch.

Part II asks the next, harder question: when a problem arrives without instructions, how do you choose a first move?

That is the shift in this part. The problems will not name the method you need. Instead, each chapter introduces one reliable place to look for a clue:

- At the *shape* of the problem — what is given, what is asked, and what is still free to choose (Chapter 7).
- At what *stays the same*, or only moves one way, when you make a legal move (Chapters 8 and 9).
- At patterns that can be proved one step at a time (Chapter 10), and at the *smallest or largest* case, where extremes force information out (Chapter 11).
- At counting the same thing two ways (Chapter 12), and at putting so many objects into so few boxes that a collision is forced (Chapter 13).
- At splitting a problem into clean parts and choosing a standard form (Chapter 14), changing how the problem is drawn or written (Chapter 15), and building the thing you claim exists (Chapter 16).
- And finally, at working backwards from the goal you want to reach (Chapter 17).

You do not need to memorise this list. When you solve a problem in this part, practise one extra step afterwards: write down the clue that suggested your first useful move. That note — "I looked for what stays fixed because the moves were reversible", for example — is how a scattered set of tricks slowly becomes judgement. The Principle Map at the end of the guide collects these clues in one place.

Read the chapters in order the first time through. Later, when you are facing a new problem, you can revisit single chapters by their clue, not by their number.

## Chapters in this part

- [Chapter 07 — Read the Shape of a Problem](/homepage/portfolio/tsmt/chapter-07/)
- [Chapter 08 — Track What Stays the Same or Moves One Way](/homepage/portfolio/tsmt/chapter-08/)
- [Chapter 09 — Use Symmetry Without Losing Cases](/homepage/portfolio/tsmt/chapter-09/)
- [Chapter 10 — Prove a Pattern by Induction](/homepage/portfolio/tsmt/chapter-10/)
- [Chapter 11 — Look at the Smallest or Largest Case](/homepage/portfolio/tsmt/chapter-11/)
- [Chapter 12 — Count the Same Objects Two Ways](/homepage/portfolio/tsmt/chapter-12/)
- [Chapter 13 — Use the Pigeonhole Principle](/homepage/portfolio/tsmt/chapter-13/)
- [Chapter 14 — Split Problems and Choose a Standard Form](/homepage/portfolio/tsmt/chapter-14/)
- [Chapter 15 — Change the Representation](/homepage/portfolio/tsmt/chapter-15/)
- [Chapter 16 — Build an Object or an Algorithm](/homepage/portfolio/tsmt/chapter-16/)
- [Chapter 17 — Work Backwards From the Goal](/homepage/portfolio/tsmt/chapter-17/)

## Part II checkpoint

This checkpoint is the first time in the guide that nobody tells you which tool you need. Read it slowly, and notice how much of the work is choosing where to begin.

Pick any 11 distinct integers from 1 to 20. Prove two of them sum to 21. Then give 10 choices with no such pair.

Work out the boxes from the target sum before naming the method. Pause on that instruction, because it is the real hint. The numbers 1 to 20 can be grouped into pairs that sum to 21 — (1, 20), (2, 19), and so on. How many such pairs are there, and what happens if you pick more numbers than there are pairs? And for the second half, why does picking exactly one number from each pair avoid a summing pair, while picking 11 cannot?

In your review, after you have a proof, say which half proves the guarantee and which half shows that 10 is best possible. The first half says "11 picks always force a pair". The second half says "10 picks do not". Together they show the number 11 is exactly where the guarantee switches on. Naming those two jobs separately is the habit this part has been training.

### Further challenge

This challenge returns to the coin-flipping idea from Chapter 8, with one small change that makes it much richer.

Start with $n$ tails. A move flips two **adjacent** coins. Which final patterns can you reach? Parity gives a needed condition — remember Chapter 8: each move flips two coins, so something about the count of heads cannot change in certain ways. But parity alone is not always enough to say which patterns are reachable.

For the rest, pair off the wanted heads, and flip each adjacent pair between paired positions. Think about walking from one wanted head to its partner along the row, flipping pairs as you go, and ask what pattern you are left with. Proving "these patterns, and only these, are reachable" needs both directions: an invariant that rules patterns out, and a construction that builds the rest.

Next: [Part III — Advanced Mathematical Thinking](/homepage/portfolio/tsmt/part-iii/)
