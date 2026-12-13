---
title: "Chapter 11 — Look at the Smallest or Largest Case"
description: "Chapter 11 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Induction, in Chapter 10, reaches every case by climbing one step at a time. This chapter looks at the opposite end of a problem: instead of the *next* case, consider the *extreme* case, where the useful information often hides.

Start with something almost too simple. In a finite group of people, pick a shortest person. By definition, nobody in the group is shorter.

That sounds trivial, and it is — as a fact. But in hard problems, an extreme choice often gives you an inequality, a contradiction, or a ruled-out move *before* any calculation begins. The rest of this chapter is about choosing extremes on purpose.

## Worked example

Here is a small scene that shows the move. People stand in a row, and each person claims that someone beside them is taller.

Pick a tallest person in the row. Such a person exists, because the row is finite. Neither neighbour can be taller than this person — that is what "tallest" means. So this person's claim cannot be true. Therefore the claims cannot *all* be true: at least one person is wrong.

Notice what we did not do. We did not examine every claim, or compare every pair of neighbours. We chose one extreme person, and the definition of "tallest" settled the question at a stroke. Ties are fine here: if two people share the greatest height, either one works, because the claim needs someone *strictly* taller, and nobody is strictly taller than a tallest person.

This is the **extremal principle**: choose what to maximise or minimise, check that an extreme exists, then ask what would break its defining property.

That middle step — checking an extreme exists — is where honesty matters. Finite, nonempty sets of numbers always have a largest and a smallest member. Infinite sets need care: the list $1, 1/2, 1/3, \dots$ has no smallest member, since the terms keep getting smaller without ever reaching a minimum. In such cases, "pick the smallest" is not available, and arguments that need it must be repaired or replaced.

When a problem mentions a finite collection — players, points, claims, configurations — and asks you to prove something must happen, or cannot all happen, pausing to ask "what would the extreme case look like?" is often the fastest way in.

## Try it

For Practice, think about the *counts* of matches each player played, not about the players themselves. The extremes will be the largest count and the smallest count. For Stretch, look at distances between points on a line, and ask where a closest pair can sit.

- **Practice.** At a tournament each player played a different positive number of matches; each pair played at most once. Show this is impossible with at least two players.
- **Stretch.** A finite set of distinct integer points on a line has at least two points. Prove some pair of neighboring points has the smallest distance of any pair.

## Check your work

**Practice.** Suppose there are $n$ players, with $n \ge 2$, and every player played a different positive number of matches. Look at the extremes.

With $n$ players and each pair playing at most once, no player can have played more than $n-1$ matches — there are only $n-1$ other players. So every count lies between 1 and $n-1$ inclusive. That offers only $n-1$ different positive counts, but we need $n$ different ones, one per player. Impossible already.

The same contradiction seen from the other extreme is also instructive. The player with the smallest count has a positive count, so it is at least 1. The other $n-1$ players all have larger, distinct counts, so they need the values at least 2, 3, up to $n$. In particular the largest count is at least $n$. But we just argued no count can exceed $n-1$. Either way, the extreme counts collide, and the situation cannot occur.

**Stretch.** Among all pairs of points, choose a pair with the smallest distance. We claim this closest pair consists of neighbouring points — no other point of the set lies between them. For if a third point lay between them on the line, its distance to each end of the pair would be smaller than the pair's distance. That contradicts the choice of the pair as closest. So the closest pair must be neighbours, with nothing between them.

Notice the shape shared by both solutions. Choose an extreme — largest count, closest pair. Let its definition forbid the thing you are trying to rule out. The extremal principle turns a global question into a local one, at the extreme.

---

Previous: [Chapter 10 — Prove a Pattern by Induction](/homepage/portfolio/tsmt/chapter-10/)

Next: [Chapter 12 — Count the Same Objects Two Ways](/homepage/portfolio/tsmt/chapter-12/)
