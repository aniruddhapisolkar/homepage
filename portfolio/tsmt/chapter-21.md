---
title: "Chapter 21 — Reason With Probability"
description: "Chapter 21 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

Suppose 1 in 100 emails is spam. A filter flags nearly all spam, plus some normal mail. To judge a flag, compare true flags with *all* flags.

## Worked example

Picture 2,000 emails. Spam: 20, of which the filter flags 18. Normal: 1,980, of which it flags 5%, that is 99. Of 117 flags, only 18 are spam: about 15%.

The spam rate before seeing a flag is the **base rate**. The spam chance among flagged mail is a **conditional probability**, computed inside the flagged group. Naming the denominator group stops you mixing up "flagged among spam" with "spam among flagged".

## Try it

- **Practice.** An audit finds 20 faulty parts in 200. A scanner flags 16 faulty parts and 18 good ones. What fraction of flagged parts are faulty?
- **Stretch.** Draw two cards without replacement from ten cards, three red. What is the expected number of red cards? (Expected value = long-run average.) Do the draws need to be independent?

## Check your work

**Practice.** 34 flags, 16 faulty: $16/34=8/17$.

**Stretch.** Each position is red with chance $3/10$. Score 1 for red, 0 else. Average of the total = sum of averages $=3/10+3/10=3/5$. No independence needed for adding averages.

## Use an average to prove existence

Can any finite graph's vertices be colored red/blue so at least half its edges join different colors? Color each vertex by fair coin flip. Each edge crosses colors with probability $1/2$. Score 1 for a crossing edge, 0 else; expected crossings = half the edges, even though edges are not independent.

If every coloring scored below the average, so would their average. So some coloring reaches half. This is the **probabilistic method**: use a random construction to prove a good choice exists (here, that such a coloring exists).

---

Previous: [Chapter 20 — Prove an Answer Is Best](/homepage/portfolio/tsmt/chapter-20/)

Next: [Chapter 22 — Estimate Growth With Bounds](/homepage/portfolio/tsmt/chapter-22/)
