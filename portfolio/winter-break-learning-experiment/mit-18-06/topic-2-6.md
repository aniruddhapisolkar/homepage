---
title: "2.6 Determinant formulas and cofactors"
description: "2.6 Determinant formulas and cofactors in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

A three-by-three determinant can take a few elimination steps. But what if the first row is almost all zeros? We can use those zeros to turn the whole problem into one two-by-two calculation.

## Start with a small square

For two rows, multiply down the main diagonal and subtract the product on the other diagonal.

$$\det \begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc.$$

You can check this using elimination. When $a$ is nonzero, subtract $c/a$ copies of the first row from the second. The new diagonal is $a,d-cb/a$. Multiply to get $ad-bc$. When $a=0$, a row exchange gives the same formula with the appropriate sign.

Notice how each product picks exactly one number from each row and each column. We'll keep that rule for bigger squares.

## Follow one entry through the calculation

Look at this example. The only useful choice in the first row is 2. Choosing a zero would make the whole product zero.

$$A=\begin{bmatrix}0&2&0\\1&3&4\\2&0&5\end{bmatrix}.$$

We used row one and column two. Cover both with your fingers. What's left? From the middle row keep 1 and 4. From the bottom row keep 2 and 5.

$$\det \begin{bmatrix}1&4\\2&5\end{bmatrix}=1(5)-4(2)=-3.$$

That smaller determinant is called a **minor**. To turn it into a **cofactor**, attach a sign. Start with plus at the top left and alternate like a checkerboard.

$$\begin{bmatrix}+&-&+\\-&+&-\\+&-&+\end{bmatrix}.$$

Our 2 sits in a minus position. Its cofactor is therefore $-(-3)=3$. Multiply the original entry by its cofactor. We get $2(3)=6$. The other two entries contribute zero, so we're done.

## What if several entries survive?

Work across any one row or down any one column. For each entry, delete its row and column, take the smaller determinant, apply the checkerboard sign and multiply by the entry. Add the results. The signed minor in position $(i,j)$ is $C_{ij}=(-1)^{i+j}$ times the minor.

If you keep expanding, you get one term for every way to choose distinct columns down the rows. A three-by-three matrix has $3\cdot2\cdot1=6$ choices. To find a term's sign, count how many pairs of chosen column numbers are out of order. Odd gives minus. Even gives plus.

## Practice the sign rule without a checkerboard

Choose column 3 in row one, column 1 in row two and column 2 in row three. The list $(3,1,2)$ has two reversed pairs because 3 comes before both smaller numbers. So the term $a_{13}a_{21}a_{32}$ has a plus sign. The list $(2,1,3)$ has one reversal and gives a minus sign.

There are $n!$ possible lists for an $n$-by-$n$ matrix. Even for ten rows that exceeds three million terms. Expansion is most useful when zeros or a repeating structure remove most of the work.

## Turn a big determinant into a short recurrence

Let $D_n$ be the determinant of a square matrix with ones on the diagonal and immediately above and below it, zeros elsewhere. This pattern is called **tridiagonal**. The first row starts with $1,1$. Expanding at the first 1 leaves a copy one size smaller.

The second 1 has a minus sign. After deleting its row and column, the first remaining column has a single 1 on top. Expand there and you get a copy two sizes smaller. Thus $D_n=D_{n-1}-D_{n-2}$.

Start with $D_1=1$ and $D_2=0$. The next values are $-1,-1,0,1,1,0$. The starting pair is back, so the pattern repeats every six steps. Change the diagonal to 2 and both neighboring entries to $-1$ and the same reasoning gives $D_n=2D_{n-1}-D_{n-2}$.

## Try it yourself

Replace the top middle 2 with 5. Must you recompute its cofactor?

**Check your work.** No. That row is covered when we find the minor. The cofactor stays 3 and the determinant becomes $5(3)=15$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/determinant-formulas-and-cofactors/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-6sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-6prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-6sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §5.2. Printed pages 258–272 correspond to PDF pages 269–283 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/determinant-formulas-and-cofactors/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§5.1–5.2.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1&0&2\\3&4&0\\0&5&6\end{bmatrix}
$$

1. List surviving permutation products with signs.

2. Evaluate by expansion on a sparse row or column.

3. Compute all first-row cofactors and dot them with row two.

4. Replace entry $(1,2)$ by $t$ and solve for singularity.

### Questions 5–8

$$
A=\begin{bmatrix}0&0&1\\2&3&0\\4&1&2\end{bmatrix}
$$

5. List surviving permutation products with signs.

6. Evaluate by expansion on a sparse row or column.

7. Compute all first-row cofactors and dot them with row two.

8. Replace entry $(1,2)$ by $t$ and solve for singularity.

### Questions 9–12

$$
A=\begin{bmatrix}1&1&1\\1&2&4\\1&3&9\end{bmatrix}
$$

9. List surviving permutation products with signs.

10. Evaluate by expansion on a sparse row or column.

11. Compute all first-row cofactors and dot them with row two.

12. Replace entry $(1,2)$ by $t$ and solve for singularity.

### Questions 13–16

$$
A=\begin{bmatrix}2&-1&0&0\\-1&2&-1&0\\0&-1&2&-1\\0&0&-1&2\end{bmatrix}
$$

13. List surviving permutation products with signs.

14. Evaluate by expansion on a sparse row or column.

15. Compute all first-row cofactors and dot them with row two.

16. Replace entry $(1,2)$ by $t$ and solve for singularity.

### Challenges

17. Why are cofactors of a row independent of that row?

18. Prove the tridiagonal pattern in problem 13 satisfies $D_n=2D_{n-1}-D_{n-2}$.

19. Evaluate the determinant with rows $(1,x,x^2),(1,y,y^2),(1,z,z^2)$ by factoring.

20. Find the determinant of the permutation reversing $n$ coordinates.

---

Previous: [2.5 Properties of determinants](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-5/)

Next: [2.7 Cramer’s rule, inverse and volume](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-7/)
