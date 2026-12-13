---
title: "Chapter 34 — Invent a Problem Worth Solving"
description: "Chapter 34 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part V](/homepage/portfolio/tsmt/part-v/)

## Start here

The previous chapters found conjectures, boundaries, and experiments inside given problems. This chapter reverses the direction: you will manufacture a problem yourself, by changing a solved one.

Start from a result you already own. Any 11 distinct integers chosen from 1 to 20 include two that sum to 21 — Part II's checkpoint problem. Read that statement again and ask the inventor's question: what if the target is 20 instead of 21?

Changing one number appears harmless. In fact it forces you to revisit every step of the old argument, because the new problem's answer depends on which steps survive the change. That is the point. Changing one number shows which part of the argument mattered.

## Worked example

First, recall how the sum-21 argument worked, because the comparison is the lesson. The numbers 1 to 20 split into ten pairs, each summing to 21: $(1,20), (2,19), \dots, (10,11)$. Choosing 11 distinct numbers forces, by pigeonhole, two from the same pair — and those two sum to 21. The load-bearing facts were: the pairs are disjoint, they cover everything, and there are exactly ten of them.

Now change the target to 20 and redo the pairing, watching for trouble. Pairs summing to 20, with distinct entries: $(1,19), (2,18), \dots, (9,11)$ — nine pairs. Two numbers are left unpaired: 10, whose partner would be itself (choices must be distinct, so 10 cannot pair with itself), and 20, whose partner would be 0, outside the range.

So the structure changed in a visible way: nine pairs instead of ten, plus two unpaired numbers that can be chosen freely without creating a target pair. Avoid a sum of 20 by taking one number from each pair, plus both unpaired numbers: that is $9 + 2 = 11$ choices with no pair summing to 20. Any 12 choices must take both members of some pair. The change gave a new sharp threshold — 12, not 11 — and explained why it moved: the threshold is (number of choices avoidable) plus one, and the avoidable count grew because the new target left more numbers unpaired.

That is the inventor's method in full. To invent a problem: change one rule, predict which solution step breaks, and see if the new version has a clean answer or an interesting block. Here the prediction was easy to make precise — the pairing step will change — and the new problem turned out clean: a new threshold, with the old argument's skeleton intact. Even when the new problem resists a clean answer, the resistance itself locates the load-bearing step of the original proof, which is valuable knowledge either way.

## Try it

Practice changes the target once more, to 19, in the same range. Stretch asks for the general threshold rule behind both examples, for any target where a distinct pair exists at all.

- **Practice.** In the same range, find the smallest number of distinct choices guaranteeing a pair summing to 19.
- **Stretch.** For choices from 1 to $N$, give a threshold rule for any target sum $s$ where at least one distinct pair exists.

For Practice, redo the pairing first and count the unpaired — the threshold will follow. For Stretch, think about what every number in 1 to $N$ has: either its partner $s-x$ also lies in the range (and is distinct), or it is unpaired. Count pairs, then avoid one from each pair.

## Check your work

**Practice.** Pairs summing to 19, with distinct entries in 1 to 20: $(1,18), (2,17), \dots, (9,10)$ — nine pairs. The unpaired numbers are 19 (partner 0, out of range) and 20 (partner −1, out of range). Take one from each pair plus both unpaired numbers: $9 + 2 = 11$ choices with no pair summing to 19. Any 12 distinct choices must include a full pair. So the smallest guaranteeing number is 12, and 11 does not guarantee.

Compare carefully with the sum-20 case, which also gave 12. Both targets, 19 and 20, leave two numbers unpaired, for different reasons (19's partner of 10 is 9, safely paired away, but 19 and 20 dangle at the top; 20 leaves 10 self-paired and 20 dangling). The threshold is the same, the *reasons* differ — and seeing both reasons is what the invention exercise is for.

**Stretch.** Fix $N$ and a target sum $s$ for which at least one pair of distinct numbers in 1 to $N$ sums to $s$. Pair each number $x$ with its would-be partner $s-x$ whenever that partner is distinct, lies in 1 to $N$, and is not $x$ itself. Each number has at most one distinct partner, so the valid pairs are disjoint: no number belongs to two pairs.

Let $p$ be the number of such pairs. A choice with no pair summing to $s$ can take at most one number from each pair, and may freely take every unpaired number. The largest pair-free choice therefore has $N - p$ elements: one per pair ($p$ choices) plus all unpaired numbers ($N - 2p$ choices), totalling $N-p$. Any choice of $N-p+1$ distinct numbers must contain a full pair. The threshold rule is $N-p+1$.

It remains to count $p$: count allowed $x$ with $x < s-x$ (to count each pair once), $1 \le x$, and $1 \le s-x \le N$. Equivalently, $x$ ranges where both $x$ and $s-x$ lie in the range and $x$ is the smaller partner. Check the rule against both worked targets with $N=20$: for $s=21$, $p=10$, threshold $20-10+1 = 11$; for $s=20$, $p=9$, threshold $20-9+1 = 12$. The invented problem has become a small theory, and the theory remembers exactly why each threshold is what it is.

---

Previous: [Chapter 33 — Run an Experiment That Can Surprise You](/homepage/portfolio/tsmt/chapter-33/)

Next: [Chapter 35 — Decide What to Work On Next](/homepage/portfolio/tsmt/chapter-35/)
