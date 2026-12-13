---
title: "Chapter 29 — Ask What the Data Can Tell You"
description: "Chapter 29 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part IV](/homepage/portfolio/tsmt/part-iv/)

## Start here

Chapters 25 to 28 built models, estimated scales, checked units, and verified computations. All of that work quietly assumes you have trustworthy numbers to feed it. This chapter examines the numbers themselves: how data were produced, and which summary actually answers your question.

Start with a journey. Two routes share an average travel time. One route is steady — twenty minutes, nearly every day. The other mixes very fast trips with long delays, averaging the same twenty minutes. The average hides this difference completely, yet for someone catching a train the routes are not interchangeable at all.

That is the chapter's opening warning. Averages summarise; they also conceal. Before quoting a statistic, ask how the data were produced and which statistic answers your question.

## Worked example

Here is a sharper version of the same warning, called Simpson's paradox. Two practice methods, A and B, were recorded separately on easy and hard problems:

| Method | Easy | Hard | Total |
|---|---:|---:|---:|
| A | 9 of 10 | 30 of 100 | 39 of 110 |
| B | 80 of 100 | 2 of 10 | 82 of 110 |

Read the table by rows first, slowly. On easy problems, A succeeded 9 times in 10 attempts (90%), while B succeeded 80 times in 100 (80%). A wins on easy. On hard problems, A succeeded 30 times in 100 (30%), while B succeeded 2 times in 10 (20%). A wins on hard too.

Now read the Total column. A: 39 of 110, about 35%. B: 82 of 110, about 75%. B wins overall, by a lot.

A wins in each group, yet B wins overall. This reversal is **Simpson's paradox**. A pooled rate weights groups by frequency: a method's pooled rate is dominated by whichever kind of problem it attempted most. B attempted far more easy problems — 100 of its 110 — where success is plentiful for everyone, and that abundance inflates B's pooled rate. A attempted mostly hard problems, where success is scarce, which deflates A's pooled rate. The pooled comparison mostly measures *what each method was given*, not how each performed.

So neither number is "the truth" in isolation. Compare within groups or pooled depending on your question. If the question is "which method helps a student succeed, problem difficulty held fixed?", the within-group comparison is the relevant one, and A is ahead. If the question is "which group's recorded successes were more frequent, given the problems each actually attempted?", the pooled rate answers it — but that question is about assignment, not effectiveness.

And a final caution, in the spirit of Chapter 28's validation. These counts alone do not prove a method *caused* the difference. Students who chose method A may differ from students who chose B in preparation, confidence, or teacher — differences that could also shift success rates within each difficulty group. Association inside groups is evidence; causation needs an account of how the data were produced, ideally assignment that does not let the students sort themselves.

## Try it

Practice computes every percentage in the worked example, to make the reversal concrete. Stretch asks what happens if the two methods face the *same* mix of difficulties.

- **Practice.** Compute the four within-group percentages and both pooled ones.
- **Stretch.** Give each method an equal easy/hard mix, keeping within-group rates. Predict pooled rates. What assumption would you test before acting?

For Practice, finish each fraction before interpreting anything; the reversal is easiest to see once all six numbers sit side by side. For Stretch, an equal mix means each method's pooled rate is the simple average of its two within-group rates.

## Check your work

**Practice.** Method A: easy $9/10 = 90\%$, hard $30/100 = 30\%$, pooled $39/110 \approx 35.5\%$. Method B: easy $80/100 = 80\%$, hard $2/10 = 20\%$, pooled $82/110 \approx 74.5\%$. A is higher within each group — 90% against 80% on easy, 30% against 20% on hard — while B's pooled rate, about 74.5%, dwarfs A's pooled rate of about 35.5%. The reversal is fully visible in the six numbers, and its cause is on the same page: A attempted 10 easy and 100 hard problems, while B attempted 100 easy and 10 hard.

**Stretch.** With an equal mix — half easy, half hard — and within-group rates unchanged, each pooled rate becomes the average of its two rates. For A: $(90\% + 30\%)/2 = 60\%$. For B: $(80\% + 20\%)/2 = 50\%$. The reversal disappears, and A comes out ahead overall, exactly as the within-group comparison suggested.

Before acting on that prediction, test its assumption. Equalising the mix assumes within-group rates *carry over* to the new mix — that A's 30% on hard problems would persist if A faced more easy ones, and so on. It also assumes the hidden differences warning from the worked example is settled: that assignment, preparation, or unrecorded differences within groups do not drive the rates. A fair test would assign methods without letting students self-select, and record difficulty consistently. Equal weights fix the arithmetic of pooling; they do not fix confounding, and keeping those two repairs separate is the chapter's habit.

---

Previous: [Chapter 28 — Compute, Simulate, and Check](/homepage/portfolio/tsmt/chapter-28/)

Next: [Chapter 30 — Follow Feedback Through a System](/homepage/portfolio/tsmt/chapter-30/)
