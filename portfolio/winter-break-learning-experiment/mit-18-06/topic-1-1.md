---
title: "1.1 The geometry of linear equations"
description: "1.1 The geometry of linear equations in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

A bag of type A holds two apples and one pear. Type B holds one apple and two pears. Can you get seven apples and five pears? Call the numbers of bags $x,y$. Counting each fruit gives $2x+y=7$ and $x+2y=5$. Each equation draws a line of possible orders. Their intersection satisfies both.

Now read down. Write pairs as columns, with apples first. One A gives $u=(2,1)$ and one B gives $v=(1,2)$. The order is a **linear combination** $xu+yv$. Twice the first equation minus the second gives $3x=9$, so $x=3,y=1$. Walk three copies of $u$, then one of $v$. You land at $(7,5)$.

![Three steps of (2,1) followed by (1,2) reach (7,5)](/homepage/static/images/linear-algebra/1.1.svg)

Put the two columns side by side in a matrix $A$. With $z=(x,y)$ and target $b$, both pictures say $Az=b$. In algebra we allow negative and fractional steps. Two nonparallel directions reach every point exactly once. Parallel steps keep you on one line, even if you walk backward.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-geometry-of-linear-equations/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 1–2

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $u=(1,2),v=(2,1),b=(4,5)$, write the row equations for $xu+yv=b$.

2. For $u=(1,2),v=(2,1),b=(4,5)$, find every real solution or prove impossibility.

3. For $u=(1,2),v=(2,1),b=(4,5)$, describe all reachable targets by equations.

4. For $u=(1,2),v=(2,1),b=(4,5)$, which solutions survive if both weights must be nonnegative integers?

5. For $u=(1,3),v=(-2,-6),b=(2,6)$, write the row equations for $xu+yv=b$.

6. For $u=(1,3),v=(-2,-6),b=(2,6)$, find every real solution or prove impossibility.

7. For $u=(1,3),v=(-2,-6),b=(2,6)$, describe all reachable targets by equations.

8. For $u=(1,3),v=(-2,-6),b=(2,6)$, which solutions survive if both weights must be nonnegative integers?

9. For $u=(2,4),v=(1,2),b=(3,5)$, write the row equations for $xu+yv=b$.

10. For $u=(2,4),v=(1,2),b=(3,5)$, find every real solution or prove impossibility.

11. For $u=(2,4),v=(1,2),b=(3,5)$, describe all reachable targets by equations.

12. For $u=(2,4),v=(1,2),b=(3,5)$, which solutions survive if both weights must be nonnegative integers?

13. For $u=(1,1,0),v=(0,1,1),b=(2,5,3)$, write the row equations for $xu+yv=b$.

14. For $u=(1,1,0),v=(0,1,1),b=(2,5,3)$, find every real solution or prove impossibility.

15. For $u=(1,1,0),v=(0,1,1),b=(2,5,3)$, describe all reachable targets by equations.

16. For $u=(1,1,0),v=(0,1,1),b=(2,5,3)$, which solutions survive if both weights must be nonnegative integers?

17. Prove that two different orders for one target give a nonzero order for zero.

18. Construct three nonparallel directions in space that miss a target.

19. When do $(1,t),(t,1)$ reach every pair?

20. Describe the targets when $x+y=1$ for the bag example.

---

Previous: [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Next: [1.2 What a matrix does](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-2/)
