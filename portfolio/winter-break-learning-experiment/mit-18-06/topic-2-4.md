---
title: "2.4 Orthogonal matrices and Gram–Schmidt"
description: "2.4 Orthogonal matrices and Gram–Schmidt in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

A slanted pair of axes makes coordinates hard to read. Start with $a=(1,1,0)$ and $b=(1,0,1)$. Keep the direction of $a$ and make its length one by dividing by $\sqrt2$. Call the result $q_1$.

Subtract the part of $b$ along $q_1$. The remainder $b-q_1(q_1^Tb)=(1,-1,2)/2$ is perpendicular to $a$. Divide by its length to get $q_2=(1,-1,2)/\sqrt6$. We kept the same plane because we can add the removed piece back.

![Subtracting the horizontal projection leaves the vertical component](/homepage/static/images/linear-algebra/2.4.svg)

Repeat with each column, subtracting its projections on all earlier unit directions. A zero remainder signals dependence. For independent columns this **Gram–Schmidt** process gives $A=QR$. Column $j$ uses only the first $j$ directions, so $R=Q^TA$ is upper triangular. Since $Q^TQ=I$, coordinates are dot products and the projector is $QQ^T$. For square $Q$, its transpose is its inverse.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/orthogonal-matrices-and-gram-schmidt/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 4

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1,1;1,0]$, orthogonalize the columns and discard zero remainders.

2. For $A=[1,1;1,0]$, compute the reduced $Q,R$ and verify $QR=A$.

3. For $A=[1,1;1,0]$, project the first unit vector using $Q$.

4. For $A=[1,1;1,0]$, solve the least squares problem with first unit right side using $R$.

5. For $A=[1,1;1,2;1,3]$, orthogonalize the columns and discard zero remainders.

6. For $A=[1,1;1,2;1,3]$, compute the reduced $Q,R$ and verify $QR=A$.

7. For $A=[1,1;1,2;1,3]$, project the first unit vector using $Q$.

8. For $A=[1,1;1,2;1,3]$, solve the least squares problem with first unit right side using $R$.

9. For $A=[1,1,0;0,1,1;1,0,1]$, orthogonalize the columns and discard zero remainders.

10. For $A=[1,1,0;0,1,1;1,0,1]$, compute the reduced $Q,R$ and verify $QR=A$.

11. For $A=[1,1,0;0,1,1;1,0,1]$, project the first unit vector using $Q$.

12. For $A=[1,1,0;0,1,1;1,0,1]$, solve the least squares problem with first unit right side using $R$.

13. For $A=[1,2;2,4;2,4]$, orthogonalize the columns and discard zero remainders.

14. For $A=[1,2;2,4;2,4]$, compute the reduced $Q,R$ and verify $QR=A$.

15. For $A=[1,2;2,4;2,4]$, project the first unit vector using $Q$.

16. For $A=[1,2;2,4;2,4]$, solve the least squares problem with first unit right side using $R$.

17. Prove that orthonormal columns preserve lengths.

18. When is $QQ^T=I$ for a matrix with orthonormal columns?

19. Explain why positive diagonal entries make square invertible QR unique.

20. Find an orthogonal reflection sending $(3,4)$ to $(5,0)$.

---

Previous: [2.3 Least squares and projection matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-3/)

Next: [2.5 Properties of determinants](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-5/)
