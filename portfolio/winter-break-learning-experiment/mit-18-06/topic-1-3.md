---
title: "1.3 Elimination with matrices"
description: "1.3 Elimination with matrices in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

How can we remove one unknown without losing a solution? Take $2x+y=5$ and $6x+5y=17$. Three copies of the first row have exactly the six we want to cancel. Subtract them from the second row, including the right side. This leaves $2y=2$. Work back to get $y=1,x=2$.

The first leading number, 2, is a **pivot**. The ratio $6/2=3$ is the multiplier. Adding three copies back undoes the step, so the new equations have exactly the old solutions. On a column of row values the operation sends $(a,b)$ to $(a,b-3a)$. Its matrix has rows $(1,0),(-3,1)$.

For larger systems, clear below each pivot in turn. Swap in a lower row if the proposed pivot is zero. If the entire remaining column is zero, move right. At the end read $0=0$ as redundant and $0=4$ as impossible.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/elimination-with-matrices/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 2

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $x+y=3,\,2x+5y=9$, write the augmented matrix and identify the first usable pivot.

2. For $x+y=3,\,2x+5y=9$, give elementary matrices for the first column operations.

3. For $x+y=3,\,2x+5y=9$, finish elimination and classify the solution set.

4. For $x+y=3,\,2x+5y=9$, replace the last right side by $t$ and determine consistency.

5. For $2x-4y=6,\,-x+2y=1$, write the augmented matrix and identify the first usable pivot.

6. For $2x-4y=6,\,-x+2y=1$, give elementary matrices for the first column operations.

7. For $2x-4y=6,\,-x+2y=1$, finish elimination and classify the solution set.

8. For $2x-4y=6,\,-x+2y=1$, replace the last right side by $t$ and determine consistency.

9. For $y+z=1,\,x+y=2,\,2x+y+z=5$, write the augmented matrix and identify the first usable pivot.

10. For $y+z=1,\,x+y=2,\,2x+y+z=5$, give elementary matrices for the first column operations.

11. For $y+z=1,\,x+y=2,\,2x+y+z=5$, finish elimination and classify the solution set.

12. For $y+z=1,\,x+y=2,\,2x+y+z=5$, replace the last right side by $t$ and determine consistency.

13. For $x+y+z=2,\,2x+3y+z=5,\,3x+4y+2z=7$, write the augmented matrix and identify the first usable pivot.

14. For $x+y+z=2,\,2x+3y+z=5,\,3x+4y+2z=7$, give elementary matrices for the first column operations.

15. For $x+y+z=2,\,2x+3y+z=5,\,3x+4y+2z=7$, finish elimination and classify the solution set.

16. For $x+y+z=2,\,2x+3y+z=5,\,3x+4y+2z=7$, replace the last right side by $t$ and determine consistency.

17. Why does multiplying a row by zero fail?

18. Find the inverse of the operation subtracting five times row two from row three.

19. Give two row additions whose order matters.

20. For rows $(a,1),(1,a)$ discuss swaps and missing pivots for every $a$.

---

Previous: [1.2 What a matrix does](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-2/)

Next: [1.4 Products and inverses](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-4/)
