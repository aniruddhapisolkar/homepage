---
title: "1.5 Saving elimination in LU"
description: "1.5 Saving elimination in LU in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Yesterday you solved $2x+y=5$ and $6x+5y=17$. Today the totals are 8 and 28. Do you have to figure out the elimination steps again?

Look at the first column. Yesterday we subtracted three copies of row one from row two because $6/2=3$. The numbers 5 and 17 had nothing to do with that decision. We can save the work.

## Save two things

First save the coefficient table after elimination. Subtracting three copies of $(2,1)$ from $(6,5)$ leaves $(0,2)$.

$$A=\begin{bmatrix}2&1\\6&5\end{bmatrix}\quad\longrightarrow\quad U=\begin{bmatrix}2&1\\0&2\end{bmatrix}.$$

The letter $U$ stands for upper triangular. Everything below the diagonal is zero. This makes the last equation easy to solve.

Next save the multiplier 3. Put it in the spot where we cleared the 6, in a separate lower triangular matrix $L$. Give $L$ ones on the diagonal.

$$L=\begin{bmatrix}1&0\\3&1\end{bmatrix}.$$

Why positive three when we subtracted? Multiply $LU$. The first row stays $(2,1)$. The second becomes $3(2,1)+(0,2)=(6,5)$. We're rebuilding the original matrix. Writing $A=LU$ is called a **factorization**.

## Use the factors on today's totals

Let $z=(x,y)$. We need $L(Uz)=(8,28)$. Give the intermediate answer $Uz$ a short name, $w$.

Start at the top of $Lw=(8,28)$. Row one gives $w_1=8$. Row two says $3w_1+w_2=28$, so $w_2=28-24=4$. These are the new totals after elimination.

Now start at the bottom of $Uz=(8,4)$. The last row says $2y=4$, so $y=2$. The first says $2x+2=8$, so $x=3$. Check the harder original row. We get $6(3)+5(2)=28$.

For a bigger matrix, store each multiplier under the pivot that produced it. If you need to exchange rows, record their order with a permutation matrix $P$. Swap any multipliers already stored in those rows too. Then $PA=LU$, so rearrange the totals to $Pb$ before the first solve.

## Why store multipliers when we could just solve again?

Clearing the first column of a large dense matrix means updating almost a whole square of entries. On the next pivot the square is one row and one column smaller. For $n$ rows we do roughly $1^2+2^2+\cdots+(n-1)^2$ multiply-and-subtract pairs. That's about $n^3/3$ pairs. Counting each multiplication and subtraction separately gives about $2n^3/3$ operations.

Once the factors are ready, solving the two triangular systems takes work proportional to $n^2$ per right side. Doubling the size roughly multiplies the factoring work by eight but a repeat solve by only four.

## See what a row exchange does

Suppose $A=\begin{bmatrix}0&2\\3&4\end{bmatrix}$. We can't clear the 3 using a zero pivot. Swap rows with $P=\begin{bmatrix}0&1\\1&0\end{bmatrix}$. Then $PA=\begin{bmatrix}3&4\\0&2\end{bmatrix}$ is already upper triangular, so here $L=I$. For totals $(6,15)$ use $(15,6)$ after the swap. The bottom equation gives $y=3$, then $x=1$. In computations even a tiny nonzero pivot can produce enormous multipliers. Choosing the largest available absolute entry in the pivot column is called partial pivoting.

## Separate the pivot sizes

Return to the opening factorization. Pull the pivots 2 and 2 out of $U$ by dividing each row by its own pivot. Now $A=LDU_1$ where $D$ is diagonal and $U_1$ has rows $(1,1/2),(0,1)$. Both triangular factors have ones down the diagonal. This separation becomes especially useful when the original matrix is symmetric.

## Try it yourself

Tomorrow the totals are $(2,6)$. What changes?

**Check your work.** The factors stay put. Subtract three times 2 from 6 to get zero. Now $2y=0$ and $2x+y=2$, giving $(1,0)$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/factorization-into-a-lu/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-4sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-4prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-4sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §2.6. Printed pages 97–108 correspond to PDF pages 108–119 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/factorization-into-a-lu/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§2.3–2.4.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1&3\\2&7\end{bmatrix}
$$

1. Find $P,L,U$ and verify the product.

2. Solve for a right side of all ones.

3. Find the last column of the inverse using the factors.

4. Factor the transpose using your result, specifying where the permutation goes.

### Questions 5–8

$$
A=\begin{bmatrix}0&2\\3&4\end{bmatrix}
$$

5. Find $P,L,U$ and verify the product.

6. Solve for a right side of all ones.

7. Find the last column of the inverse using the factors.

8. Factor the transpose using your result, specifying where the permutation goes.

### Questions 9–12

$$
A=\begin{bmatrix}2&1&0\\4&4&2\\2&3&5\end{bmatrix}
$$

9. Find $P,L,U$ and verify the product.

10. Solve for a right side of all ones.

11. Find the last column of the inverse using the factors.

12. Factor the transpose using your result, specifying where the permutation goes.

### Questions 13–16

$$
A=\begin{bmatrix}1&1&1\\2&2&3\\3&4&6\end{bmatrix}
$$

13. Find $P,L,U$ and verify the product.

14. Solve for a right side of all ones.

15. Find the last column of the inverse using the factors.

16. Factor the transpose using your result, specifying where the permutation goes.

### Challenges

17. Explain the positive sign of stored multipliers.

18. When does $\begin{bmatrix}a&1\\2&3\end{bmatrix}$ have two nonzero pivots without exchanges?

19. Prove uniqueness of unit lower and upper factors for invertible $A$ without swaps.

20. Derive the recurrence for pivots of a tridiagonal matrix with diagonal 2 and neighboring entries $-1$.

---

Previous: [1.4 Products and inverses](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-4/)

Next: [1.6 Transposes, permutations and vector spaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-6/)
