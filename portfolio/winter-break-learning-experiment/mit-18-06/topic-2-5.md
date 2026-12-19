---
title: "2.5 Properties of determinants"
description: "2.5 Properties of determinants in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Draw a square one unit wide and one unit tall. Pull it sideways until it's three units wide. Then stretch it upward until it's two units tall. How many copies of the original square fit inside?

![A single unit square becomes a rectangle three units wide and two high.](/homepage/static/images/linear-algebra/2.5.svg)

The area grew by a factor of six. The matrix for that stretch has columns $(3,0)$ and $(0,2)$. Its **determinant** is 6.

## Why can an area calculation give a negative number?

Imagine the first arrow pointing east and the second north. To turn from the first to the second you go counterclockwise. Exchange the arrows. Now the same turn goes clockwise.

The area stayed the same, but we reversed the order of the directions. The determinant records this reversal with a minus sign. The ordinary area is the absolute value. In three dimensions the same idea measures signed volume.

If the arrows land on one line, the square flattens completely. Area becomes zero. This is also when a square matrix loses a direction and can't be inverted.

## Calculate by clearing a column

Take $A=\begin{bmatrix}2&3\\4&5\end{bmatrix}$. Subtract twice row one from row two. The new bottom row is $(4-4,5-6)=(0,-1)$.

$$\begin{bmatrix}2&3\\4&5\end{bmatrix}\longrightarrow\begin{bmatrix}2&3\\0&-1\end{bmatrix}.$$

Why is this allowed? Picture sliding the top of a rectangle sideways while keeping the base and height fixed. It leans into a parallelogram, but base times height stays the same. Adding a multiple of one row to another is this kind of shear.

The new first column points straight right by two. The second ends one unit below the horizontal axis. Its sideways reach of three doesn't affect the height. The signed area is $2(-1)=-2$.

## Keep track of your operations

For a triangular matrix, multiply the diagonal entries. While getting there, adding a multiple of one row to another leaves the determinant alone. Each row exchange reverses its sign. Scaling one row by a factor scales the determinant by that factor, so undo that factor when reporting the original value.

These rules also work on columns because $\det(A^T)=\det A$. Doing two transformations in sequence multiplies their signed scale factors, which explains $\det(AB)=\det A\det B$.

## Rebuild the rules from three starting facts

The identity has determinant one. Swapping two rows reverses the sign. And if all other rows stay fixed, the determinant depends linearly on the one row you're changing.

That last rule means we can split a single row into two pieces and add the two resulting determinants. For example, hold the bottom row $(3,4)$ fixed and split the top row $(2,1)$ into $(2,0)+(0,1)$. The two determinants are 8 and $-3$. Their sum is 5, exactly $2(4)-1(3)$.

Two identical rows force zero because swapping them makes the determinant equal its own negative. A zero row forces zero by scaling. Adding a multiple of one row to another contributes an extra determinant with repeated rows. That's the algebra behind the shear rule.

## Watch what happens when every row changes

Doubling one row doubles the determinant. Doubling a whole three-by-three matrix doubles three rows, so the determinant grows by $2^3=8$. In general $\det(cA)=c^n\det A$ for an $n$-by-$n$ matrix. The rule for one row does **not** imply $\det(A+B)=\det A+\det B$. Try $A=B=I$ in two dimensions. The two sides give 4 and 2.

For invertible $A$, take determinants of $AA^{-1}=I$. The inverse must have determinant $1/\det A$. For orthogonal $Q$, $Q^TQ=I$ gives $(\det Q)^2=1$. The sign tells us whether orientation reversed.

## Try it yourself

A row exchange followed by row additions gives diagonal entries 2, 3 and 4 in an upper triangular matrix. What was the original determinant?

**Check your work.** The final value is $2\cdot3\cdot4=24$. Undo the one sign change to get $-24$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/properties-of-determinants/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-5sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-5prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-5sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §5.1. Printed pages 247–257 correspond to PDF pages 258–268 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/properties-of-determinants/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§5.1–5.3.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}0&2\\3&1\end{bmatrix}
$$

1. Compute the determinant by row operations tracking every sign.

2. Find $\det(-2A^TA)$ without forming the product.

3. Determine the effect of replacing the first two rows by their sum and difference in that order.

4. Evaluate $\det(A+tI)$ and identify real singular shifts.

### Questions 5–8

$$
A=\begin{bmatrix}1&2&3\\2&5&8\\3&8&13\end{bmatrix}
$$

5. Compute the determinant by row operations tracking every sign.

6. Find $\det(-2A^TA)$ without forming the product.

7. Determine the effect of replacing the first two rows by their sum and difference in that order.

8. Evaluate $\det(A+tI)$ and identify real singular shifts.

### Questions 9–12

$$
A=\begin{bmatrix}2&1&0\\1&2&1\\0&1&2\end{bmatrix}
$$

9. Compute the determinant by row operations tracking every sign.

10. Find $\det(-2A^TA)$ without forming the product.

11. Determine the effect of replacing the first two rows by their sum and difference in that order.

12. Evaluate $\det(A+tI)$ and identify real singular shifts.

### Questions 13–16

$$
A=\begin{bmatrix}1&2&0\\0&3&1\\4&0&1\end{bmatrix}
$$

13. Compute the determinant by row operations tracking every sign.

14. Find $\det(-2A^TA)$ without forming the product.

15. Determine the effect of replacing the first two rows by their sum and difference in that order.

16. Evaluate $\det(A+tI)$ and identify real singular shifts.

### Challenges

17. Show an odd-dimensional skew-symmetric matrix has determinant zero.

18. Why must an orthogonal matrix have determinant of magnitude one?

19. Prove that an invertible matrix and its inverse have reciprocal determinants.

20. Find two matrices for which the determinant of the sum differs from the sum of determinants.

---

Previous: [2.4 Orthogonal matrices and Gram–Schmidt](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-4/)

Next: [2.6 Determinant formulas and cofactors](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-6/)
