---
title: "Chapter 03 — Follow the Logic"
description: "Chapter 3 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part I](/homepage/portfolio/tsmt/part-i/)

## Start here

Chapter 2 gave us precise definitions. Now we need to use them in careful sentences. Many mistakes in mathematics are not arithmetic mistakes. They are logic mistakes: saying a little more, or a little less, than we meant.

Begin with a familiar sentence, and read it slowly:

> If a number is divisible by 4, then it is even.

This says what follows when the first part is true. Whenever the first part — "divisible by 4" — holds, the second part — "even" — must hold too. That is what "if $P$, then $Q$" claims.

Now swap the two parts around:

> If a number is even, then it is divisible by 4.

That swapped sentence is called the **converse**. It is a different claim, and here it is false. The number 6 is even, but 6 is not divisible by 4 — dividing 6 by 4 leaves a remainder. One example like 6 is enough to show the converse fails.

So keep the two directions apart. Proving "if $P$, then $Q$" does not prove "if $Q$, then $P$". They need separate arguments, unless you can show they say the same thing by another route — which is where the contrapositive, below, will help.

## Worked example

Logic also hides inside ordinary words like "every" and "some". Small changes in word order can change what is being claimed, so let us slow down on one example.

Consider this claim:

> Every player scored in at least one game.

What would disprove it? A single player who scored in no game at all. If such a player exists, then "every player" is false. If no such player exists — if literally every player scored somewhere — the claim is true.

Word order matters just as much. Compare these two claims, which sound alike but are not:

- "Every player scored in some game": each player may have a different game. Ana might score in game 1, Bo in game 2. The claim allows that.
- "Some game had every player score": now one single game must work for all the players at once.

To feel the difference, picture just two players and two games. Ana scores only in game 1. Bo scores only in game 2. Everyone scored somewhere, so the first claim is true. But no game had both of them scoring, so the second claim is false. Same players, same games, different claims.

There is one more useful way to say an "if … then …" claim. For a statement "if $P$, then $Q$", you can also prove its **contrapositive**: assume $Q$ is false, and show that $P$ must be false too.

Return to our opening sentence: "If a number is divisible by 4, then it is even." Its contrapositive is: "If a number is not even, then it is not divisible by 4." These two sentences say the same thing, just from the other end. If a number is not even, it certainly cannot be a multiple of 4, since every multiple of 4 is even. So proving the contrapositive proves the original claim. It is the same rule, said the other way around.

Why bother? Because sometimes the contrapositive is easier to prove. Assuming the conclusion is false often gives you something concrete to work with. You will use that trick in the practice problems, and again in Chapter 4 when we prove that the square root of 2 is irrational.

## Try it

Take these one at a time. For Practice, say your negation out loud in a complete sentence before you check it. For Stretch, start exactly where the hint tells you: assume the conclusion is false, and see what that forces.

- **Practice.** Negate "Some student solved every problem." What evidence would show your negation is true?
- **Stretch.** Show: if $n^2$ is even, then $n$ is even. Use the contrapositive. Start with an odd $n=2k+1$.

For Practice, notice the words "some" and "every" are doing heavy work, just as in the worked example. Whose solving are we talking about, and how many problems must that student have solved?

For Stretch, the contrapositive of "if $n^2$ is even, then $n$ is even" is "if $n$ is odd, then $n^2$ is odd". So assume $n$ is odd, write $n = 2k+1$, and square it. See whether the result has the form of an odd number.

## Check your work

**Practice.** The negation of "Some student solved every problem" is: "Every student missed at least one problem." In other words, there is no student who solved them all. Evidence for this would be to check students one by one and find, for each student, at least one problem they missed. The students may miss *different* problems — that is allowed, and it is exactly the "every … some" pattern from the worked example.

**Stretch.** Here is the contrapositive argument in full. Suppose $n$ is odd, so $n = 2k+1$ for some integer $k$. Then

$$n^2 = (2k+1)^2 = 2(2k^2+2k)+1,$$

which is odd, because it is twice an integer plus 1. So an odd $n$ always gives an odd square. Therefore an even square cannot come from an odd $n$; if $n^2$ is even, then $n$ must be even. That proves the original claim, by way of its contrapositive.

Notice both solutions pause on what the words claim before arguing. That pause is the skill. Accurate logic is what lets a proof in the next chapter carry weight.

---

Previous: [Chapter 02 — Make Definitions Precise](/homepage/portfolio/tsmt/chapter-02/)

Next: [Chapter 04 — Write a Proof Someone Can Check](/homepage/portfolio/tsmt/chapter-04/)
