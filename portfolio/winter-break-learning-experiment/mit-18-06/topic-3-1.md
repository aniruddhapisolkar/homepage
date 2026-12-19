---
title: "3.1 Symmetric matrices and positive definiteness"
description: "3.1 Symmetric matrices and positive definiteness in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

Consider $A=[2,1;1,2]$. Its two unit eigenvectors $(1,1)/\sqrt2$ and $(1,-1)/\sqrt2$ are perpendicular. Along the first, $A$ triples lengths. Along the second, lengths stay fixed. In those axes the matrix just stretches.

The **spectral theorem** says every real symmetric matrix has an orthonormal eigenbasis and real eigenvalues. Thus $A=QDQ^T$. To see why different eigenvalues separate, compute $u^TAv$ using $Av=\mu v$ and again using $A^Tu=\lambda u$. The results agree only if $\mu=\lambda$ or $u^Tv=0$.

![In eigenvector coordinates the unit circle stretches by three horizontally](/homepage/static/images/linear-algebra/3.1.svg)

Write $x=Qc$. Then $x^TAx=\sum_i\lambda_i c_i^2$. Our example gives $3c_1^2+c_2^2$, positive whenever $x$ is nonzero. This is **positive definiteness**. For symmetric matrices it means every eigenvalue is positive. Allowing zero gives positive semidefiniteness. A negative eigenvalue supplies a direction where the expression is negative.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/symmetric-matrices-and-positive-definiteness/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 6

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[4,2;2,1]$, construct an orthonormal eigenbasis.

2. For $A=[4,2;2,1]$, express the quadratic form in eigenvector coordinates.

3. For $A=[4,2;2,1]$, find the largest and smallest values on the unit sphere and where they occur.

4. For $A=[4,2;2,1]$, find all real $t$ making $A+tI$ positive definite.

5. For $A=[2,-1;-1,2]$, construct an orthonormal eigenbasis.

6. For $A=[2,-1;-1,2]$, express the quadratic form in eigenvector coordinates.

7. For $A=[2,-1;-1,2]$, find the largest and smallest values on the unit sphere and where they occur.

8. For $A=[2,-1;-1,2]$, find all real $t$ making $A+tI$ positive definite.

9. For $A=[0,3;3,0]$, construct an orthonormal eigenbasis.

10. For $A=[0,3;3,0]$, express the quadratic form in eigenvector coordinates.

11. For $A=[0,3;3,0]$, find the largest and smallest values on the unit sphere and where they occur.

12. For $A=[0,3;3,0]$, find all real $t$ making $A+tI$ positive definite.

13. For $A=[2,0,1;0,3,0;1,0,2]$, construct an orthonormal eigenbasis.

14. For $A=[2,0,1;0,3,0;1,0,2]$, express the quadratic form in eigenvector coordinates.

15. For $A=[2,0,1;0,3,0;1,0,2]$, find the largest and smallest values on the unit sphere and where they occur.

16. For $A=[2,0,1;0,3,0;1,0,2]$, find all real $t$ making $A+tI$ positive definite.

17. Prove $B^TB$ is positive definite exactly for independent columns.

18. Show that the inverse of a symmetric positive definite matrix is positive definite.

19. Construct a symmetric positive square root of $[5,4;4,5]$.

20. Can a symmetric matrix with all positive entries have a negative eigenvalue? Prove your answer.

---

Previous: [2.11 Markov matrices and Fourier series](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-11/)

Next: [3.2 Complex matrices and the fast Fourier transform](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-2/)
