---
title: "1.9 All solutions of Ax = b"
description: "1.9 All solutions of Ax = b in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Suppose $x+y+z=4$ and $y+2z=3$. Remove $y$ from the first equation to get $x-z=1$. Each leading one now stands alone in its column. This is **reduced row echelon form** when pivots move right down the rows and zero rows come last.

Set $z=0$ for one particular solution $p=(1,3,0)$. Letting $z=t$ gives $(1+t,3-2t,t)$. The change is $t(1,-2,1)$, which gives zero in both equations. In general two solutions differ by a null vector since $Ax-Ap=b-b$.

![The same direction through zero and through a particular solution](/homepage/static/images/linear-algebra/1.9.svg)

Reduce the augmented matrix first. A pivot in the right side alone means inconsistency. Otherwise add every null vector to $p$. A pivot in every column of $A$ guarantees at most one answer. A pivot in every row guarantees existence for every right side.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/solving-ax-b-row-reduced-form-r/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 3

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1,2;2,4],b=(3,t)$, reduce $[A\mid b]$ and state consistency conditions.

2. For $A=[1,2;2,4],b=(3,t)$, give all solutions when consistent.

3. For $A=[1,2;2,4],b=(3,t)$, find $t$ allowing a solution with first coordinate zero.

4. For $A=[1,2;2,4],b=(3,t)$, classify the possible numbers of solutions as $b$ varies freely.

5. For $A=[1,1,0;0,1,1],b=(t,2)$, reduce $[A\mid b]$ and state consistency conditions.

6. For $A=[1,1,0;0,1,1],b=(t,2)$, give all solutions when consistent.

7. For $A=[1,1,0;0,1,1],b=(t,2)$, find $t$ allowing a solution with first coordinate zero.

8. For $A=[1,1,0;0,1,1],b=(t,2)$, classify the possible numbers of solutions as $b$ varies freely.

9. For $A=[1,0;1,1;0,1],b=(1,t,4)$, reduce $[A\mid b]$ and state consistency conditions.

10. For $A=[1,0;1,1;0,1],b=(1,t,4)$, give all solutions when consistent.

11. For $A=[1,0;1,1;0,1],b=(1,t,4)$, find $t$ allowing a solution with first coordinate zero.

12. For $A=[1,0;1,1;0,1],b=(1,t,4)$, classify the possible numbers of solutions as $b$ varies freely.

13. For $A=[1,2,3;2,4,6;1,1,1],b=(2,4,t)$, reduce $[A\mid b]$ and state consistency conditions.

14. For $A=[1,2,3;2,4,6;1,1,1],b=(2,4,t)$, give all solutions when consistent.

15. For $A=[1,2,3;2,4,6;1,1,1],b=(2,4,t)$, find $t$ allowing a solution with first coordinate zero.

16. For $A=[1,2,3;2,4,6;1,1,1],b=(2,4,t)$, classify the possible numbers of solutions as $b$ varies freely.

17. Prove the midpoint of two solutions solves the same system.

18. When is the solution set a subspace?

19. Construct a system whose solutions form the line $(1,2,3)+t(2,0,1)$.

20. Show that solvability for every unit right side gives a right inverse.

---

Previous: [1.8 Pivot variables and special solutions](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-8/)

Next: [1.10 Independence, basis and dimension](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-10/)
