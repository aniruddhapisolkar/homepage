---
title: "3.3 Positive definite matrices and minima"
description: "3.3 Positive definite matrices and minima in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

Where is the bottom of $f(x,y)=2x^2+2xy+2y^2-6x$? The mixed term counts twice in the matrix product. Write $f(z)=z^TAz-2b^Tz$ with $A=[2,1;1,2]$, $b=(3,0)$ and $z=(x,y)$.

Solve $Ap=b$ to get $p=(2,-1)$. Move by any amount $h$. Expanding gives $f(p+h)=f(p)+2h^T(Ap-b)+h^TAh$. The middle term vanishes. The last equals $2(h_1+h_2/2)^2+3h_2^2/2$. Every nonzero move increases the value, so the minimum is $f(p)=-6$.

![Nested contours of the quadratic centered at the minimum (2, −1)](/homepage/static/images/linear-algebra/3.3.svg)

Completing squares exposes the same numbers as elimination without row swaps. For a symmetric matrix, positive pivots give $A=LDL^T$ with positive diagonal $D$, so $h^TAh$ is a positive weighted sum of squares. Equivalently all leading principal determinants are positive. A negative direction sends the quadratic to minus infinity under scaling.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/positive-definite-matrices-and-minima/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 6

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[3,1;1,2],b=(1,2)$, write out $f(z)=z^TAz-2b^Tz$ and complete squares.

2. For $A=[3,1;1,2],b=(1,2)$, find all stationary points by solving $Az=b$.

3. For $A=[3,1;1,2],b=(1,2)$, determine the infimum and whether it is attained.

4. For $A=[3,1;1,2],b=(1,2)$, minimize on the line $z_1+z_2=1$ or show unboundedness.

5. For $A=[1,2;2,4],b=(1,2)$, write out $f(z)=z^TAz-2b^Tz$ and complete squares.

6. For $A=[1,2;2,4],b=(1,2)$, find all stationary points by solving $Az=b$.

7. For $A=[1,2;2,4],b=(1,2)$, determine the infimum and whether it is attained.

8. For $A=[1,2;2,4],b=(1,2)$, minimize on the line $z_1+z_2=1$ or show unboundedness.

9. For $A=[1,2;2,4],b=(0,1)$, write out $f(z)=z^TAz-2b^Tz$ and complete squares.

10. For $A=[1,2;2,4],b=(0,1)$, find all stationary points by solving $Az=b$.

11. For $A=[1,2;2,4],b=(0,1)$, determine the infimum and whether it is attained.

12. For $A=[1,2;2,4],b=(0,1)$, minimize on the line $z_1+z_2=1$ or show unboundedness.

13. For $A=[2,3;3,2],b=(1,-1)$, write out $f(z)=z^TAz-2b^Tz$ and complete squares.

14. For $A=[2,3;3,2],b=(1,-1)$, find all stationary points by solving $Az=b$.

15. For $A=[2,3;3,2],b=(1,-1)$, determine the infimum and whether it is attained.

16. For $A=[2,3;3,2],b=(1,-1)$, minimize on the line $z_1+z_2=1$ or show unboundedness.

17. Derive the positive definiteness test for $[a,b;b,c]$.

18. Find the range of $t$ giving a positive definite three by three matrix with ones on the diagonal and $t$ elsewhere.

19. Show why a singular positive semidefinite matrix requires $b$ in its range for a minimum.

20. Derive the minimum value for general symmetric positive definite $A$.

---

Previous: [3.2 Complex matrices and the fast Fourier transform](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-2/)

Next: [3.4 Similar matrices and Jordan form](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-4/)
