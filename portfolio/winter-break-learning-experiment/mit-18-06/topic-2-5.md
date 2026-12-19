---
title: "2.5 Properties of determinants"
description: "2.5 Properties of determinants in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Draw a unit square. Stretch it horizontally by three and vertically by two. Its area becomes six. Swap the axes and the same area now has reversed orientation. The **determinant** records signed volume scale for a square matrix.

Start with $\det I=1$. Interchanging rows reverses sign. Holding all other rows fixed, the determinant is linear in one row. Two equal rows force zero because swapping them changes nothing. Consequently adding a multiple of another row has no effect. The extra term has repeated rows.

![A unit square stretches to a rectangle three wide and two high](/homepage/static/images/linear-algebra/2.5.svg)

For $[2,3;4,5]$ subtract twice row one from row two. The new diagonal is $2,-1$, giving determinant $-2$. Triangular determinants multiply the diagonal since elimination leaves only diagonal scaling when pivots exist. A missing pivot gives zero. Composing maps multiplies their signed scales, so $\det(AB)=\det A\det B$. Transposing preserves the determinant.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/properties-of-determinants/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 5

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[0,2;3,1]$, compute the determinant by row operations tracking every sign.

2. For $A=[0,2;3,1]$, find $\det(-2A^TA)$ without forming the product.

3. For $A=[0,2;3,1]$, determine the effect of replacing the first two rows by their sum and difference in that order.

4. For $A=[0,2;3,1]$, evaluate $\det(A+tI)$ and identify real singular shifts.

5. For $A=[1,2,3;2,5,8;3,8,13]$, compute the determinant by row operations tracking every sign.

6. For $A=[1,2,3;2,5,8;3,8,13]$, find $\det(-2A^TA)$ without forming the product.

7. For $A=[1,2,3;2,5,8;3,8,13]$, determine the effect of replacing the first two rows by their sum and difference in that order.

8. For $A=[1,2,3;2,5,8;3,8,13]$, evaluate $\det(A+tI)$ and identify real singular shifts.

9. For $A=[2,1,0;1,2,1;0,1,2]$, compute the determinant by row operations tracking every sign.

10. For $A=[2,1,0;1,2,1;0,1,2]$, find $\det(-2A^TA)$ without forming the product.

11. For $A=[2,1,0;1,2,1;0,1,2]$, determine the effect of replacing the first two rows by their sum and difference in that order.

12. For $A=[2,1,0;1,2,1;0,1,2]$, evaluate $\det(A+tI)$ and identify real singular shifts.

13. For $A=[1,2,0;0,3,1;4,0,1]$, compute the determinant by row operations tracking every sign.

14. For $A=[1,2,0;0,3,1;4,0,1]$, find $\det(-2A^TA)$ without forming the product.

15. For $A=[1,2,0;0,3,1;4,0,1]$, determine the effect of replacing the first two rows by their sum and difference in that order.

16. For $A=[1,2,0;0,3,1;4,0,1]$, evaluate $\det(A+tI)$ and identify real singular shifts.

17. Show an odd-dimensional skew-symmetric matrix has determinant zero.

18. Why must an orthogonal matrix have determinant of magnitude one?

19. Prove that an invertible matrix and its inverse have reciprocal determinants.

20. Find two matrices for which the determinant of the sum differs from the sum of determinants.

---

Previous: [2.4 Orthogonal matrices and Gram–Schmidt](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-4/)

Next: [2.6 Determinant formulas and cofactors](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-6/)
