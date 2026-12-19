---
title: "1.5 Saving elimination in LU"
description: "1.5 Saving elimination in LU in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Suppose the totals change every day but the coefficients stay fixed. For $A=[2,1;6,5]$ subtract three times row one from row two. The upper triangular result is $U=[2,1;0,2]$. Save the multiplier in $L=[1,0;3,1]$. Multiplying $LU$ adds back exactly what we removed.

To solve $Ax=(5,17)$, call $Ux=y$. Solve $Ly=b$ from the top down. This gives $y_1=5$ and $y_2=17-15=2$. Now work upward through $Ux=y$ to get $x_2=1,x_1=2$. Tomorrow only these two short solves change.

In larger problems store each multiplier below its pivot in a unit lower triangular matrix. If rows move, record their final order in a permutation $P$ and move previously stored multipliers with the rows. Then $PA=LU$ and the first solve uses $Pb$.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/factorization-into-a-lu/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 2

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1,3;2,7]$, find $P,L,U$ and verify the product.

2. For $A=[1,3;2,7]$, solve for a right side of all ones.

3. For $A=[1,3;2,7]$, find the last column of the inverse using the factors.

4. For $A=[1,3;2,7]$, factor the transpose using your result, specifying where the permutation goes.

5. For $A=[0,2;3,4]$, find $P,L,U$ and verify the product.

6. For $A=[0,2;3,4]$, solve for a right side of all ones.

7. For $A=[0,2;3,4]$, find the last column of the inverse using the factors.

8. For $A=[0,2;3,4]$, factor the transpose using your result, specifying where the permutation goes.

9. For $A=[2,1,0;4,4,2;2,3,5]$, find $P,L,U$ and verify the product.

10. For $A=[2,1,0;4,4,2;2,3,5]$, solve for a right side of all ones.

11. For $A=[2,1,0;4,4,2;2,3,5]$, find the last column of the inverse using the factors.

12. For $A=[2,1,0;4,4,2;2,3,5]$, factor the transpose using your result, specifying where the permutation goes.

13. For $A=[1,1,1;2,2,3;3,4,6]$, find $P,L,U$ and verify the product.

14. For $A=[1,1,1;2,2,3;3,4,6]$, solve for a right side of all ones.

15. For $A=[1,1,1;2,2,3;3,4,6]$, find the last column of the inverse using the factors.

16. For $A=[1,1,1;2,2,3;3,4,6]$, factor the transpose using your result, specifying where the permutation goes.

17. Explain the positive sign of stored multipliers.

18. When does $[a,1;2,3]$ have two nonzero pivots without exchanges?

19. Prove uniqueness of unit lower and upper factors for invertible $A$ without swaps.

20. Derive the recurrence for pivots of a tridiagonal matrix with diagonal 2 and neighboring entries $-1$.

---

Previous: [1.4 Products and inverses](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-4/)

Next: [1.6 Transposes, permutations and vector spaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-6/)
