---
title: "3.6 Linear transformations and their matrices"
description: "3.6 Linear transformations and their matrices in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

How could you describe differentiation with a matrix? Start with polynomials $a+bt+ct^2$. Their coordinates in the basis $1,t,t^2$ are $(a,b,c)$. The derivative $b+2ct$ has coordinates $(b,2c)$ in the output basis $1,t$.

A **linear transformation** obeys $T(su+tv)=sT(u)+tT(v)$. Differentiation does, so the three basis images tell the whole story. Differentiate $1,t,t^2$ separately to get $0,1,2t$. Write their output coordinates as columns. The result is $[0,1,0;0,0,2]$. Constants disappear and every linear polynomial is reached.

For any two finite bases follow that same recipe. The kernel consists of inputs sent to zero and the range contains all attainable outputs. To compose transformations multiply their matrices in action order, rightmost first, checking that the intermediate coordinate bases match.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/linear-transformations-and-their-matrices/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 8

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $T(p)=p'$, on polynomials of degree at most two verify linearity and build the matrix using $1,t,t^2$ on both sides.

2. For $T(p)=p'$, find bases for kernel and range.

3. For $T(p)=p'$, find all preimages of $1+t$.

4. For $T(p)=p'$, compute the rank and kernel of $T^2$.

5. For $T(p)=p(t+1)-p(t)$, on polynomials of degree at most two verify linearity and build the matrix using $1,t,t^2$ on both sides.

6. For $T(p)=p(t+1)-p(t)$, find bases for kernel and range.

7. For $T(p)=p(t+1)-p(t)$, find all preimages of $1+t$.

8. For $T(p)=p(t+1)-p(t)$, compute the rank and kernel of $T^2$.

9. For $T(p)=p(0)+p(1)t$, on polynomials of degree at most two verify linearity and build the matrix using $1,t,t^2$ on both sides.

10. For $T(p)=p(0)+p(1)t$, find bases for kernel and range.

11. For $T(p)=p(0)+p(1)t$, find all preimages of $1+t$.

12. For $T(p)=p(0)+p(1)t$, compute the rank and kernel of $T^2$.

13. For $T(p)=tp'-2p$, on polynomials of degree at most two verify linearity and build the matrix using $1,t,t^2$ on both sides.

14. For $T(p)=tp'-2p$, find bases for kernel and range.

15. For $T(p)=tp'-2p$, find all preimages of $1+t$.

16. For $T(p)=tp'-2p$, compute the rank and kernel of $T^2$.

17. Explain why $T(p)=p^2$ fails linearity even with larger output space.

18. Find the matrix of reflection across $y=2x$ in standard coordinates.

19. Represent transposition on two by two matrices in the ordered basis $E_{11},E_{12},E_{21},E_{22}$ of single-entry matrices.

20. Prove an injective linear map between spaces of equal finite dimension is onto.

---

Previous: [3.5 Singular value decomposition](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-5/)

Next: [3.7 Change of basis and image compression](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-7/)
