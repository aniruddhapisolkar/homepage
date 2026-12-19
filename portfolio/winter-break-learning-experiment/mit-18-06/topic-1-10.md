---
title: "1.10 Independence, basis and dimension"
description: "1.10 Independence, basis and dimension in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

You can navigate a flat map using east and north. Northeast adds no new destination. In symbols $(1,1)=(1,0)+(0,1)$. A list is **independent** if the only mixture giving zero has every weight zero. Any other relation lets you solve for one vector using the others.

A **basis** reaches the whole space under study and is independent. This gives exactly one set of coordinates per vector. For the basis $(1,1),(1,-1)$ the point $(5,1)$ has coordinates $(3,2)$ because three copies of the first plus two of the second reach it.

Put candidate vectors into columns and eliminate. Take the pivot columns from the original matrix. Reversible row steps preserve relations among columns even though they may move the columns. Every basis for a given space has the same size, its **dimension**, because a list longer than a spanning list gives more weights than coordinate equations.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/independence-basis-and-dimension/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 3

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1,1,2;1,-1,0]$, choose a basis from the columns.

2. For $A=[1,1,2;1,-1,0]$, express each remaining column in that basis.

3. For $A=[1,1,2;1,-1,0]$, extend your basis to the whole output space.

4. For $A=[1,1,2;1,-1,0]$, find every single column whose deletion preserves the span.

5. For $A=[1,2,0;2,4,1;3,6,1]$, choose a basis from the columns.

6. For $A=[1,2,0;2,4,1;3,6,1]$, express each remaining column in that basis.

7. For $A=[1,2,0;2,4,1;3,6,1]$, extend your basis to the whole output space.

8. For $A=[1,2,0;2,4,1;3,6,1]$, find every single column whose deletion preserves the span.

9. For $A=[1,1;0,1;1,0;2,1]$, choose a basis from the columns.

10. For $A=[1,1;0,1;1,0;2,1]$, express each remaining column in that basis.

11. For $A=[1,1;0,1;1,0;2,1]$, extend your basis to the whole output space.

12. For $A=[1,1;0,1;1,0;2,1]$, find every single column whose deletion preserves the span.

13. For $A=[0,1,0,2;0,0,1,3;0,1,1,5]$, choose a basis from the columns.

14. For $A=[0,1,0,2;0,0,1,3;0,1,1,5]$, express each remaining column in that basis.

15. For $A=[0,1,0,2;0,0,1,3;0,1,1,5]$, extend your basis to the whole output space.

16. For $A=[0,1,0,2;0,0,1,3;0,1,1,5]$, find every single column whose deletion preserves the span.

17. Why are four quadratics always dependent in the space of degree at most two?

18. Find a basis for symmetric three by three matrices.

19. Prove that adding a vector outside a span preserves independence of an independent list.

20. Find all $t$ for which $(1,t,0),(0,1,t),(t,0,1)$ form a basis.

---

Previous: [1.9 All solutions of Ax = b](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-9/)

Next: [1.11 The four fundamental subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-11/)
