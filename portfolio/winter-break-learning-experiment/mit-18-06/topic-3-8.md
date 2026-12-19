---
title: "3.8 Left and right inverses and the pseudoinverse"
description: "3.8 Left and right inverses and the pseudoinverse in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

Suppose a sensor reports $Ax=(x,2x)$ but you observe $(1,3)$. Exact recovery is impossible. Project onto $(1,2)$ to estimate $x=(1+6)/5=7/5$. The row $(1,2)/5$ undoes the sensor on exact data. It is a **left inverse** because multiplying it by $A$ gives the input identity.

Now reverse the problem. If $x_1+2x_2=7$, infinitely many pairs work. The shortest lies in the row direction, so write it as $t(1,2)$. Then $5t=7$. Any other solution adds a perpendicular null vector and increases length. The column $(1,2)/5$ is a **right inverse** for this row matrix.

![The shortest solution reaches the line x + 2y = 7 perpendicularly](/homepage/static/images/linear-algebra/3.8.svg)

Independent columns allow $(A^TA)^{-1}A^T$ on the left. Independent rows allow $A^T(AA^T)^{-1}$ on the right. For every matrix use the **pseudoinverse** $A^+=V\Sigma^+U^T$. Transpose the diagonal rectangle and reciprocate only positive singular values. This projects away unreachable data and sets hidden input coordinates to zero. Thus $A^+b$ is the shortest least squares solution, $AA^+$ projects onto the column space and $A^+A$ onto the row space.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/left-and-right-inverses-pseudoinverse/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 4, 7

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1;2;2],b=(1,0,3)$, decide which one-sided inverses exist and why.

2. For $A=[1;2;2],b=(1,0,3)$, compute $A^+$ and both projection matrices.

3. For $A=[1;2;2],b=(1,0,3)$, find the shortest least squares solution and its residual.

4. For $A=[1;2;2],b=(1,0,3)$, describe all least squares solutions and verify minimum length by orthogonality.

5. For $A=[1,1,0;0,1,1],b=(1,3)$, decide which one-sided inverses exist and why.

6. For $A=[1,1,0;0,1,1],b=(1,3)$, compute $A^+$ and both projection matrices.

7. For $A=[1,1,0;0,1,1],b=(1,3)$, find the shortest least squares solution and its residual.

8. For $A=[1,1,0;0,1,1],b=(1,3)$, describe all least squares solutions and verify minimum length by orthogonality.

9. For $A=[1,2;2,4],b=(1,1)$, decide which one-sided inverses exist and why.

10. For $A=[1,2;2,4],b=(1,1)$, compute $A^+$ and both projection matrices.

11. For $A=[1,2;2,4],b=(1,1)$, find the shortest least squares solution and its residual.

12. For $A=[1,2;2,4],b=(1,1)$, describe all least squares solutions and verify minimum length by orthogonality.

13. For $A=[1,0;1,1;0,1],b=(2,0,1)$, decide which one-sided inverses exist and why.

14. For $A=[1,0;1,1;0,1],b=(2,0,1)$, compute $A^+$ and both projection matrices.

15. For $A=[1,0;1,1;0,1],b=(2,0,1)$, find the shortest least squares solution and its residual.

16. For $A=[1,0;1,1;0,1],b=(2,0,1)$, describe all least squares solutions and verify minimum length by orthogonality.

17. Find all left inverses of the column $(1,2)$ and identify the shortest row.

18. Prove $AA^+A=A$ from the SVD.

19. Show that the pseudoinverse of the transpose equals the transpose of the pseudoinverse.

20. Explain what happens to the shortest solution for $A=[1,0;0,t]$ and $b=(1,1)$ as $t$ approaches zero and at zero.

---

Previous: [3.7 Change of basis and image compression](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-7/)

Next: [Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/)
