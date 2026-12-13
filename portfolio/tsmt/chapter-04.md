---
title: "Chapter 04 — Write a Proof Someone Can Check"
description: "Chapter 4 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part I](/homepage/portfolio/tsmt/part-i/)

## Start here

$7+9$ is even. So is $11+13$. Examples suggest a rule. A **proof** shows why it holds for every allowed pair.

## Worked example

Prove: two odd integers always add to an even integer. Take any odd $a$ and $b$. By definition $a=2j+1$ and $b=2k+1$ for some integers $j,k$. Then

$$a+b=2(j+k+1).$$

The bracket is an integer, so the sum is even. It works because $a,b$ stand for *any* two odd integers. Writing the sum in the form the definition asks for finishes the proof.

| Goal | First move |
|---|---|
| Show a rule always holds | Start with an arbitrary allowed case; use only the assumptions. |
| Show something exists | Build one; check every requirement. |
| Show something is impossible | Assume it exists; find a contradiction. |
| Disprove a rule | Give one allowed case where it fails. |

## Try it

- **Practice.** Prove the product of two odd integers is odd. Why does the last step hold?
- **Stretch.** Prove $\sqrt{2}$ is irrational. Use Chapter [3](/homepage/portfolio/tsmt/chapter-03/): assume $\sqrt{2}=a/b$ in lowest terms.

## Check your work

**Practice.** $(2j+1)(2k+1)=2(2jk+j+k)+1$. The bracket is an integer, so the product is odd.

**Stretch.** Squaring gives $a^2=2b^2$, so $a$ is even. Write $a=2k$; then $b^2=2k^2$, so $b$ is even too. Both even contradicts lowest terms.

---

Previous: [Chapter 03 — Follow the Logic](/homepage/portfolio/tsmt/chapter-03/)

Next: [Chapter 05 — Abstract the Rule](/homepage/portfolio/tsmt/chapter-05/)
