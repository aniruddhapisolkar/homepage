---
title: "Part IV — Applied Mathematical Reasoning"
description: "Overview and checkpoint for Part IV."
---

[Guide contents](/homepage/portfolio/tsmt/)

Parts I to III worked inside mathematics. Claims there followed from stated assumptions, and your job was to make the logic airtight. Part IV walks outside, into situations where the assumptions themselves are choices — and might be wrong.

That shift changes the questions worth asking. A proof follows from stated assumptions. In real uses, also ask whether the assumptions fit. Keep calculation, model, and evidence separate: a correct calculation inside a poor model still gives a poor answer, and a good model fed with muddled data gives a muddled answer. Most applied mistakes live in the seams between those three things, so this part keeps them apart on purpose.

The six chapters follow a question you might ask about any real problem, in the order you would ask it:

1. **What exactly are we claiming will happen?** Build a model, state its assumptions, and test it where rival models disagree (Chapter 25).
2. **Roughly how big is this?** Estimate the scale before calculating precisely, by splitting the question into estimable parts (Chapter 26).
3. **Do the units and scaling make sense?** Check that quantities are being combined legally, and that doubling an input does not secretly octuple an output (Chapter 27).
4. **Can the computation be trusted?** Verify that the calculation followed its own rules, and validate that the rules describe reality — two different jobs (Chapter 28).
5. **What can the data actually tell us?** Ask how the data were produced, which statistic answers your question, and whether pooled averages are hiding reversals (Chapter 29).
6. **What happens when the parts interact?** Follow feedback through a system, where the output changes the next input, and expect group behaviour that no single part shows (Chapter 30).

None of this replaces the earlier parts. Modelling still needs definitions and logic; estimation still needs bounds; validation still needs experiments designed like proofs. What changes is that the checker is no longer just a reader — it is the world, and the world grades without giving partial credit for beautiful arguments about the wrong assumptions.

## Chapters in this part

- [Chapter 25 — Build a Model and Test It](/homepage/portfolio/tsmt/chapter-25/)
- [Chapter 26 — Estimate Before You Calculate](/homepage/portfolio/tsmt/chapter-26/)
- [Chapter 27 — Check Units and Scaling](/homepage/portfolio/tsmt/chapter-27/)
- [Chapter 28 — Compute, Simulate, and Check](/homepage/portfolio/tsmt/chapter-28/)
- [Chapter 29 — Ask What the Data Can Tell You](/homepage/portfolio/tsmt/chapter-29/)
- [Chapter 30 — Follow Feedback Through a System](/homepage/portfolio/tsmt/chapter-30/)

## Part IV checkpoint

This checkpoint asks you to do the whole part's work on a question of your own choosing. Choosing the question is part of the exercise, so pick something measurable that you can actually observe or look up — how many people a service line can serve in 30 minutes is a good model of the *kind* of question required, but feel free to pick your own.

Build a simple model, state its assumptions, and compute a plausible range.

Work through it in the order of the chapters, writing each stage down:

- **Model (Chapter 25).** State, in one or two sentences, what your model assumes will happen, and what alternative model a reasonable person might propose instead.
- **Estimate (Chapter 26).** Split your question into estimable parts with units, and compute a first rough answer *before* any precise calculation. Give a range, not a point: a low estimate and a high estimate, with the assumptions behind each.
- **Check (Chapters 27 and 28).** Verify the units and scaling behave, and check the computation by an independent route — a second way of estimating, or a small case you can do by hand.
- **Separate the models (Chapter 25, again).** Propose an observation that would distinguish your model from the alternative. Say what each model predicts for that observation, so the observation is specified *before* anyone looks.

Finally, say what the proposed observation would prove and what uncertainty remains even after it. A good answer here sounds like: "If we observe X, model A is supported and model B is ruled out in this respect; but the range still depends on assumption Y, which this observation does not test." Naming the leftover uncertainty is not weakness — it is the difference between a model and a crystal ball.

### Further challenge

This challenge is a small queueing system, small enough to simulate by hand, rich enough to surprise you.

A desk serves five customers per minute. Compare two six-minute arrival schedules, $(5,5,5,5,5,5)$ and $(0,10,0,10,0,10)$. Each minute, add arrivals before serving. Find the largest queue after service, and total customer-minutes waited (sum the six after-service queues). Does capacity six prevent all waiting under either schedule? What does the average arrival rate not tell you?

Both schedules average five arrivals per minute — exactly the service capacity. The steady schedule should behave politely. The alternating schedule, with its bursts of ten, will not, and the difference between them is the point: an average arrival rate, on its own, tells you almost nothing about queues or waiting. Work minute by minute, adding arrivals, then serving five, then recording the queue that remains. Then ask what changes if the desk could serve six per minute instead.

Next: [Part V — Independent Mathematical Research](/homepage/portfolio/tsmt/part-v/)
