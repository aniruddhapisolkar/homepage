---
title: "2.1 Orthogonal vectors and subspaces"
description: "2.1 Orthogonal vectors and subspaces in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Walk three blocks east and four north. Your distance from the start is five. Squared length comes from the **dot product** $x^Tx=\sum_i x_i^2$. Its square root is written $\|x\|$. Now turn a quarter turn. The new direction $(-4,3)$ has dot product $-12+12=0$ with the old one.

Expand $\|x-y\|^2$. The result $\|x\|^2+\|y\|^2-2x^Ty$ explains the zero. Exactly when the cross term disappears we get the Pythagorean relation. We call such vectors **orthogonal**, including zero by convention.

![Perpendicular steps (3,4) and (-4,3) from the same origin](/homepage/static/images/linear-algebra/2.1.svg)

Two subspaces are orthogonal when every cross pair has zero dot product. Testing basis vectors suffices by linearity. Each row of $A$ has zero dot product with every solution of $Ax=0$. Since their dimensions add to $n$, the row space and nullspace are full orthogonal complements. Apply this to $A^T$ for the output side.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/orthogonal-vectors-and-subspaces/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 4

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1,2,2]$, find the orthogonal complement of the rows.

2. For $A=[1,2,2]$, find the orthogonal complement of the columns.

3. For $A=[1,2,2]$, compute $A^TA$ and compare its nullspace with $N(A)$.

4. For $A=[1,2,2]$, split the all-ones input into a row-space part and a perpendicular part.

5. For $A=[1,1,0;0,1,1]$, find the orthogonal complement of the rows.

6. For $A=[1,1,0;0,1,1]$, find the orthogonal complement of the columns.

7. For $A=[1,1,0;0,1,1]$, compute $A^TA$ and compare its nullspace with $N(A)$.

8. For $A=[1,1,0;0,1,1]$, split the all-ones input into a row-space part and a perpendicular part.

9. For $A=[1,2;2,4;3,6]$, find the orthogonal complement of the rows.

10. For $A=[1,2;2,4;3,6]$, find the orthogonal complement of the columns.

11. For $A=[1,2;2,4;3,6]$, compute $A^TA$ and compare its nullspace with $N(A)$.

12. For $A=[1,2;2,4;3,6]$, split the all-ones input into a row-space part and a perpendicular part.

13. For $A=[1,0,1,0;0,1,0,1]$, find the orthogonal complement of the rows.

14. For $A=[1,0,1,0;0,1,0,1]$, find the orthogonal complement of the columns.

15. For $A=[1,0,1,0;0,1,0,1]$, compute $A^TA$ and compare its nullspace with $N(A)$.

16. For $A=[1,0,1,0;0,1,0,1]$, split the all-ones input into a row-space part and a perpendicular part.

17. Prove $N(A^TA)=N(A)$ using squared length.

18. Can two planes through zero in three dimensions be orthogonal as subspaces?

19. Prove that a subspace meets its orthogonal complement only at zero.

20. Show that equal lengths of $u+v$ and $u-v$ imply orthogonality.

---

Previous: [1.13 Graphs, networks and incidence matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-13/)

Next: [2.2 Projections onto subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-2/)
