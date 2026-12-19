---
title: "1.8 Pivot variables and special solutions"
description: "1.8 Pivot variables and special solutions in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Suppose elimination leaves $x+2y-z=0$ and $w+3z=0$, with variables ordered $x,y,w,z$. Each leading variable has a job. Once you choose $y,z$, the equations determine $x,w$. We call $y,z$ **free**.

Turn on one free variable at a time. With $y=1,z=0$ we get $(-2,1,0,0)$. With $y=0,z=1$ we get $(1,0,-3,1)$. These are special solutions. Weighting them by $y$ and $z$ gives every solution because the pivot variables can take no other values.

For $n$ columns and $r$ pivots, there are $n-r$ such vectors. Row operations preserve the equation $Ax=0$ because each step can be undone. Check the vectors against the original rows. A zero row adds no restriction.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/solving-ax-0-pivot-variables-special-solutions/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 3

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1,2,3;2,4,6]$, find the pivot and free columns.

2. For $A=[1,2,3;2,4,6]$, construct all standard special solutions.

3. For $A=[1,2,3;2,4,6]$, describe the solutions with final coordinate one.

4. For $A=[1,2,3;2,4,6]$, give a minimal set of new rows making the nullspace zero.

5. For $A=[0,1,3,4;0,2,7,9]$, find the pivot and free columns.

6. For $A=[0,1,3,4;0,2,7,9]$, construct all standard special solutions.

7. For $A=[0,1,3,4;0,2,7,9]$, describe the solutions with final coordinate one.

8. For $A=[0,1,3,4;0,2,7,9]$, give a minimal set of new rows making the nullspace zero.

9. For $A=[1,2,0,1;2,4,1,0;3,6,1,1]$, find the pivot and free columns.

10. For $A=[1,2,0,1;2,4,1,0;3,6,1,1]$, construct all standard special solutions.

11. For $A=[1,2,0,1;2,4,1,0;3,6,1,1]$, describe the solutions with final coordinate one.

12. For $A=[1,2,0,1;2,4,1,0;3,6,1,1]$, give a minimal set of new rows making the nullspace zero.

13. For $A=[1,1,1;1,2,3;1,3,6]$, find the pivot and free columns.

14. For $A=[1,1,1;1,2,3;1,3,6]$, construct all standard special solutions.

15. For $A=[1,1,1;1,2,3;1,3,6]$, describe the solutions with final coordinate one.

16. For $A=[1,1,1;1,2,3;1,3,6]$, give a minimal set of new rows making the nullspace zero.

17. Why can no special solution be built from the others?

18. Build a matrix with nullspace spanned by $(1,2,0),(0,1,1)$.

19. Can an invertible column exchange change the nullspace as a set? Illustrate.

20. For $[1,t,2;2,4,t]$ locate every change in nullity.

---

Previous: [1.7 Column space and nullspace](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-7/)

Next: [1.9 All solutions of Ax = b](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-9/)
