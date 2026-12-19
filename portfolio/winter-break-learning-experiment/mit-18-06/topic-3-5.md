---
title: "3.5 Singular value decomposition"
description: "3.5 Singular value decomposition in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

What does a rectangular matrix do to a circle? Try $A=[1,1;1,-1;0,0]$. The two columns are perpendicular and both have length $\sqrt2$. So a unit circle becomes a circle of radius $\sqrt2$ in the first two output coordinates. Unequal stretches would make an ellipse.

To find the right input directions even when columns lean together, measure squared length as $\|Ax\|^2=x^TA^TAx$. Choose orthonormal eigenvectors $v_i$ of $A^TA$. Their images are perpendicular since $(Av_i)^TAv_j=v_i^T(A^TAv_j)$. Their lengths are the **singular values** $\sigma_i=\sqrt{\lambda_i}$, ordered largest first.

![A rank one map sends a circle to a segment. The falling diagonal collapses to zero.](/homepage/static/images/linear-algebra/3.5.svg)

For each positive length set $u_i=Av_i/\sigma_i$. Complete the output basis with perpendicular unit vectors. The **SVD** $A=U\Sigma V^T$ reads input coordinates, stretches by a rectangular diagonal matrix, then places the result in the output basis. For $[1,1;0,0]$, the unit diagonal maps to $\sqrt2 e_1$ while the other diagonal vanishes. The rank is one.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/singular-value-decomposition/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 7

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[3,0;0,-2]$, find $A^TA$ and its orthonormal eigenbasis.

2. For $A=[3,0;0,-2]$, build a full SVD with decreasing singular values.

3. For $A=[3,0;0,-2]$, describe the image of the input unit sphere including any interior points.

4. For $A=[3,0;0,-2]$, read bases for all four fundamental spaces from the factors.

5. For $A=[1,1;2,2]$, find $A^TA$ and its orthonormal eigenbasis.

6. For $A=[1,1;2,2]$, build a full SVD with decreasing singular values.

7. For $A=[1,1;2,2]$, describe the image of the input unit sphere including any interior points.

8. For $A=[1,1;2,2]$, read bases for all four fundamental spaces from the factors.

9. For $A=[1,0;1,1;0,1]$, find $A^TA$ and its orthonormal eigenbasis.

10. For $A=[1,0;1,1;0,1]$, build a full SVD with decreasing singular values.

11. For $A=[1,0;1,1;0,1]$, describe the image of the input unit sphere including any interior points.

12. For $A=[1,0;1,1;0,1]$, read bases for all four fundamental spaces from the factors.

13. For $A=[1,1,0;0,1,1]$, find $A^TA$ and its orthonormal eigenbasis.

14. For $A=[1,1,0;0,1,1]$, build a full SVD with decreasing singular values.

15. For $A=[1,1,0;0,1,1]$, describe the image of the input unit sphere including any interior points.

16. For $A=[1,1,0;0,1,1]$, read bases for all four fundamental spaces from the factors.

17. Prove that the largest singular value is the maximum output length on unit inputs.

18. Compute singular values of $uv^T$ for nonzero vectors.

19. Why can a matrix with all eigenvalues zero still have a large singular value?

20. Construct two distinct SVDs of the identity and explain the freedom.

---

Previous: [3.4 Similar matrices and Jordan form](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-4/)

Next: [3.6 Linear transformations and their matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-6/)
