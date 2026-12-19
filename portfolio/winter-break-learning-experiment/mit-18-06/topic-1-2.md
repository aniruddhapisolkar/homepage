---
title: "1.2 What a matrix does"
description: "1.2 What a matrix does in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Imagine recording only the sum of two scores. The pairs $(3,1)$ and $(2,2)$ both give four. The rule $T(x,y)=x+y$ loses information. Their difference $(1,-1)$ gives zero. That hidden direction explains every tie.

A matrix acts by mixing its columns. Feed it the unit inputs $e_1=(1,0)$ and $e_2=(0,1)$ to see those columns separately. Since $(x,y)=xe_1+ye_2$, the output is $xT(e_1)+yT(e_2)$. This is **linearity**. It lets us predict a whole rule from a few tests.

![Parallel lines of inputs with equal sums](/homepage/static/images/linear-algebra/1.2.svg)

Record the difference as well. Now $T(x,y)=(x+y,x-y)$. Given outputs $s,d$, adding gives $2x=s+d$ and subtracting gives $2y=s-d$. Every output has one input. The two columns point in independent directions. We call the number of independent output directions the **rank**.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/an-overview-of-key-ideas/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 1–3

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $T(x,y)=(x+2y,2x+4y)$, build the matrix from unit inputs.

2. For $T(x,y)=(x+2y,2x+4y)$, describe all inputs hidden at zero.

3. For $T(x,y)=(x+2y,2x+4y)$, find every input sharing the output of $(2,-1)$.

4. For $T(x,y)=(x+2y,2x+4y)$, find the rank and decide whether every output in the stated coordinate space is possible.

5. For $T(x,y)=(x-y,y,x)$, build the matrix from unit inputs.

6. For $T(x,y)=(x-y,y,x)$, describe all inputs hidden at zero.

7. For $T(x,y)=(x-y,y,x)$, find every input sharing the output of $(2,-1)$.

8. For $T(x,y)=(x-y,y,x)$, find the rank and decide whether every output in the stated coordinate space is possible.

9. For $T(x,y)=(0,0)$, build the matrix from unit inputs.

10. For $T(x,y)=(0,0)$, describe all inputs hidden at zero.

11. For $T(x,y)=(0,0)$, find every input sharing the output of $(2,-1)$.

12. For $T(x,y)=(0,0)$, find the rank and decide whether every output in the stated coordinate space is possible.

13. For $T(x,y)=(3x+y,x-y)$, build the matrix from unit inputs.

14. For $T(x,y)=(3x+y,x-y)$, describe all inputs hidden at zero.

15. For $T(x,y)=(3x+y,x-y)$, find every input sharing the output of $(2,-1)$.

16. For $T(x,y)=(3x+y,x-y)$, find the rank and decide whether every output in the stated coordinate space is possible.

17. Can three scores be recovered from two linear totals? Explain geometrically.

18. Show why adding one to every score breaks linearity.

19. Design a rule hiding precisely multiples of $(2,-3)$.

20. Prove that unique recovery on reachable outputs is equivalent to hiding only zero.

---

Previous: [1.1 The geometry of linear equations](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-1/)

Next: [1.3 Elimination with matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-3/)
