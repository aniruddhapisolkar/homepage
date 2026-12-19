---
title: "3.8 Left and right inverses and the pseudoinverse"
description: "3.8 Left and right inverses and the pseudoinverse in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

A sensor measures one number $x$ and prints two readings, $x$ and $2x$. One day the display says $(1,3)$. The first reading suggests $x=1$. The second suggests $x=1.5$. Which value should we use?

There is no exact answer. We need a rule for deciding which estimate fits best. Later we'll meet the opposite problem, where many answers fit perfectly and we need to choose one.

## Too many readings

All perfect readings lie on the line through $a=(1,2)$. Find the point on that line closest to $b=(1,3)$. The projection formula gives the number of steps along $a$.

$$\hat x=\frac{a^Tb}{a^Ta}=\frac{1(1)+2(3)}{1^2+2^2}=\frac75.$$

The predicted readings are $(1.4,2.8)$. The error is $(-0.4,0.2)$. Its dot product with $(1,2)$ is zero, so we've found the closest point.

Our recovery rule is the row $(1,2)/5$. Apply it to any perfect pair $(x,2x)$ and we get $(x+4x)/5=x$. We call it a **left inverse** because the recovery matrix goes to the left of the sensor matrix, $LA=I$.

## Too many possible inputs

Now suppose the sensor takes two numbers and prints just $x_1+2x_2$. It prints 7. The pairs $(7,0)$ and $(1,3)$ both work. Which solution has the smallest length?

![The shortest path from zero to x + 2y = 7 ends at (1.4, 2.8).](/homepage/static/images/linear-algebra/3.8.svg)

The shortest trip from zero to the line meets it at a right angle. To move along the line we could add $(2,-1)$, since that changes the reading by zero. The direction $(1,2)$ is perpendicular to that move. So look for a solution of the form $t(1,2)$.

Substitute into the equation. We get $t+2(2t)=7$, so $t=7/5$. The shortest pair is $(7/5,14/5)$. Every other solution adds a perpendicular piece and therefore increases the squared length.

The column $(1,2)/5$ turns any reading into a pair that works. It is a **right inverse** because multiplying the sensor matrix by this column gives $AR=I$.

## One rule for both problems

The **pseudoinverse** $A^+$ answers two questions in order. First, which predictions get closest to the data? Second, among inputs giving that best prediction, which is shortest?

For independent columns use $A^+=(A^TA)^{-1}A^T$. For independent rows use $A^+=A^T(AA^T)^{-1}$. The two sensor calculations show where the denominator 5 comes from in each case.

For any matrix, start with $A=U\Sigma V^T$. Undo every nonzero stretch by taking its reciprocal. Leave zero stretches at zero because the data can't tell us what was lost. Transpose the rectangular shape of $\Sigma$ to get $\Sigma^+$. Then

$$A^+=V\Sigma^+U^T.$$

The answer $A^+b$ lives in the input space. Multiply once more by $A$ to get the fitted readings $AA^+b$. The other product $A^+A$ removes any invisible part of an input by projecting it onto the row space.

## When can we undo a matrix on one side?

If $LA=I$, then $Ax=0$ forces $x=LAx=0$. The columns must be independent. If $AR=I$, every output $b$ can be reached by choosing $x=Rb$. The rows must be independent. Both are possible at once only for a square invertible matrix.

One-sided inverses can be plentiful. For the sensor column $(1,2)$, the row $(1,0)$ recovers perfect inputs, as does $(0,1/2)$. On noisy readings $(1,3)$ they disagree. The pseudoinverse uses both readings and minimizes the squared residual.

## Why the shortest answer is unique

Split any input into a row-space part and a nullspace part. Dropping the nullspace part leaves the output unchanged and can only shorten the input. Could two different row-space inputs give the same output? Their difference would belong to both the row space and the nullspace. Those spaces are perpendicular, so the difference must be zero.

This is the piece of $A$ we can always undo. It sends the row space one-to-one onto the column space. The pseudoinverse first projects data into that column space and then reverses this pairing.

## Try a matrix that fails both inverse tests

Let $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}=uu^T$ with $u=(1,2)$. Its only positive singular value is $u^Tu=5$. The unit direction on both sides is $u/\sqrt5$. Reciprocate the stretch to get $A^+=uu^T/25$.

