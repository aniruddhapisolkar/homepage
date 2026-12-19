---
title: "1.4 Products and inverses"
description: "1.4 Products and inverses in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Start with the point $(2,3)$. Double its first coordinate. You get $(4,3)$. Now add the second coordinate to the first. You finish at $(7,3)$.

Do those instructions in the other order. Adding first gives $(5,3)$. Doubling next gives $(10,3)$. Same instructions, different result. That's the main thing to remember about multiplying matrices.

## Read a product from the right

Call the doubling rule $B$ and the adding rule $A$. Here are their matrices.

$$B=\begin{bmatrix}2&0\\0&1\end{bmatrix},\qquad A=\begin{bmatrix}1&1\\0&1\end{bmatrix}.$$

Doing $B$ first and $A$ second gives $A(Bx)$. We shorten this to $ABx$. To build a single matrix for the whole trip, ask where the two unit steps go.

The first step $(1,0)$ becomes $(2,0)$ under $B$. Adding zero changes nothing. Write $(2,0)$ in column one.

The second step $(0,1)$ stays $(0,1)$ under $B$. Then $A$ makes it $(1,1)$. Write that in column two.

$$AB=\begin{bmatrix}2&1\\0&1\end{bmatrix}.$$

Check our starting point. The first row gives $2\cdot2+1\cdot3=7$. This row-times-column calculation works because each column of $AB$ is $A$ applied to the corresponding column of $B$. The number of outputs from $B$ must match the number of inputs to $A$.

## How do we get home?

From $(7,3)$ undo the last instruction first. Subtract three to recover four. Then halve four to recover two. For any final point $(s,t)$ the original was $((s-t)/2,t)$.

The rule that takes you back is the **inverse**, written $(AB)^{-1}$. We just saw why $(AB)^{-1}=B^{-1}A^{-1}$.

For a square matrix you can find the inverse by elimination. Put a copy of the identity $I$ (ones on the diagonal, zeros elsewhere) beside it. Perform the same row operations on both halves until the left side becomes $I$.

$$\left[\begin{array}{cc|cc}2&1&1&0\\0&1&0&1\end{array}\right]\longrightarrow\left[\begin{array}{cc|cc}1&0&1/2&-1/2\\0&1&0&1\end{array}\right].$$

Here we subtracted row two from row one, then halved row one. The right half records exactly how to undo the original rule. If you run out of pivots, two inputs can produce the same output. No inverse can tell them apart.

## Five ways to read one product

Take $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ and $B=\begin{bmatrix}2&1\\0&3\end{bmatrix}$. The top right entry of $AB$ is row one dotted with column two, $1(1)+2(3)=7$.

For the entire second column, take one copy of the first column of $A$ and three of the second. You get $(7,15)$. For the entire first row, take row one of $B$ plus twice row two of $B$. You get $(2,7)$.

A fourth way builds two complete tables. Multiply each column of $A$ by the matching row of $B$, then add.

$$\begin{bmatrix}1\\3\end{bmatrix}\begin{bmatrix}2&1\end{bmatrix}+\begin{bmatrix}2\\4\end{bmatrix}\begin{bmatrix}0&3\end{bmatrix}=\begin{bmatrix}2&1\\6&3\end{bmatrix}+\begin{bmatrix}0&6\\0&12\end{bmatrix}=\begin{bmatrix}2&7\\6&15\end{bmatrix}.$$

For big matrices, split the columns of $A$ into groups and split the rows of $B$ at the same places. Multiply matching groups and add. This is **block multiplication**. For example, if $A=[C\ D]$ and $B$ stacks $E$ on top of $F$, the answer is $CE+DF$. Check that $C$ has as many columns as $E$ has rows.

## Why the inverse trick works

The columns of an inverse solve $Ax_j=e_j$, where $e_j$ is column $j$ of the identity. Putting all those right sides beside $A$ solves every system in one reduction. For a two-by-two matrix you can verify the result directly.

$$\begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}=(ad-bc)I.$$

Divide the second matrix by $ad-bc$ when this number is nonzero. If it vanishes, the columns of the original matrix cannot reach every target.

## Which arithmetic habits still work?

You can add same-shaped matrices entry by entry, and multiplication distributes over those sums. You can regroup a compatible product as $(AB)C=A(BC)$ because both sides send every input through $C$, then $B$, then $A$. Regrouping is different from changing the order.

For an $n$-by-$n$ matrix, the same test for invertibility appears in several forms. You need $n$ pivots, which leaves only the zero solution to $Ax=0$ and makes every $Ax=b$ uniquely solvable. A nonzero determinant is the numerical form of this test.

## Try it yourself

What does $BA$ do to $(1,1)$?

**Check your work.** Apply $A$ first to get $(2,1)$, then $B$ to get $(4,1)$. Compare that with $AB(1,1)=(3,1)$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/multiplication-and-inverse-matrices/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-3sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-3prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-3sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §§2.4–2.5. Printed pages 70–96 correspond to PDF pages 81–107 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/multiplication-and-inverse-matrices/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — [§1.4 PDF](https://math.mit.edu/~gs/linearalgebra/ila6/ila6_1_4.pdf) and [§2.2 PDF](https://math.mit.edu/~gs/linearalgebra/ila6/ila6_2_2.pdf).

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1&2\\0&1\end{bmatrix},B=\begin{bmatrix}2&0\\0&3\end{bmatrix}
$$

1. Compute $AB$ by columns.

2. Compute $BA$ and compare its action or size.

3. Invert $AB$ by elimination or exhibit a hidden input.

4. Solve $BAx=e_1$ completely.

### Questions 5–8

$$
A=\begin{bmatrix}1&2\\2&4\end{bmatrix},B=\begin{bmatrix}0&1\\1&0\end{bmatrix}
$$

5. Compute $AB$ by columns.

6. Compute $BA$ and compare its action or size.

7. Invert $AB$ by elimination or exhibit a hidden input.

8. Solve $BAx=e_1$ completely.

### Questions 9–12

$$
A=\begin{bmatrix}1&0&1\\0&1&1\end{bmatrix},B=\begin{bmatrix}1&0\\0&1\\0&0\end{bmatrix}
$$

9. Compute $AB$ by columns.

10. Compute $BA$ and compare its action or size.

11. Invert $AB$ by elimination or exhibit a hidden input.

12. Solve $BAx=e_1$ completely.

### Questions 13–16

$$
A=\begin{bmatrix}1&1\\1&-1\end{bmatrix},B=\begin{bmatrix}0&-1\\1&0\end{bmatrix}
$$

13. Compute $AB$ by columns.

14. Compute $BA$ and compare its action or size.

15. Invert $AB$ by elimination or exhibit a hidden input.

16. Solve $BAx=e_1$ completely.

### Challenges

17. Prove the reverse order rule by multiplying both ways.

18. Find nonzero square matrices with zero product.

19. Which two by two matrices commute with $\begin{bmatrix}1&0\\0&2\end{bmatrix}$?

20. Derive the inverse of $\begin{bmatrix}a&b\\c&d\end{bmatrix}$ when $ad-bc$ is nonzero.

---

Previous: [1.3 Elimination with matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-3/)

Next: [1.5 Saving elimination in LU](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-5/)
