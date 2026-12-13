---
title: "Chapter 35 — Decide What to Work On Next"
description: "Chapter 35 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part V](/homepage/portfolio/tsmt/part-v/)

## Start here

The earlier chapters of this part taught you to start questions, test their boundaries, run experiments, and invent variants. One situation remains, and it is the one independent workers meet most often: being stuck, with no instructions for unsticking yourself.

Stuck for 30 minutes? "I am stuck" helps little. It describes a feeling, not a situation, and feelings do not suggest next actions. Contrast it with a sentence you have probably written at some point:

> "I can build a case reaching 12, but I have no upper bound."

That sentence tells you what to do next. You own a construction; you lack a bound. So your next action is to hunt for a bound — an invariant, a counting argument, an extremal choice — rather than building more cases. This chapter is about turning stuckness into sentences like that, and then acting on them.

## Worked example

How many squares can a knight visit on a $3\times3$ board without revisiting any square? A knight moves in an L: two squares in one direction, one to the side. You try a few paths by hand and find one visiting six squares. Before searching at random for longer paths, stop and list the moves completely. Structure first, search second.

Look at the board with fresh eyes. The centre square is isolated: every knight move from near the centre would land off a $3\times3$ board, and no knight move from any outer square lands on the centre either. Each noncentral square has exactly two legal moves. Following those forced moves around the outside gives a single cycle:

$$(1,1),(2,3),(3,1),(1,2),(3,3),(2,1),(1,3),(3,2),(1,1).$$

Read the cycle slowly. Starting at $(1,1)$, each step is a legal knight move to the next listed square, no square repeats, and after eight distinct squares the cycle returns to its start. Stopping before the return gives a path through eight distinct squares.

Now the two halves of a finished answer are both visible. The construction: the cycle above, truncated, visits eight squares. The upper bound: no path can include the centre, since nothing reaches it, so any path uses only the eight outer squares. Eight is therefore the maximum — a failed random search became a structural question ("which positions connect at all?"), and the structure answered both halves at once.

The habit this example leaves behind is bookkeeping. Keep a short log: the precise claim, what you checked, the first gap, and one action that could close it. "Claim: maximum is 8. Checked: path of 6 by trial. Gap: no bound above 6, and no idea whether 7 or 8 is possible. Action: list every legal move from every square." That log entry converts half an hour of frustration into a directed next step — in this case, listing moves, which revealed the isolated centre and the forced cycle immediately.

One more piece of log discipline: if you find a mistake, say which conclusions depended on it and revisit those. A wrong list of moves invalidates the bound built on it; a wrong arithmetic step invalidates only its own line. Recording dependencies is what lets you repair a proof surgically instead of discarding the whole attempt.

## Try it

Practice compresses the worked example's answer into the two sentences a log entry would need. Stretch changes the board, and asks for a property every move preserves or changes *before* any searching.

- **Practice.** Write the knight problem's upper bound in one sentence, and its construction in another.
- **Stretch.** What changes on a $3\times4$ board? Before searching, find a property every knight move preserves or changes. State what it proves and what stays open.

For Practice, the bound should name the unreachable square and why unreachability caps every path. For Stretch, colour the board like a chessboard and ask what a knight move does to the colour of its landing square.

## Check your work

**Practice.** Upper bound, in one sentence: no knight move reaches the centre square of a $3\times3$ board, so any path without revisiting uses only the eight outer squares, and visits at most eight squares.

Construction, in another sentence: following the forced moves around the outside,

$$(1,1),(2,3),(3,1),(1,2),(3,3),(2,1),(1,3),(3,2),$$

visits all eight outer squares in a legal knight path. Bound and construction meet at eight, so eight is the maximum — the certificate shape from Chapter 20, arrived at by bookkeeping.

**Stretch.** Colour the $3\times4$ board in chessboard colours. Every knight move changes the colour: a knight moves two squares in one direction and one in the other, so the sum of its coordinates changes by an odd number, and odd changes flip the parity — the colour. Colour therefore alternates at every step of any path.

It follows that the colour counts along any path differ by at most 1: you cannot visit two more squares of one colour than of the other, since the colours strictly alternate. This $3\times4$ board has six squares of each colour, so colouring alone allows a full path visiting all twelve. The invariant rules out nothing here — and noticing *that* is the point of the exercise.

What stays open: you still need a construction of a full path, or a stronger block than colouring. The log entry writes itself: "Claim checked: colour counts differ by at most 1 on any path. Gap: no construction yet, no stronger invariant. Action: try to build a path of length 12 by hand, or look for a second property — perhaps about corners or edges — that every move must respect." Naming the gap that precisely is not a consolation prize. In independent work, it is most of the job.

That completes the guide. You began by spotting structure in boxes and shelves; you end by deciding, on your own, what to prove, what to test, and what to do next when the way forward is unclear. The questions in Part V do not expire when the chapter does — the Part V checkpoint is an invitation to keep going, with a logbook.

---

Previous: [Chapter 34 — Invent a Problem Worth Solving](/homepage/portfolio/tsmt/chapter-34/)

Next: [Part V checkpoint](/homepage/portfolio/tsmt/part-v/#part-v-checkpoint)
