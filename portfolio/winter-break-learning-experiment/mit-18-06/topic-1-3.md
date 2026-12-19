---
title: "1.3 Elimination with matrices"
description: "1.3 Elimination with matrices in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

You want to solve two equations. Either equation would be easy if it had just one unknown. Can we make that happen?

$$2x+y=5 \qquad 6x+5y=17.$$

Look at the $x$ terms. The second equation has six copies of $x$. The first has two. If we take three copies of the first equation, we'll have exactly the amount we want to remove.

## Subtract equal amounts

Three times the first equation says $6x+3y=15$. Subtract this from the second equation, including the numbers on the right.

$$(6x+5y)-(6x+3y)=17-15.$$

That leaves $2y=2$, so $y=1$. Put this back into the first equation and you get $2x+1=5$. Thus $x=2$. Check the original second equation. Six times two plus five times one really is seventeen.

We kept the first equation. That matters. If you ever want the old second equation back, add three copies of the first one to the new second equation. We haven't lost any information.

## Keep the numbers and drop the repeated letters

Write a column for the $x$ coefficients, another for the $y$ coefficients and a final column for the totals. The vertical bar reminds us where the equals signs were. This is an **augmented matrix**.

$$\left[\begin{array}{cc|c}2&1&5\\6&5&17\end{array}\right]\longrightarrow\left[\begin{array}{cc|c}2&1&5\\0&2&2\end{array}\right].$$

The top left 2 is our **pivot**, the number we're using to clear the entries below it. The **multiplier** is $6/2=3$. It tells us how many copies of the pivot row to subtract.

The same instruction works on each column. It keeps the top number $a$ and changes the bottom number $b$ to $b-3a$. That instruction has its own matrix.

$$E\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}1&0\\-3&1\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}a\\b-3a\end{bmatrix}.$$

Try it on the totals $(5,17)$. You get $(5,2)$. Multiplying on the left by $E$ does the subtraction for the whole table at once.

## When a pivot is missing

If the proposed pivot is zero, look below for a nonzero number and swap those rows. If the column is already zero from this row down, go to the next column. Never divide by zero.

At the end translate any empty-looking row back into words. $0x+0y=0$ is always true. $0x+0y=4$ is impossible. That single number on the right can change the entire answer.

## Clear a three-by-three system yourself

Keep the totals in the last column. The first pivot is 2. Use multipliers 2 and 1 on the next two rows.

$$\left[\begin{array}{ccc|c}2&1&1&7\\4&3&3&17\\2&2&3&13\end{array}\right]\longrightarrow\left[\begin{array}{ccc|c}2&1&1&7\\0&1&1&3\\0&1&2&6\end{array}\right].$$

Now subtract the new second row from the third. You get $z=3$. Work upward. The middle row says $y+3=3$, so $y=0$. The first says $2x+3=7$, so $x=2$. This upward sweep is **back substitution**.

## Keep the operations in order

Call the matrix that clears position $(2,1)$ by subtracting twice row one $E_{21}$. It's an identity matrix with $-2$ in that position. Likewise $E_{31}$ and $E_{32}$ each have a $-1$ in their corresponding positions. The combined operation is $E_{32}E_{31}E_{21}$. The first instruction sits closest to the original table.

If you clear position $(3,2)$ before updating row two, you'll subtract a row that still has a 4 in the first column. You can spoil a zero you just made. To retrace the steps, undo the last subtraction first, using addition with the same multiplier.

## Try it yourself

For $3x+y=7$ and $9x+2y=19$, what multiplier clears $9x$?

**Check your work.** Use $9/3=3$. The second equation becomes $-y=-2$. Then $y=2$ and $x=5/3$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/elimination-with-matrices/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-2sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-2prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-2sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §§2.2–2.3. Printed pages 46–69 correspond to PDF pages 57–80 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/elimination-with-matrices/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §2.1 and [§2.2 PDF](https://math.mit.edu/~gs/linearalgebra/ila6/ila6_2_2.pdf).

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
x+y=3,\,2x+5y=9
$$

1. Write the augmented matrix and identify the first usable pivot.

2. Give elementary matrices for the first column operations.

3. Finish elimination and classify the solution set.

4. Replace the last right side by $t$ and determine consistency.

### Questions 5–8

$$
2x-4y=6,\,-x+2y=1
$$

5. Write the augmented matrix and identify the first usable pivot.

6. Give elementary matrices for the first column operations.

7. Finish elimination and classify the solution set.

8. Replace the last right side by $t$ and determine consistency.

### Questions 9–12

$$
y+z=1,\,x+y=2,\,2x+y+z=5
$$

9. Write the augmented matrix and identify the first usable pivot.

10. Give elementary matrices for the first column operations.

11. Finish elimination and classify the solution set.

12. Replace the last right side by $t$ and determine consistency.

### Questions 13–16

$$
x+y+z=2,\,2x+3y+z=5,\,3x+4y+2z=7
$$

13. Write the augmented matrix and identify the first usable pivot.

14. Give elementary matrices for the first column operations.

15. Finish elimination and classify the solution set.

16. Replace the last right side by $t$ and determine consistency.

### Challenges

17. Why does multiplying a row by zero fail?

18. Find the inverse of the operation subtracting five times row two from row three.

19. Give two row additions whose order matters.

20. For rows $(a,1),(1,a)$ discuss swaps and missing pivots for every $a$.

---

Previous: [1.2 What a matrix does](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-2/)

Next: [1.4 Products and inverses](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-4/)
