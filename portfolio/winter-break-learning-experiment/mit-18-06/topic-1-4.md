---
title: "1.4 Products and inverses"
description: "1.4 Products and inverses in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

First double the horizontal coordinate with $B(x,y)=(2x,y)$. Then shear with $A(x,y)=(x+y,y)$. The result $AB(x,y)=(2x+y,y)$ differs from $BA(x,y)=(2x+2y,y)$. Read the rightmost action first.

To build $AB$, apply $A$ to each column of $B$. Each output entry pairs a row of $A$ with a column of $B$, multiplying corresponding entries and adding. The inner sizes must match. An $m$ by $n$ matrix times an $n$ by $p$ matrix gives $m$ by $p$.

Undo the shear first, then halve. The inverse sends $(s,t)$ to $((s-t)/2,t)$. Thus $(AB)^{-1}=B^{-1}A^{-1}$ when both inverses exist. To find a square inverse by rows, reduce $[A\mid I]$ to $[I\mid A^{-1}]$. The same operations that undo $A$ act on every column of the identity $I$.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/multiplication-and-inverse-matrices/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 2

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1,2;0,1],B=[2,0;0,3]$, compute $AB$ by columns.

2. For $A=[1,2;0,1],B=[2,0;0,3]$, compute $BA$ and compare its action or size.

3. For $A=[1,2;0,1],B=[2,0;0,3]$, invert $AB$ by elimination or exhibit a hidden input.

4. For $A=[1,2;0,1],B=[2,0;0,3]$, solve $BAx=e_1$ completely.

5. For $A=[1,2;2,4],B=[0,1;1,0]$, compute $AB$ by columns.

6. For $A=[1,2;2,4],B=[0,1;1,0]$, compute $BA$ and compare its action or size.

7. For $A=[1,2;2,4],B=[0,1;1,0]$, invert $AB$ by elimination or exhibit a hidden input.

8. For $A=[1,2;2,4],B=[0,1;1,0]$, solve $BAx=e_1$ completely.

9. For $A=[1,0,1;0,1,1],B=[1,0;0,1;0,0]$, compute $AB$ by columns.

10. For $A=[1,0,1;0,1,1],B=[1,0;0,1;0,0]$, compute $BA$ and compare its action or size.

11. For $A=[1,0,1;0,1,1],B=[1,0;0,1;0,0]$, invert $AB$ by elimination or exhibit a hidden input.

12. For $A=[1,0,1;0,1,1],B=[1,0;0,1;0,0]$, solve $BAx=e_1$ completely.

13. For $A=[1,1;1,-1],B=[0,-1;1,0]$, compute $AB$ by columns.

14. For $A=[1,1;1,-1],B=[0,-1;1,0]$, compute $BA$ and compare its action or size.

15. For $A=[1,1;1,-1],B=[0,-1;1,0]$, invert $AB$ by elimination or exhibit a hidden input.

16. For $A=[1,1;1,-1],B=[0,-1;1,0]$, solve $BAx=e_1$ completely.

17. Prove the reverse order rule by multiplying both ways.

18. Find nonzero square matrices with zero product.

19. Which two by two matrices commute with $[1,0;0,2]$?

20. Derive the inverse of $[a,b;c,d]$ when $ad-bc$ is nonzero.

---

Previous: [1.3 Elimination with matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-3/)

Next: [1.5 Saving elimination in LU](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-5/)
