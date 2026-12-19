---
title: "1.11 The four fundamental subspaces"
description: "1.11 The four fundamental subspaces in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Look at $A=[1,2,3;2,4,6]$. On the input side the rows span one direction $(1,2,3)$. The inputs they cannot detect satisfy $x+2y+3z=0$. That leaves two free directions. Together the dimensions account for three input coordinates.

On the output side the columns span $(1,2)$. Every output satisfies $-2b_1+b_2=0$. The vector $(-2,1)$ records this relation among rows. It belongs to the **left nullspace** because $A^Ty=0$. Its dimension here is one.

For an $m$ by $n$ matrix of rank $r$, the row and column spaces each have dimension $r$. Count nonzero reduced rows and original pivot columns to see why. The remaining dimensions are $n-r$ for $N(A)$ and $m-r$ for $N(A^T)$. Each left null vector gives a test $y^Tb=0$ for solvability.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-four-fundamental-subspaces/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 3

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1,2,0;0,1,1]$, predict the four dimensions by counting pivots.

2. For $A=[1,2,0;0,1,1]$, give bases for both spaces on the input side.

3. For $A=[1,2,0;0,1,1]$, give bases for both spaces on the output side.

4. For $A=[1,2,0;0,1,1]$, use the left nullspace to test an all-ones right side.

5. For $A=[1,1;2,2;-1,-1]$, predict the four dimensions by counting pivots.

6. For $A=[1,1;2,2;-1,-1]$, give bases for both spaces on the input side.

7. For $A=[1,1;2,2;-1,-1]$, give bases for both spaces on the output side.

8. For $A=[1,1;2,2;-1,-1]$, use the left nullspace to test an all-ones right side.

9. For $A=[1,0,1;0,1,1;1,1,2]$, predict the four dimensions by counting pivots.

10. For $A=[1,0,1;0,1,1;1,1,2]$, give bases for both spaces on the input side.

11. For $A=[1,0,1;0,1,1;1,1,2]$, give bases for both spaces on the output side.

12. For $A=[1,0,1;0,1,1;1,1,2]$, use the left nullspace to test an all-ones right side.

13. For $A=[0,1,2,1;0,2,4,2;0,0,0,1]$, predict the four dimensions by counting pivots.

14. For $A=[0,1,2,1;0,2,4,2;0,0,0,1]$, give bases for both spaces on the input side.

15. For $A=[0,1,2,1;0,2,4,2;0,0,0,1]$, give bases for both spaces on the output side.

16. For $A=[0,1,2,1;0,2,4,2;0,0,0,1]$, use the left nullspace to test an all-ones right side.

17. Which spaces are unchanged by invertible row operations? Prove it.

18. Construct a rank two matrix with left nullity three and nullity one.

19. Can a rectangular matrix have equal left and right nullities?

20. Recover a basis for the left nullspace by reducing $[A\mid I]$ and explain why it works.

---

Previous: [1.10 Independence, basis and dimension](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-10/)

Next: [1.12 Matrix spaces, rank one and small worlds](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-12/)
