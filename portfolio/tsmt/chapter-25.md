---
title: "Chapter 25 — Build a Model and Test It"
description: "Chapter 25 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part IV](/homepage/portfolio/tsmt/part-iv/)

## Start here

Part IV leaves the tidy world of Part I to III, where every assumption was given. Here, you must choose the assumptions yourself — and then take responsibility for them. This chapter is about building a model, which means stating those choices plainly enough that reality can argue back.

Start with a shuttle. It carries 20 passengers per trip, so 40 in two trips. How many in six trips?

The tempting answer is 120: six times 20. But notice what that answer assumes — that every trip is full. A model assuming full buses predicts 120. The real answer depends on demand, not only capacity. If only 30 people are waiting all morning, six mostly-empty trips carry 30 passengers, however large the shuttle is.

That gap, between what a vehicle *can* carry and what the world *asks* it to carry, is where models live and die. A model is not the arithmetic. The arithmetic is easy. A model is the set of assumptions that connect a real question to that arithmetic.

## Worked example

A kitchen serves at most 30 lunches an hour. Sales in hours 1 and 2 were 20, then 25. What will sales be in hours 3 and 4?

Two rival models fit the data so far, and they disagree about the future:

| Assumption | Hour 3 | Hour 4 |
|---|---:|---:|
| Sales grow by 5 each hour, supply unlimited | 30 | 35 |
| Demand grows by 5, sales capped at 30 | 30 | 30 |

Read the table slowly. The first model assumes sales keep growing by 5 each hour and supply is unlimited: hour 3 gives 30, hour 4 gives 35. The second model keeps the same demand growth, but remembers the kitchen's capacity: sales can never exceed 30 lunches an hour, so hour 4 gives 30, with demand turned away.

Hour 3 cannot tell them apart — both models predict 30. Hour 4 can: 35 against 30. That is the testing principle of this chapter. A **model** links a real question to a calculation through assumptions and rules. Test it where plausible alternatives disagree.

Notice what this asks of you *before* collecting data. You must imagine a rival model — a second set of assumptions that also fits what you have seen — and find the observation on which the two part company. Testing where both models agree wastes everyone's time; it can only confirm what both already say.

One more question belongs with every model: what does the observation actually *measure*? In the kitchen example, sales count completed purchases. A line of turned-away customers does not appear in the sales count at all, yet it shows extra demand — the very thing that separates the two models. If you only watch sales, hour 4's capped model and a sudden drop in demand look identical. Asking "what is being counted, and what is invisible to this count?" is part of building the model, not an afterthought.

## Try it

Practice asks you to invent a rival model for a simple growth story. Stretch applies the "what does the count measure?" question to the kitchen example itself.

- **Practice.** A tank holds 10 L at minute 1, 20 at minute 2. A constant-rate model predicts 40 at minute 4. Build a second model fitting both points but predicting less.
- **Stretch.** In the kitchen example, sales hit 30. What extra observations would separate "ran out of meals" from "demand dropped"?

For Practice, the constant-rate model assumes the inflow never changes and nothing ever leaves or spills. Which of those assumptions could a rival model relax, while still matching minutes 1 and 2? For Stretch, sales equal to capacity is consistent with both stories. What *else* could you watch?

## Check your work

**Practice.** Add a 25 L capacity to the tank. Water flows in at the same constant rate as before — the tank still reads 10 L at minute 1 and 20 L at minute 2 — but once the tank is full, incoming water spills over the top instead of raising the level. This rival model fits both early observations exactly, yet predicts 25 L at minute 4, not 40: the tank fills during minute 3, and the extra inflow is lost. The constant-rate model was not wrong about the *rate*; it was silent about the *capacity*, and silence is also an assumption.

**Stretch.** Note whether the kitchen sold out, how long it remained sold out, and how many purchases it turned away — for example, customers who reached the counter and left, or a waiting line that dissipated. If meals ran out at hour 3 and customers were turned away, demand was at least as high as the growth model says, and the capped model is supported. If meals remained past closing with no line, demand itself dropped. Hitting capacity alone says nothing about demand above it: a count of completed sales cannot, by itself, distinguish "exactly 30 wanted" from "far more than 30 wanted".

---

Previous: [Chapter 24 — Combine Strategies and Know When to Switch](/homepage/portfolio/tsmt/chapter-24/)

Next: [Chapter 26 — Estimate Before You Calculate](/homepage/portfolio/tsmt/chapter-26/)
