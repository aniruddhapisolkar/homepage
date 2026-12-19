---
title: "2.7 Cramer’s rule, inverse and volume"
description: "2.7 Cramer’s rule, inverse and volume in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

The columns $(2,1),(1,3)$ enclose a parallelogram of area five. Replace the first column by $b=(5,5)$. The new signed area is ten. Why does dividing by five give the first weight in the mixture for $b$?

Write $b=x_1a_1+x_2a_2$. Expand the new determinant in its first column. The $x_2$ term repeats column two and disappears. What remains is $x_1\det A$. Thus $x_1=2$ and replacing column two gives $x_2=1$. This is **Cramer’s rule** for any invertible square system.

![Replacing the first edge doubles the area while the second edge stays fixed](/homepage/static/images/linear-algebra/2.7.svg)

Expanding the replacement column also gives the inverse entry $(A^{-1})_{ij}=C_{ji}/\det A$. Notice the reversed indices. For volume take the absolute determinant of the edge columns. Subtract a common starting vertex first. A triangle occupies half its parallelogram and a tetrahedron one sixth of its parallelepiped.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/cramers-rule-inverse-matrix-and-volume/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 5

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[2,-1;1,3],b=(4,9)$, find the simplex volume with vertices zero and the columns.

2. For $A=[2,-1;1,3],b=(4,9)$, compute every replacement determinant.

3. For $A=[2,-1;1,3],b=(4,9)$, solve $Ax=b$ and explain whether ratios work.

4. For $A=[2,-1;1,3],b=(4,9)$, form the transposed cofactor matrix and check its product with $A$.

5. For $A=[1,2;3,6],b=(2,6)$, find the simplex volume with vertices zero and the columns.

6. For $A=[1,2;3,6],b=(2,6)$, compute every replacement determinant.

7. For $A=[1,2;3,6],b=(2,6)$, solve $Ax=b$ and explain whether ratios work.

8. For $A=[1,2;3,6],b=(2,6)$, form the transposed cofactor matrix and check its product with $A$.

9. For $A=[1,0,2;2,1,0;0,1,1],b=(1,3,2)$, find the simplex volume with vertices zero and the columns.

10. For $A=[1,0,2;2,1,0;0,1,1],b=(1,3,2)$, compute every replacement determinant.

11. For $A=[1,0,2;2,1,0;0,1,1],b=(1,3,2)$, solve $Ax=b$ and explain whether ratios work.

12. For $A=[1,0,2;2,1,0;0,1,1],b=(1,3,2)$, form the transposed cofactor matrix and check its product with $A$.

13. For $A=[0,1,2;1,0,1;2,1,0],b=(2,1,4)$, find the simplex volume with vertices zero and the columns.

14. For $A=[0,1,2;1,0,1;2,1,0],b=(2,1,4)$, compute every replacement determinant.

15. For $A=[0,1,2;1,0,1;2,1,0],b=(2,1,4)$, solve $Ax=b$ and explain whether ratios work.

16. For $A=[0,1,2;1,0,1;2,1,0],b=(2,1,4)$, form the transposed cofactor matrix and check its product with $A$.

17. Find the area of the triangle $(1,2),(4,4),(2,6)$.

18. Prove the cofactor product identity even when $A$ is singular.

19. Explain why rank at most $n-2$ kills all cofactors of an $n$ by $n$ matrix.

20. How does scaling every edge of a tetrahedron by three change volume and inverse edge matrix?

---

Previous: [2.6 Determinant formulas and cofactors](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-6/)

Next: [2.8 Eigenvalues and eigenvectors](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-8/)
