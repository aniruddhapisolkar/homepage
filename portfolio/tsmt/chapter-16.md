---
title: "Chapter 16 — Build an Object or an Algorithm"
description: "Chapter 16 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part II](/homepage/portfolio/tsmt/part-ii/)

## Start here

Chapter 4's table gave two different first moves: for claims that something always holds, start with an arbitrary case; but for claims that something *exists*, build one. This chapter is about the building.

To prove something exists, try to construct it — give an explicit example and check it obeys every requirement. And if you claim a *procedure* always works, you owe a little more: show its steps are correct *and* that it finishes. A procedure that is correct at each step but never ends has not proved anything.

The worked example is mathematics' most famous procedure. It is worth meeting slowly, because its proof contains both jobs: correctness at each step, and guaranteed finishing.

## Worked example

The problem: find $\gcd(48,18)$, the greatest common divisor of 48 and 18 — the largest whole number dividing both.

The procedure, **Euclid's algorithm**, repeatedly replaces a pair of numbers by a smaller pair until one of them becomes 0.

Divide first: $48 = 2\cdot18 + 12$. Now comes the key observation, so pause on it. A number divides both 48 and 18 *exactly when* it divides both 18 and 12. Why? Any common divisor of 48 and 18 divides $48 - 2\cdot18 = 12$, and any common divisor of 18 and 12 divides $2\cdot18 + 12 = 48$. The two pairs have precisely the same common divisors — and therefore the same greatest one.

That observation licenses replacing $(48,18)$ with the smaller pair $(18,12)$, without changing the answer we are hunting. Repeat the move: $(18,12) \to (12,6) \to (6,0)$.

Now the two jobs. *Correctness*: shared divisors stay the same at each step, by the observation above, so the gcd never changes during the process. *Finishing*: the second entry is a nonnegative integer that strictly shrinks at each step — 18, then 12, then 6, then 0 — so it must reach 0, since whole numbers cannot decrease forever (Chapter 8's monovariant, in working clothes).

When the second entry reaches 0, the first entry is the gcd, because any number divides 0, so the divisors of the remaining number are exactly the common divisors. Answer: $\gcd(48,18) = 6$.

Notice the shape of a good algorithm proof, because you will reuse it. State what stays the same at each step (correctness), and state what strictly shrinks in a way that cannot go on forever (finishing). Two short arguments, and the procedure earns trust for every input, not just the one you tried.

## Try it

Practice runs the same procedure on new numbers, and asks you to justify discarding an old number. Stretch asks you to *build* an object with a stated property, in the spirit of "to prove it exists, construct it".

- **Practice.** Use Euclid's algorithm for 84 and 30. Why can 84 be dropped after step one?
- **Stretch.** Given any finite list of positive integers, build a positive integer with remainder 1 mod every list entry $>1$.

"Remainder 1 mod $m$" means: dividing by $m$ leaves 1 over. For Stretch, you need one number that behaves nicely for *every* entry in the list at once. Think about a quantity that each entry divides exactly.

## Check your work

**Practice.** Divide: $84 = 2\cdot30 + 24$, so replace $(84,30)$ with $(30,24)$. Repeat: $30 = 1\cdot24 + 6$, giving $(24,6)$; then $24 = 4\cdot6 + 0$, giving $(6,0)$. So $\gcd(84,30) = 6$.

Why can 84 be dropped after step one? Because of the key observation. The common divisors of 84 and 30 are also common divisors of 30 and $84 - 2\cdot30 = 24$, and conversely. The pair $(30,24)$ has the same common divisors as $(84,30)$, and later steps only use that pair — so 84 has done its work, and keeping it would only slow the procedure down.

**Stretch.** Multiply all the entries in the list together, and add 1. Call the result $N$.

Take any list entry $m > 1$. Since $m$ is one of the factors of the product, $m$ divides the product exactly. So the product leaves remainder 0 on division by $m$, and $N$, being the product plus 1, leaves remainder 1. This works for every entry at once, which is exactly what was required. Entries equal to 1 are excused in the statement: every number leaves remainder 0 upon division by 1, so remainder 1 modulo 1 is impossible — one more reason the problem only asks for entries $>1$.

That last check is part of the construction habit: after building the object, verify it meets *every* requirement, including the awkward corner cases.

---

Previous: [Chapter 15 — Change the Representation](/homepage/portfolio/tsmt/chapter-15/)

Next: [Chapter 17 — Work Backwards From the Goal](/homepage/portfolio/tsmt/chapter-17/)
