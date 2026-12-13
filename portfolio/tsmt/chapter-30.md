---
title: "Chapter 30 — Follow Feedback Through a System"
description: "Chapter 30 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part IV](/homepage/portfolio/tsmt/part-iv/)

## Start here

The previous chapters treated a system as something you measure from outside: build a model, estimate it, check the computation, question the data. This chapter removes the outside. Here the system's output feeds back into its own input, and that loop changes everything.

Start with a queue. A queue grows whenever arrivals beat service, even at full speed. The outcome depends on arrivals, service, and the current backlog together — not on any one of them alone. A desk serving fast can still develop a long queue if arrivals surge, and a slow desk can be idle if nobody comes. The state of the system tonight is partly a consequence of everything the system did before.

## Worked example

Let us make the loop concrete with a small round-by-round rule — a model simple enough to run by hand.

Start a round with $q$ people waiting. Four new people arrive during the round. The desk serves up to five people. So the queue for the next round is $\max(0, q-1)$: arrivals add 4, service removes 5, and a queue cannot go below zero.

Run it from 6 waiting: the next rounds give 5, 4, 3, 2, 1, 0. At zero, arrivals are handled the same round they arrive, and the queue stays at zero. Without feedback, this system settles politely. Service exceeds arrivals by one each round, so any backlog drains.

Now introduce feedback: say a long queue attracts walk-ups who think the service must be popular. If $q \ge 5$, six people arrive instead of four. Above the threshold, arrivals are 6 and service is 5, so the queue *grows* by one each round — and growing keeps it above the threshold, so the growth continues. Output affects next input: this is **feedback**.

Compare the two starting points, because they now head opposite ways. A queue starting at 4 is below the threshold: it drains 3, 2, 1, 0, exactly as before. A queue starting at 5 is at the threshold: it grows 6, 7, 8, without bound (within the model's world). One extra person in the starting queue flips the long-term fate of the system. That threshold behaviour — two nearby starts, opposite endings — is the signature of feedback, and it is invisible if you only ask about average arrivals and average service.

## Try it

Practice runs both starting queues forward under the feedback rule. Stretch changes the service capacity and asks where the threshold logic breaks.

- **Practice.** With feedback, list the next three queue sizes from 4, and from 5.
- **Stretch.** A second worker raises capacity to six. What happens above the threshold? Find the smallest whole-number capacity that shrinks every positive queue.

For Practice, apply the rule round by round: first check whether the queue at the *start* of the round is at least 5, then let arrivals and service act. For Stretch, arrivals above the threshold are 6, so ask what service capacity must exceed to make the queue fall even there.

## Check your work

**Practice.** From 4: the queue is below the threshold, so 4 arrive and 5 are served, giving 3; then 2; then 1. From 4, the next three queue sizes are 3, 2, 1 — draining, as in the worked example.

From 5: the queue is at the threshold, so 6 arrive and 5 are served, giving 6; then 7; then 8. From 5, the next three are 6, 7, 8 — growing without limit in this model. The single-person difference in the starting queue is the whole story.

**Stretch.** With capacity six, above the threshold arrivals are 6 and service is 6: the queue stays flat. It neither drains nor grows — every round replaces exactly who was served. Below the threshold, arrivals are 4 against service of 6, so queues there still drain to zero.

To shrink *every* positive queue, including those above the threshold, service must strictly exceed the largest arrival flow, which is 6. The smallest whole-number capacity that does this is seven: above the threshold the queue then falls by one each round, crosses back below the threshold, and drains to zero. Capacity six merely freezes the problem; capacity seven solves it. Feedback systems reward asking "what breaks the loop?", not just "what balances it?".

## When the parts hide the whole

Feedback is a loop in time. This closing section shows a cousin effect in a group: behaviour that emerges from a rule, belonging to no single participant.

Three voters rank three candidates A, B, C as follows, best first: A–B–C, B–C–A, and C–A–B. Each ranking is sensible, fixed, and transitive on its own. Now ask the group pairwise majority questions. A against B: the first and third voters prefer A to B, so A beats B, 2–1. B against C: the first and second prefer B, so B beats C, 2–1. C against A: the second and third prefer C, so C beats A, 2–1. Majority preference cycles: A beats B beats C beats A.

No single voter cycles. The cycle is a property of the combination rule, not of any input. This is **emergence**: combining rules produce group behavior no single person shows. It is feedback's static cousin — the whole behaves in ways the parts, examined one at a time, never hint at.

To check a group claim, write how the group result is built and test a tiny case. Three voters and three candidates were enough here to break the assumption that majority preference must be transitive. In systems work, "test a tiny case of the whole, not just of the parts" is the practical form of this chapter's lesson — and it closes Part IV, whose models must next be set to work on questions nobody has posed yet.

---

Previous: [Chapter 29 — Ask What the Data Can Tell You](/homepage/portfolio/tsmt/chapter-29/)

Next: [Part IV checkpoint](/homepage/portfolio/tsmt/part-iv/#part-iv-checkpoint)
