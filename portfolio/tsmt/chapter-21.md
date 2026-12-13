---
title: "Chapter 21 — Reason With Probability"
description: "Chapter 21 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part III](/homepage/portfolio/tsmt/part-iii/)

## Start here

Probability enters this guide carefully. The first danger with probability is not hard arithmetic; it is mixing up groups. This chapter starts by naming the groups, then uses probability in a surprising second way: to prove that a good object *exists*, without constructing it.

Start with email. Suppose 1 in 100 emails is spam. A filter flags nearly all spam, plus some normal mail. A flagged email lands in your inbox folder. How likely is a flagged email to actually be spam?

Your instinct might say "very likely, since the filter catches nearly all spam". Hold that thought. The answer depends on a comparison between true flags and *all* flags, and most normal mail is not spam — so even a small false-flag rate can produce many false flags. Let us count, rather than guess.

## Worked example

Picture a concrete pile of 2,000 emails, small enough to check by hand.

Spam first. At 1 in 100, there are 20 spam emails. The filter flags 18 of them — nearly all, as promised.

Normal mail next. There are $2000 - 20 = 1980$ normal emails. The filter flags 5% of these, incorrectly: $0.05 \cdot 1980 = 99$ normal emails flagged.

Now look inside the flagged group only. Total flags: $18 + 99 = 117$. Of those 117, only 18 are spam — about 15%. Despite catching nearly all spam, roughly 6 out of 7 flags are false alarms. The base rate was so low that even a modest error rate on normal mail swamped it.

Two terms name what we just did. The spam rate before seeing a flag — 1 in 100 — is the **base rate**. The spam chance among flagged mail — about 15% — is a **conditional probability**, computed *inside* the flagged group. Those are different numbers answering different questions, and confusing them is the classic error.

Naming the denominator group stops you mixing up "flagged among spam" (18 out of 20, high) with "spam among flagged" (18 out of 117, low). In every conditional probability question, the first step is to say out loud: "out of *which* group am I taking a fraction?"

## Try it

Practice repeats the worked example's bookkeeping with parts and a scanner. Stretch introduces expected value, and asks whether the draws behind it need to be independent.

- **Practice.** An audit finds 20 faulty parts in 200. A scanner flags 16 faulty parts and 18 good ones. What fraction of flagged parts are faulty?
- **Stretch.** Draw two cards without replacement from ten cards, three red. What is the expected number of red cards? (Expected value = long-run average.) Do the draws need to be independent?

For Practice, count the flagged group first, then the faulty part of it. For Stretch, score each draw separately: 1 if red, 0 otherwise, and think about each position's chance of being red on its own.

## Check your work

**Practice.** The flagged group has $16 + 18 = 34$ parts. Of those, 16 are faulty. So the fraction of flagged parts that are faulty is $16/34 = 8/17$, a little under half. Notice the base rate here — 20 faulty in 200, or 1 in 10 — is far higher than the email example's 1 in 100, which is why the flagged group is far richer in faulty parts despite the scanner's mistakes.

**Stretch.** Treat the two draws as two positions. Each position, considered alone, is equally likely to be any of the ten cards, so each position is red with chance $3/10$. Score a position 1 if its card is red and 0 otherwise. The total number of red cards is the sum of the two scores, and the average of a sum is the sum of the averages: $3/10 + 3/10 = 3/5$. That is the expected number of red cards.

No independence was needed. The draws are *not* independent — drawing red first makes the second draw slightly less likely to be red — but averages add regardless. That fact, linearity of expectation, is the engine of the next section.

## Use an average to prove existence

Probability can do more than describe groups. It can prove that a good object exists, without building it. This is the **probabilistic method**, and the example is worth reading slowly.

Question: can the vertices of *any* finite graph be coloured red or blue so that at least half its edges join vertices of different colours?

Try the random construction. Colour each vertex independently by a fair coin flip. Fix one edge. Its two ends get different colours exactly when the flips differ, which happens with probability $1/2$. Score each edge 1 if it crosses between colours, 0 otherwise.

The expected number of crossing edges is the sum of the individual expectations — linearity again, used exactly as in Stretch, with no independence needed between edges. So the expected score works out to half the total number of edges.

Now the punchline. If *every* red-blue colouring scored below that average, then their average would also be below it — a contradiction, since the average over all colourings, weighted by the coin flips, *is* that expected value. Therefore some colouring reaches at least half. That colouring exists. We never had to find it.

Read that logic once more, because it is the whole method: use a random construction, compute its average score, and conclude that a good outcome must occur somewhere in the range of the construction. It is an existence proof powered by an average — Chapter 16 built objects explicitly, and this chapter shows how sometimes an average alone is enough. The Part III checkpoint's Further challenge will revisit a version of this claim with a direct, non-random proof, so you can compare the two styles.

---

Previous: [Chapter 20 — Prove an Answer Is Best](/homepage/portfolio/tsmt/chapter-20/)

Next: [Chapter 22 — Estimate Growth With Bounds](/homepage/portfolio/tsmt/chapter-22/)
