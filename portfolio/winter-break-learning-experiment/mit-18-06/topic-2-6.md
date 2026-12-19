---
title: "2.6 Determinant formulas and cofactors"
description: "2.6 Determinant formulas and cofactors in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

For $[a,b;c,d]$ elimination gives $a(d-cb/a)=ad-bc$ when $a$ is nonzero. Swapping rows handles a zero first pivot when $c$ is nonzero. A zero first column makes both terms vanish.

In larger matrices select one entry per row and per column. Multiply them and attach a sign. Count pairs of selected column indices that appear in reversed order down the rows. An odd count gives minus. Add these signed products over all choices. A three by three matrix has six choices.

Group choices by the entry in one row. Its **cofactor** $C_{ij}$ is the determinant left after deleting row $i$ and column $j$, multiplied by $(-1)^{i+j}$. Sum $a_{ij}C_{ij}$ along any row or column. For $[0,2,0;1,3,4;2,0,5]$ the first row gives $-2(5-8)=6$.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/determinant-formulas-and-cofactors/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 5

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1,0,2;3,4,0;0,5,6]$, list surviving permutation products with signs.

2. For $A=[1,0,2;3,4,0;0,5,6]$, evaluate by expansion on a sparse row or column.

3. For $A=[1,0,2;3,4,0;0,5,6]$, compute all first-row cofactors and dot them with row two.

4. For $A=[1,0,2;3,4,0;0,5,6]$, replace entry $(1,2)$ by $t$ and solve for singularity.

5. For $A=[0,0,1;2,3,0;4,1,2]$, list surviving permutation products with signs.

6. For $A=[0,0,1;2,3,0;4,1,2]$, evaluate by expansion on a sparse row or column.

7. For $A=[0,0,1;2,3,0;4,1,2]$, compute all first-row cofactors and dot them with row two.

8. For $A=[0,0,1;2,3,0;4,1,2]$, replace entry $(1,2)$ by $t$ and solve for singularity.

9. For $A=[1,1,1;1,2,4;1,3,9]$, list surviving permutation products with signs.

10. For $A=[1,1,1;1,2,4;1,3,9]$, evaluate by expansion on a sparse row or column.

11. For $A=[1,1,1;1,2,4;1,3,9]$, compute all first-row cofactors and dot them with row two.

12. For $A=[1,1,1;1,2,4;1,3,9]$, replace entry $(1,2)$ by $t$ and solve for singularity.

13. For $A=[2,-1,0,0;-1,2,-1,0;0,-1,2,-1;0,0,-1,2]$, list surviving permutation products with signs.

14. For $A=[2,-1,0,0;-1,2,-1,0;0,-1,2,-1;0,0,-1,2]$, evaluate by expansion on a sparse row or column.

15. For $A=[2,-1,0,0;-1,2,-1,0;0,-1,2,-1;0,0,-1,2]$, compute all first-row cofactors and dot them with row two.

16. For $A=[2,-1,0,0;-1,2,-1,0;0,-1,2,-1;0,0,-1,2]$, replace entry $(1,2)$ by $t$ and solve for singularity.

17. Why are cofactors of a row independent of that row?

18. Prove the tridiagonal pattern in problem 13 satisfies $D_n=2D_{n-1}-D_{n-2}$.

19. Evaluate the determinant with rows $(1,x,x^2),(1,y,y^2),(1,z,z^2)$ by factoring.

20. Find the determinant of the permutation reversing $n$ coordinates.

---

Previous: [2.5 Properties of determinants](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-5/)

Next: [2.7 Cramer’s rule, inverse and volume](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-7/)
