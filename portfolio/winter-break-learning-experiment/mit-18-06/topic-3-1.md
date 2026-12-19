---
title: "3.1 Symmetric matrices and positive definiteness"
description: "3.1 Symmetric matrices and positive definiteness in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

Imagine drawing a circle on a rubber sheet. Pull the sheet from the sides until the circle is three times as wide. Leave its height alone. You can describe what happened in a sentence because we picked directions that line up with the stretch.

![In eigenvector coordinates a unit circle becomes an ellipse with radii three and one.](/homepage/static/images/linear-algebra/3.1.svg)

What if the stretch happened along a diagonal? The arithmetic in our usual horizontal and vertical coordinates would look more complicated. We can make it simple again by finding the directions of the stretch.

## Look for the easy directions

Consider this matrix. The numbers on opposite sides of the main diagonal match. That's what **symmetric** means, $A^T=A$.

$$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}.$$

Try $(1,1)$. It becomes $(3,3)$, three times as long. Try $(1,-1)$. It stays $(1,-1)$. These two diagonal directions are perpendicular because $1(1)+1(-1)=0$.

Divide each by $\sqrt2$ so both have length one. Call the results $q_1$ and $q_2$. The picture uses these directions as its horizontal and vertical axes. Now the diagonal stretch looks easy.

## Why symmetry matters

For a real symmetric matrix we can always find a complete set of perpendicular unit eigenvectors. All their eigenvalues are real. This statement is called the **spectral theorem**.

Here's one reason perpendicular directions appear. Suppose $Au=\lambda u$ and $Av=\mu v$. In $u^TAv$, applying $A$ on the right gives $\mu u^Tv$. Because $A$ is symmetric we can also write the same quantity as $(Au)^Tv=\lambda u^Tv$. If the two multipliers differ, the only way both answers can agree is for $u^Tv$ to be zero.

Put the unit eigenvectors in $Q$ and their multipliers in $D$. We get $A=QDQ^T$. The transpose works as the inverse because our axes are orthonormal.

## Does the matrix give a positive score in every direction?

Compute $x^TAx$ by first applying $A$, then taking the dot product with the starting vector. This number is a **quadratic form**. In our new axes write $x=c_1q_1+c_2q_2$. Applying $A$ triples only the first coordinate, so the dot product becomes

$$x^TAx=c_1(3c_1)+c_2(c_2)=3c_1^2+c_2^2.$$

It's positive for every nonzero $x$. We call such a symmetric matrix **positive definite**. In general each squared coordinate gets weighted by its eigenvalue. All positive weights give positive definiteness. Allowing zero weights as well gives positive semidefiniteness.

## Try it yourself

What if the first multiplier were $-3$?

**Check your work.** Choose $x=q_1$. The score would be $-3(1)^2+0=-3$. One negative direction is enough to rule out positive definiteness.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/symmetric-matrices-and-positive-definiteness/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 6

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}4&2\\2&1\end{bmatrix}
$$

1. Construct an orthonormal eigenbasis.

2. Express the quadratic form in eigenvector coordinates.

3. Find the largest and smallest values on the unit sphere and where they occur.

4. Find all real $t$ making $A+tI$ positive definite.

### Questions 5–8

$$
A=\begin{bmatrix}2&-1\\-1&2\end{bmatrix}
$$

5. Construct an orthonormal eigenbasis.

6. Express the quadratic form in eigenvector coordinates.

7. Find the largest and smallest values on the unit sphere and where they occur.

8. Find all real $t$ making $A+tI$ positive definite.

### Questions 9–12

$$
A=\begin{bmatrix}0&3\\3&0\end{bmatrix}
$$

9. Construct an orthonormal eigenbasis.

10. Express the quadratic form in eigenvector coordinates.

11. Find the largest and smallest values on the unit sphere and where they occur.

12. Find all real $t$ making $A+tI$ positive definite.

### Questions 13–16

$$
A=\begin{bmatrix}2&0&1\\0&3&0\\1&0&2\end{bmatrix}
$$

13. Construct an orthonormal eigenbasis.

14. Express the quadratic form in eigenvector coordinates.

15. Find the largest and smallest values on the unit sphere and where they occur.

16. Find all real $t$ making $A+tI$ positive definite.

### Challenges

17. Prove $B^TB$ is positive definite exactly for independent columns.

18. Show that the inverse of a symmetric positive definite matrix is positive definite.

19. Construct a symmetric positive square root of $\begin{bmatrix}5&4\\4&5\end{bmatrix}$.

20. Can a symmetric matrix with all positive entries have a negative eigenvalue? Prove your answer.

---

Previous: [2.11 Markov matrices and Fourier series](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-11/)

Next: [3.2 Complex matrices and the fast Fourier transform](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-2/)
