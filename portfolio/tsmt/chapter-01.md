---
title: "Chapter 01 — Spot the Structure"
description: "Chapter 1 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part I](/homepage/portfolio/tsmt/part-i/)

## Start here

This is the first chapter, so we begin with the habit that runs through the whole guide. Many problems look different on the surface, but have the same shape underneath. Learning to see that shape is our first skill.

Try this small one yourself first, on paper. Stack 3 boxes on each of 4 shelves. How many boxes are there in all?

Now change only the story, not the numbers. Mark 3 squares in each of 4 rows. How many marks are there?

Both answers are 12, of course. That is a reassuring check, but it is not yet the point. Notice what made the answers match. In the first story there were 4 groups (the shelves) with 3 things in each group (the boxes). In the second story there were also 4 groups (the rows) with 3 things in each (the marks).

The shelves and the rows play the same role, and so do the boxes and the marks. The stories changed, but the arrangement underneath them did not. That arrangement — what stays the same when the story changes — is the **structure**.

Keep that word in mind. For the rest of this guide, "spot the structure" will often mean exactly this: ignore the names for a moment, and ask what pattern is really there.

## Worked example

Now let us use the same habit on a slightly less obvious pair of stories. Read the first one and try to answer before reading on.

Ana beat Bo at chess, and Bo beat Cam. Did Ana necessarily beat Cam?

Take a moment. It is tempting to say yes, because the names line up in a chain: Ana, then Bo, then Cam. But "beat at chess" does not force a chain. Ana beat Bo, and Bo beat Cam, yet in a third game Cam could have beaten Ana. Nobody's result is ruled out. So the answer is: not necessarily.

Now keep the same three names and the same chain, but change the story in one place. This time, suppose Ana, Bo, and Cam all finished one race, with no ties, and we say Ana "finished ahead of" Bo and Bo "finished ahead of" Cam.

In this race story, the conclusion is forced. Because one race gives a single ordering of the three finishers, if Bo is behind Ana and Cam is behind Bo, then Cam must also be behind Ana. So Ana finished ahead of Cam.

Put the two stories side by side on paper, and they look the same:

- $A$ beats $B$, and $B$ beats $C$. Does $A$ beat $C$?
- $A$ is ahead of $B$, and $B$ is ahead of $C$. Is $A$ ahead of $C$?

The first answer was "not necessarily". The second answer was "yes". Same shape on paper, different answers. So the shape on paper cannot be the whole story. Something in the meaning changed the result.

What changed is the rule each story obeys. In the race, there is a rule:

> If A is ahead of B and B is ahead of C, then A is ahead of C.

We call that rule **transitivity**. It says the relation carries across a chain.

In chess, "beat" has no such rule. Winning a game tells you nothing that must carry to a third game between different people.

This is why structure matters in mathematics, and not just in puzzles. A useful analogy — a comparison between two stories — must preserve the rules your reasoning actually needs. If your argument depends on transitivity, then a story without transitivity is a bad analogy, even if it looks similar. If your argument never uses that rule, the difference may not matter at all.

So the habit from the boxes and shelves now has a second part: when two situations look alike, ask which rules carry over, and which do not. That question will save you from many false shortcuts later.

## Try it

Try these before reading the checks below. Write your answers down, even if you are unsure. Comparing your words with the check is where the learning happens.

- **Practice.** Three towns lie on one road in the order A, B, C. A to B is 5 km and B to C is 7 km. Can you conclude A to C is 12 km if the distances now come from the shortest routes in a road network?
- **Stretch.** Find a relation from your own life that is transitive and one that fails. For the second, give three specific objects and show where the chain breaks.

For Practice, pause on the phrase "shortest routes". The roads between the towns are one route from A to C, through B. Is that necessarily the *shortest* route? Hold that thought, then check.

## Check your work

**Practice.** The route through B is 5 + 7 = 12 km, so the shortest route from A to C is at most 12 km. But it need not be exactly 12 km. A direct 9 km road from A to C, for example, would make the shortest route 9 km. The chain A → B → C gives you an upper bound, not the exact distance, because "shortest route" is not the same relation as "distance along this one road".

**Stretch.** Take "is older than". It is transitive because it follows the order of birth dates: if Ana was born before Bo, and Bo was born before Cam, then Ana was surely born before Cam. No third case can break that chain.

For a relation that fails, "is within 2 km of" works well. Place three stops at 0, 1.5, and 3 km on a line. The stop at 0 is within 2 km of the stop at 1.5, and the stop at 1.5 is within 2 km of the stop at 3. But the stop at 0 is 3 km from the stop at 3, so it is *not* within 2 km of it. The chain $A$ to $B$ to $C$ holds at each step, yet $A$ to $C$ fails. That is exactly where transitivity breaks.

Notice how both answers put the structure first: in Practice, which rule does "shortest route" obey? In Stretch, which relations carry across a chain, and which do not?

---

Previous: [Orientation](/homepage/portfolio/tsmt/orientation/)

Next: [Chapter 02 — Make Definitions Precise](/homepage/portfolio/tsmt/chapter-02/)
