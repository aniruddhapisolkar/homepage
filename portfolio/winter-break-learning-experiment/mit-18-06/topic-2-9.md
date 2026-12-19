---
title: "2.9 Diagonalization and powers"
description: "2.9 Diagonalization and powers in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

How can we apply $A=[2,1;1,2]$ fifty times? Its eigenvectors $u=(1,1)$ and $v=(1,-1)$ get multiplied by 3 and 1. Split $(1,0)$ as $(u+v)/2$. After fifty steps the result is $(3^{50}u+v)/2$.

Put independent eigenvectors into the columns of $S$ and matching eigenvalues on the diagonal of $D$. Then $AS=SD$. If the vectors fill a basis, $A=SDS^{-1}$. Read this as finding coordinates, scaling them, then returning to ordinary coordinates.

In a product the middle $S^{-1}S$ cancels. Thus $A^k=SD^kS^{-1}$ and only the diagonal numbers need powers. Check that you have enough eigenvectors before inverting $S$. For $[1,1;0,1]$ there is just one direction and the upper right entry grows to $k$ by repeated addition.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/diagonalization-and-powers-of-a/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 6

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[2,3;0,-1]$, diagonalize if possible and justify any failure.

2. For $A=[2,3;0,-1]$, find $A^k$ for positive integers $k$.

3. For $A=[2,3;0,-1]$, classify initial vectors whose iterates converge.

4. For $A=[2,3;0,-1]$, find all fixed vectors of $A^2$.

5. For $A=[0,1;1,0]$, diagonalize if possible and justify any failure.

6. For $A=[0,1;1,0]$, find $A^k$ for positive integers $k$.

7. For $A=[0,1;1,0]$, classify initial vectors whose iterates converge.

8. For $A=[0,1;1,0]$, find all fixed vectors of $A^2$.

9. For $A=[1,2;0,1]$, diagonalize if possible and justify any failure.

10. For $A=[1,2;0,1]$, find $A^k$ for positive integers $k$.

11. For $A=[1,2;0,1]$, classify initial vectors whose iterates converge.

12. For $A=[1,2;0,1]$, find all fixed vectors of $A^2$.

13. For $A=[0.6,0.2;0.2,0.6]$, diagonalize if possible and justify any failure.

14. For $A=[0.6,0.2;0.2,0.6]$, find $A^k$ for positive integers $k$.

15. For $A=[0.6,0.2;0.2,0.6]$, classify initial vectors whose iterates converge.

16. For $A=[0.6,0.2;0.2,0.6]$, find all fixed vectors of $A^2$.

17. Prove that distinct eigenvalues suffice for diagonalization in dimension two.

18. Compute the hundredth Fibonacci number as an exact expression using $[1,1;1,0]$ and $F_0=0,F_1=1$.

19. Show that every projector is diagonalizable using its range and kernel.

20. For diagonalizable $A$ prove $A^k$ tends to zero exactly when all eigenvalues have magnitude below one.

---

Previous: [2.8 Eigenvalues and eigenvectors](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-8/)

Next: [2.10 Differential equations and the matrix exponential](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-10/)
