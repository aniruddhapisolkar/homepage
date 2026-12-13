---
title: "Chapter 06 — Rebuild a Result From Scratch"
description: "Chapter 6 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part I](/homepage/portfolio/tsmt/part-i/)

## Start here

Forgot how to add 1 to 100? Rebuild the shortcut. First find a fact about how the numbers sit together that you can explain.

## Worked example

Write the sum twice, forwards and backwards, aligned:

$$
\begin{aligned}
S&=1+2+\cdots+99+100,\\
S&=100+99+\cdots+2+1.
\end{aligned}
$$

Each column adds to 101, and there are 100 columns, so $2S=100\cdot101$. Divide by 2: $S=5050$. This avoids pairing within one list, where an odd count leaves a middle term.

For 1 to any positive integer $n$: $n$ columns, each summing to $n+1$, so $S=n(n+1)/2$. This is reasoning from first principles: start from facts you can defend, derive the result, and name what you used.

## Try it

- **Practice.** Sum $4,7,10,13,16$ by pairing a forward list with a reverse list.
- **Stretch.** Show the average of any evenly spaced list equals the average of its first and last terms. Why does even spacing matter?

## Check your work

**Practice.** Each column totals 20. Two copies total $5\cdot20$, so one copy is 50.

**Stretch.** Step in from both ends: the left side gains the spacing, the right side loses the same amount, so each pair sums to the first plus last. Double the sum, divide by twice the count. $1,2,9$ breaks when spacing changes.

---

Previous: [Chapter 05 — Abstract the Rule](/homepage/portfolio/tsmt/chapter-05/)

Next: [Part I checkpoint](/homepage/portfolio/tsmt/part-i/#part-i-checkpoint)
