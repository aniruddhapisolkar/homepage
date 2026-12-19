---
title: "1.6 Transposes, permutations and vector spaces"
description: "1.6 Transposes, permutations and vector spaces in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Exchange the first two readings of $(a,b,c)$. The rule has rows $(0,1,0),(1,0,0),(0,0,1)$. Every permutation matrix rearranges unit vectors. Reading its rows as columns reverses the shuffle. This row-column exchange is the **transpose**, so $P^TP=I$.

For any matrix, $(A^T)_{ij}=A_{ji}$. Tracing a row through a product gives $(AB)^T=B^TA^T$. In particular $A^TA$ is symmetric, meaning it equals its transpose.

What collections of readings can we freely mix? Triples with $a+b+c=0$ stay in that set under addition and scaling. They form a **subspace** of real triples. A nonempty subset passes this test if every $su+tv$ stays inside for members $u,v$ and real weights. A total of one fails immediately when we double a reading.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/transposes-permutations-vector-spaces/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 2–3

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $P(a,b,c)=(b,c,a)$, write $P$ and its transpose.

2. For $P(a,b,c)=(b,c,a)$, find the least positive $k$ with $P^k=I$.

3. For $P(a,b,c)=(b,c,a)$, describe the subspace fixed by $P$.

4. For $P(a,b,c)=(b,c,a)$, describe all outputs of $I-P$ by linear equations.

5. For $P(a,b,c)=(c,b,a)$, write $P$ and its transpose.

6. For $P(a,b,c)=(c,b,a)$, find the least positive $k$ with $P^k=I$.

7. For $P(a,b,c)=(c,b,a)$, describe the subspace fixed by $P$.

8. For $P(a,b,c)=(c,b,a)$, describe all outputs of $I-P$ by linear equations.

9. For $P(a,b,c)=(c,a,b)$, write $P$ and its transpose.

10. For $P(a,b,c)=(c,a,b)$, find the least positive $k$ with $P^k=I$.

11. For $P(a,b,c)=(c,a,b)$, describe the subspace fixed by $P$.

12. For $P(a,b,c)=(c,a,b)$, describe all outputs of $I-P$ by linear equations.

13. For $P(a,b,c)=(a,c,b)$, write $P$ and its transpose.

14. For $P(a,b,c)=(a,c,b)$, find the least positive $k$ with $P^k=I$.

15. For $P(a,b,c)=(a,c,b)$, describe the subspace fixed by $P$.

16. For $P(a,b,c)=(a,c,b)$, describe all outputs of $I-P$ by linear equations.

17. Test the union of two distinct lines through zero for closure.

18. Prove intersections of subspaces are subspaces.

19. Split a square matrix into symmetric and skew-symmetric parts.

20. Prove a permutation preserving every vector of total zero in three dimensions must be the identity.

---

Previous: [1.5 Saving elimination in LU](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-5/)

Next: [1.7 Column space and nullspace](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-7/)
