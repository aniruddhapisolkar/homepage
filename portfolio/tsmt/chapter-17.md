---
title: "Chapter 17 — Work Backwards From the Goal"
description: "Chapter 17 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Most chapters in this part begin at the problem and move forwards: read the shape, apply a move, see what follows. This final chapter of Part II teaches the reverse direction. Sometimes the goal itself tells you where to start.

Try a warm-up first. Prove that $x^2 - 6x + 9 \ge 0$ for every real number $x$.

A square of a real number is always $\ge 0$ — that is your one reliable fact here. So ask, backwards from the goal: can you match the expression with a square? Expand $(x-3)^2$ and you get $x^2 - 6x + 9$ exactly. The expression *is* a square, hence nonnegative. Done.

Notice the order of thought. We did not begin by manipulating the left side blindly. We asked what kind of object would guarantee the goal, namely a square, and then hunted for it. That backwards question — "what would be enough to prove this?" — is the chapter's tool.

## Worked example

Now a slightly less obvious goal: prove $a^2 + b^2 \ge 2ab$ for real numbers $a$ and $b$.

Work backwards, slowly. What would guarantee this inequality? If we could show that $a^2 + b^2 - 2ab \ge 0$, then adding $2ab$ to both sides would give the goal. And what would guarantee *that*? If $a^2 + b^2 - 2ab$ were a square, exactly as in the warm-up, since squares are nonnegative.

So hunt for the missing square. The expression $a^2 - 2ab + b^2$ has the shape of a square with outer terms $a^2$ and $b^2$ — try $(a-b)^2$. Expanding: $(a-b)^2 = a^2 - 2ab + b^2$. It matches.

Now — and this matters — write the proof forwards, from the square to the goal, so the reader meets each step in the order it logically depends on the previous one:

$$(a-b)^2 \ge 0 \quad\Longrightarrow\quad a^2+b^2-2ab \ge 0 \quad\Longrightarrow\quad a^2+b^2 \ge 2ab.$$

An **auxiliary object** is anything you introduce along the way to make a proof work, like this square, or an extra line in a diagram, or a helpful new variable. You invented $(a-b)^2$; it was not in the problem. That freedom is normal and powerful, provided the final proof checks the object honestly: expand it, verify the match, derive the goal.

One caution while working backwards: check each step is strong enough to reach the goal. It is easy to walk backwards into a statement that is true but too weak to imply what you need, or into a step that needs a restriction — dividing by something that might be zero, for instance — that the goal does not supply. Backwards thinking finds the path; forwards writing proves it. Solid proofs use both directions, in that order.

## Try it

For Practice, use the warm-up's move: find the square hiding in the expression, allowing an extra constant term at the end. For Stretch, the hint points at a square built from the difference $a-b$; ask what equality in the goal would mean for that square.

- **Practice.** Prove $x^2+4x+5\ge1$ for all real $x$.
- **Stretch.** Prove $ab\le25$ when $a+b=10$, and say exactly when equality holds. Hint: a square in the difference.

## Check your work

**Practice.** Work backwards from the goal: the expression $x^2+4x+5$ should be a square plus something harmless. The terms $x^2 + 4x$ suggest $(x+2)^2 = x^2 + 4x + 4$. So rewrite the expression as $(x+2)^2 + 1$. A square is $\ge 0$, so $(x+2)^2 + 1 \ge 1$, as required:

$$x^2+4x+5=(x+2)^2+1\ge1.$$

The extra $+1$ is exactly the slack between the square and our expression, which is why the bound is 1 and not 0.

**Stretch.** Start from the square in the difference. Compute $(a+b)^2 - 4ab$ and simplify: it equals $(a-b)^2$. You can verify this by expanding both sides; they agree.

Since a square is $\ge 0$, we have $(a+b)^2 - 4ab \ge 0$, so $4ab \le (a+b)^2$. With $a+b = 10$, that gives $4ab \le 100$, hence $ab \le 25$.

Equality holds exactly when the square is 0, which happens exactly when $a - b = 0$, that is, $a = b$. Combined with $a + b = 10$, equality requires $a = b = 5$. And indeed $5 \cdot 5 = 25$ checks out in the original condition.

Notice how both solutions were found backwards — "what square would guarantee this?" — and written forwards. That two-direction habit closes Part II. You now have eleven places to look for a first move. Part III will combine them, and ask you to justify not just an answer, but that it is the *best* answer, and to build arguments that survive being generalised.

---

Previous: [Chapter 16 — Build an Object or an Algorithm](/homepage/portfolio/tsmt/chapter-16/)

Next: [Part II checkpoint](/homepage/portfolio/tsmt/part-ii/#part-ii-checkpoint)
