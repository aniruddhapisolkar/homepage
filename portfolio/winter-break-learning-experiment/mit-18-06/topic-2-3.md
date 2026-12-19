---
title: "2.3 Least squares and projection matrices"
description: "2.3 Least squares and projection matrices in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

At times $0,1,2$ a sensor reads $1,2,5$. No line hits all three readings. Fit $C+Dt$ by minimizing the sum of squared vertical errors. Stack predicted readings as $Ax$ where the columns are $(1,1,1)$ and $(0,1,2)$ and $x=(C,D)$.

The best prediction is the projection of $b=(1,2,5)$ onto those columns. Making the error perpendicular to both gives $3C+3D=8$ and $3C+5D=12$. Subtract to get $D=2$, then $C=2/3$. The residual $(1,-2,1)/3$ sums to zero and its dot product with the times vanishes too.

![Three readings with vertical residuals to the fitted line](/homepage/static/images/linear-algebra/2.3.svg)

For independent columns these **normal equations** give $\hat x=(A^TA)^{-1}A^Tb$. Multiply by $A$ for the fitted data. With dependent columns several coefficients can give the same nearest point. The prediction stays unique because two distinct nearest points would have a closer midpoint.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projection-matrices-and-least-squares/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 4

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $(t,b)=((0,1,3),(2,1,6))$, set up the normal equations for a line with intercept.

2. For $(t,b)=((0,1,3),(2,1,6))$, find all best coefficients and the squared error.

3. For $(t,b)=((0,1,3),(2,1,6))$, verify the residual tests and predict at time three if determined.

4. For $(t,b)=((0,1,3),(2,1,6))$, refit through the origin and quantify the cost.

5. For $(t,b)=((-2,-1,1,2),(4,1,1,4))$, set up the normal equations for a line with intercept.

6. For $(t,b)=((-2,-1,1,2),(4,1,1,4))$, find all best coefficients and the squared error.

7. For $(t,b)=((-2,-1,1,2),(4,1,1,4))$, verify the residual tests and predict at time three if determined.

8. For $(t,b)=((-2,-1,1,2),(4,1,1,4))$, refit through the origin and quantify the cost.

9. For $(t,b)=((1,1,2,2),(3,5,6,9))$, set up the normal equations for a line with intercept.

10. For $(t,b)=((1,1,2,2),(3,5,6,9))$, find all best coefficients and the squared error.

11. For $(t,b)=((1,1,2,2),(3,5,6,9))$, verify the residual tests and predict at time three if determined.

12. For $(t,b)=((1,1,2,2),(3,5,6,9))$, refit through the origin and quantify the cost.

13. For $(t,b)=((2,2,2),(1,4,7))$, set up the normal equations for a line with intercept.

14. For $(t,b)=((2,2,2),(1,4,7))$, find all best coefficients and the squared error.

15. For $(t,b)=((2,2,2),(1,4,7))$, verify the residual tests and predict at time three if determined.

16. For $(t,b)=((2,2,2),(1,4,7))$, refit through the origin and quantify the cost.

17. Prove the fitted line passes through the mean point.

18. Show that centering times makes the two columns orthogonal.

19. Fit a quadratic at times $-1,0,1,2$ to $1,0,2,3$.

20. Derive the normal equations when the last squared error counts twice.

---

Previous: [2.2 Projections onto subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-2/)

Next: [2.4 Orthogonal matrices and Gram–Schmidt](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-4/)
