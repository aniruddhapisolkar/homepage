---
title: "Chapter 30 — Follow Feedback Through a System"
description: "Chapter 30 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part IV](/homepage/portfolio/tsmt/part-iv/)

## Start here

A queue grows whenever arrivals beat service, even at full speed. The outcome depends on arrivals, service, and the current backlog together.

## Worked example

Start a round with $q$ waiting. Four arrive; serve up to five. Next queue: $\max(0,q-1)$. From 6: $5,4,3,2,1,0$. At zero, arrivals are handled the same round.

Now say a long queue attracts walk-ups who think service is popular: if $q\ge5$, six arrive. Above the threshold the queue grows by one each round, staying above it. Output affects next input: **feedback**. Queues starting at 4 and 5 head opposite ways.

## Try it

- **Practice.** With feedback, list the next three queue sizes from 4, and from 5.
- **Stretch.** A second worker raises capacity to six. What happens above the threshold? Find the smallest whole-number capacity that shrinks every positive queue.

## Check your work

**Practice.** From 4: 3, 2, 1. From 5: 6, 7, 8.

**Stretch.** Capacity six: queue stays flat above the threshold (arrivals = service). Capacity seven shrinks every positive queue.

## When the parts hide the whole

Three voters rank A, B, C as: A–B–C, B–C–A, C–A–B (best first). A beats B 2–1, B beats C 2–1, and C beats A 2–1. Majority preference cycles, though each ranking is fixed.

This is **emergence**: combining rules produce group behavior no single person shows. To check a group claim, write how the group result is built and test a tiny case.

---

Previous: [Chapter 29 — Ask What the Data Can Tell You](/homepage/portfolio/tsmt/chapter-29/)

Next: [Part IV checkpoint](/homepage/portfolio/tsmt/part-iv/#part-iv-checkpoint)
