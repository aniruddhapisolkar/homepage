---
title: "2.8 Eigenvalues and eigenvectors"
description: "2.8 Eigenvalues and eigenvectors in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Exchange the coordinates of every point in a plane. Most arrows change direction. But $(1,1)$ stays put and $(1,-1)$ flips. Both stay on their original lines. A nonzero vector satisfying $Av=\lambda v$ is an **eigenvector**. The multiplier $\lambda$ is its eigenvalue, here 1 or $-1$.

Move everything to one side. We want $(A-\lambda I)v=0$ to have more than the zero answer. That requires a missing pivot. For the swap matrix the determinant is $\lambda^2-1$, so the two directions above account for all possibilities.

![Swapping coordinates fixes the rising diagonal and reverses the falling one](/homepage/static/images/linear-algebra/2.8.svg)

For each root solve the nullspace problem separately. Keep every independent direction you find. A repeated root may give fewer directions than its multiplicity. Check your roots with their sum, the trace (sum of diagonal entries), and their product, the determinant, counting repetitions.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/eigenvalues-and-eigenvectors/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 6

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[2,1;1,2]$, find the characteristic polynomial and its roots over the complex numbers.

2. For $A=[2,1;1,2]$, find bases for the eigenspaces.

3. For $A=[2,1;1,2]$, check trace and determinant and count independent real eigenvectors.

4. For $A=[2,1;1,2]$, predict the eigenvalues of $A^2-2A$ and test for extra eigenvectors.

5. For $A=[3,1;0,3]$, find the characteristic polynomial and its roots over the complex numbers.

6. For $A=[3,1;0,3]$, find bases for the eigenspaces.

7. For $A=[3,1;0,3]$, check trace and determinant and count independent real eigenvectors.

8. For $A=[3,1;0,3]$, predict the eigenvalues of $A^2-2A$ and test for extra eigenvectors.

9. For $A=[1,2,3;0,0,4;0,0,-1]$, find the characteristic polynomial and its roots over the complex numbers.

10. For $A=[1,2,3;0,0,4;0,0,-1]$, find bases for the eigenspaces.

11. For $A=[1,2,3;0,0,4;0,0,-1]$, check trace and determinant and count independent real eigenvectors.

12. For $A=[1,2,3;0,0,4;0,0,-1]$, predict the eigenvalues of $A^2-2A$ and test for extra eigenvectors.

13. For $A=[0,-1;1,0]$, find the characteristic polynomial and its roots over the complex numbers.

14. For $A=[0,-1;1,0]$, find bases for the eigenspaces.

15. For $A=[0,-1;1,0]$, check trace and determinant and count independent real eigenvectors.

16. For $A=[0,-1;1,0]$, predict the eigenvalues of $A^2-2A$ and test for extra eigenvectors.

17. Why is zero excluded as an eigenvector but allowed as an eigenvalue?

18. Prove that eigenvectors for distinct eigenvalues are independent for a pair.

19. Show that $A$ and $A^T$ have the same characteristic polynomial.

20. Construct a nonzero matrix whose only eigenvalue is zero.

---

Previous: [2.7 Cramer’s rule, inverse and volume](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-7/)

Next: [2.9 Diagonalization and powers](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-9/)
