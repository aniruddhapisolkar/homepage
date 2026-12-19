---
title: "1.7 Column space and nullspace"
description: "1.7 Column space and nullspace in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

A machine takes two numbers and reports $(x+2y,2x+4y)$. Can it report $(3,7)$? The second reading is always twice the first. The possible reports form the **column space** $C(A)$, all mixtures of the columns. Here both columns lie along $(1,2)$.

Which inputs leave the display blank? Solve $x+2y=0$ by choosing $y=t$. Then $(x,y)=t(-2,1)$. These inputs form the **nullspace** $N(A)$. The two lines live on different sides of the machine.

![Inputs on x + 2y = 0 vanish. Outputs lie on the line of slope two.](/homepage/static/images/linear-algebra/1.7.svg)

For any $m$ by $n$ matrix the column space lives in $\mathbb R^m$ and the nullspace in $\mathbb R^n$. Both are subspaces because applying a matrix respects sums and scaling. To check a proposed answer, feed an input through $A$ before comparing it to an output.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/column-space-and-nullspace/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 3

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[1,2;3,6;0,0]$, describe $C(A)$ with as few generators as possible.

2. For $A=[1,2;3,6;0,0]$, find $N(A)$ in parameters.

3. For $A=[1,2;3,6;0,0]$, decide whether the all-ones output is possible.

4. For $A=[1,2;3,6;0,0]$, describe every input giving the first column.

5. For $A=[1,0,1;0,1,1]$, describe $C(A)$ with as few generators as possible.

6. For $A=[1,0,1;0,1,1]$, find $N(A)$ in parameters.

7. For $A=[1,0,1;0,1,1]$, decide whether the all-ones output is possible.

8. For $A=[1,0,1;0,1,1]$, describe every input giving the first column.

9. For $A=[1,-1;2,1]$, describe $C(A)$ with as few generators as possible.

10. For $A=[1,-1;2,1]$, find $N(A)$ in parameters.

11. For $A=[1,-1;2,1]$, decide whether the all-ones output is possible.

12. For $A=[1,-1;2,1]$, describe every input giving the first column.

13. For $A=[0,0,0;1,-2,3;2,-4,6]$, describe $C(A)$ with as few generators as possible.

14. For $A=[0,0,0;1,-2,3;2,-4,6]$, find $N(A)$ in parameters.

15. For $A=[0,0,0;1,-2,3;2,-4,6]$, decide whether the all-ones output is possible.

16. For $A=[0,0,0;1,-2,3;2,-4,6]$, describe every input giving the first column.

17. Can $C(A)=N(A)$ for a nonzero square matrix? Give evidence.

18. Prove $N(B)$ is contained in $N(AB)$.

19. When does appending a column leave the column space unchanged?

20. Prove that $A^2=0$ exactly when $C(A)$ lies in $N(A)$ for square $A$.

---

Previous: [1.6 Transposes, permutations and vector spaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-6/)

Next: [1.8 Pivot variables and special solutions](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-8/)
