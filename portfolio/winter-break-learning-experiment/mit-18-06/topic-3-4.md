---
title: "3.4 Similar matrices and Jordan form"
description: "3.4 Similar matrices and Jordan form in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

Imagine describing the same motion on a tilted grid. If columns of $S$ are the new grid directions, coordinates $c$ mean the physical vector $Sc$. Apply $A$ and convert back. The new rule is $B=S^{-1}AS$. We call these matrices **similar**. They share eigenvalues since $Av=\lambda v$ becomes $B(S^{-1}v)=\lambda S^{-1}v$.

What if the grid cannot be made entirely of eigenvectors? For $A=[2,1;0,2]$ only multiples of $e_1$ work. But $(A-2I)e_2=e_1$. This second vector feeds the first. Together they form a chain, represented by a **Jordan block** with a one above the diagonal.

Write $A=2I+N$. Since $N^2=0$, expansion gives $A^k=2^kI+k2^{k-1}N$ for $k\ge1$. Longer chains produce larger blocks. Over the complex numbers every square matrix has a basis of such chains. The nullity of $A-\lambda I$ counts blocks for that root, while successive nullity increases for higher powers count blocks reaching each length.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/similar-matrices-and-jordan-form/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 6, 8

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[3,2;0,3]$, find each eigenvalue and its geometric and algebraic multiplicities.

2. For $A=[3,2;0,3]$, use nullities of powers to predict block sizes.

3. For $A=[3,2;0,3]$, construct $S$ and check $AS=SJ$ for Jordan form $J$.

4. For $A=[3,2;0,3]$, compute $A^k$ for positive $k$ using the blocks.

5. For $A=[2,1,0;0,2,1;0,0,2]$, find each eigenvalue and its geometric and algebraic multiplicities.

6. For $A=[2,1,0;0,2,1;0,0,2]$, use nullities of powers to predict block sizes.

7. For $A=[2,1,0;0,2,1;0,0,2]$, construct $S$ and check $AS=SJ$ for Jordan form $J$.

8. For $A=[2,1,0;0,2,1;0,0,2]$, compute $A^k$ for positive $k$ using the blocks.

9. For $A=[1,1,1;0,1,0;0,0,1]$, find each eigenvalue and its geometric and algebraic multiplicities.

10. For $A=[1,1,1;0,1,0;0,0,1]$, use nullities of powers to predict block sizes.

11. For $A=[1,1,1;0,1,0;0,0,1]$, construct $S$ and check $AS=SJ$ for Jordan form $J$.

12. For $A=[1,1,1;0,1,0;0,0,1]$, compute $A^k$ for positive $k$ using the blocks.

13. For $A=[3,1,0;0,3,0;0,0,2]$, find each eigenvalue and its geometric and algebraic multiplicities.

14. For $A=[3,1,0;0,3,0;0,0,2]$, use nullities of powers to predict block sizes.

15. For $A=[3,1,0;0,3,0;0,0,2]$, construct $S$ and check $AS=SJ$ for Jordan form $J$.

16. For $A=[3,1,0;0,3,0;0,0,2]$, compute $A^k$ for positive $k$ using the blocks.

17. Show that similarity preserves rank of every polynomial in the matrix.

18. Give two nonsimilar matrices with equal trace and determinant in dimension two.

19. Determine block sizes for a nilpotent matrix with successive nullities 3, 5, 6, 6.

20. Prove a diagonalizable nilpotent matrix must vanish.

---

Previous: [3.3 Positive definite matrices and minima](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-3/)

Next: [3.5 Singular value decomposition](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-5/)