For $b=(1,1)$ the result is $(3,6)/25$. Multiplying back gives $(3,6)/5$. The remaining error $(2,-1)/5$ is perpendicular to $u$, so the fit is best. Every other best input adds some multiple of $(-2,1)$, increasing the length. Here $AA^+=A^+A=uu^T/5$. In general these two orthogonal projections can even have different sizes.

## Why MIT also assigns a section about choosing a basis

The same transformation can look simple or complicated depending on the coordinates. In singular-vector coordinates the pseudoinverse divides by each positive stretch. In a Jordan basis a repeated eigenvalue can come with a short chain. In a Fourier basis a circular shift becomes diagonal.

For example, shift $(1,i,-1,-i)$ one place to the right, wrapping around. The result $(-i,1,i,-1)$ is $-i$ times the original vector. Any weighted sum of circular shifts, called a **circulant** operator, has the same Fourier directions as eigenvectors. In those coordinates you just multiply by the corresponding weights evaluated at the shift eigenvalues.

For functions, changing basis can simplify a fit. On $[-1,1]$, start with $1,t,t^2$. The last function overlaps the constant because its average is $1/3$. Subtract that average. Now $1,t,t^2-1/3$ are mutually orthogonal under ordinary integration. Rescale the third by $3/2$ to get the second Legendre polynomial. With the weight $1/\sqrt{1-t^2}$ instead, the Chebyshev polynomials $T_k(\cos\theta)=\cos(k\theta)$ are orthogonal. Substituting $t=\cos\theta$ turns their weighted dot products into ordinary cosine integrals from zero to $\pi$.

## Try it yourself

A machine sends $(x,y)$ to $(2x,0)$. What does its pseudoinverse return for $(6,5)$?

**Check your work.** Match the 6 by taking $x=3$. No input can reproduce the 5. The second input changes nothing, so choose $y=0$ for the shortest answer, $(3,0)$.

For more on the calculation itself, revisit fifth-edition §7.2, printed pages 371–381 (PDF pages 382–392), and the MIT lecture summary below.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/left-and-right-inverses-pseudoinverse/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-8sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-8prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-8sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §8.3. Printed pages 421–430 correspond to PDF pages 432–441 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/left-and-right-inverses-pseudoinverse/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §4.5 and §7.1. MIT’s summary treats the pseudoinverse directly.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1\\2\\2\end{bmatrix},b=(1,0,3)
$$

1. Decide which one-sided inverses exist and why.

2. Compute $A^+$ and both projection matrices.

3. Find the shortest least squares solution and its residual.

4. Describe all least squares solutions and verify minimum length by orthogonality.

### Questions 5–8

$$
A=\begin{bmatrix}1&1&0\\0&1&1\end{bmatrix},b=(1,3)
$$

5. Decide which one-sided inverses exist and why.

6. Compute $A^+$ and both projection matrices.

7. Find the shortest least squares solution and its residual.

8. Describe all least squares solutions and verify minimum length by orthogonality.

### Questions 9–12

$$
A=\begin{bmatrix}1&2\\2&4\end{bmatrix},b=(1,1)
$$

9. Decide which one-sided inverses exist and why.

10. Compute $A^+$ and both projection matrices.

11. Find the shortest least squares solution and its residual.

12. Describe all least squares solutions and verify minimum length by orthogonality.

### Questions 13–16

$$
A=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix},b=(2,0,1)
$$

13. Decide which one-sided inverses exist and why.

14. Compute $A^+$ and both projection matrices.

15. Find the shortest least squares solution and its residual.

16. Describe all least squares solutions and verify minimum length by orthogonality.

### Challenges

17. Find all left inverses of the column $(1,2)$ and identify the shortest row.

18. Prove $AA^+A=A$ from the SVD.

19. Show that the pseudoinverse of the transpose equals the transpose of the pseudoinverse.

20. Explain what happens to the shortest solution for $A=\begin{bmatrix}1&0\\0&t\end{bmatrix}$ and $b=(1,1)$ as $t$ approaches zero and at zero.

---

Previous: [3.7 Change of basis and image compression](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-7/)

Next: [Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/)
