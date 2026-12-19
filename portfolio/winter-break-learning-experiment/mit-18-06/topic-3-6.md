---
title: "3.6 Linear transformations and their matrices"
description: "3.6 Linear transformations and their matrices in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

Can a matrix take a derivative? Try differentiating $4+3t+2t^2$ by hand. The constant disappears, $3t$ becomes 3 and $2t^2$ becomes $4t$. The answer is $3+4t$.

Now look only at the coefficients. We started with $(4,3,2)$ and ended with $(3,4)$. The operation dropped the first number, kept the second and doubled the third. A matrix can do that.

## Decide what the numbers mean

For the input, agree to list the amounts of $1,t,t^2$ in that order. For the output, we need only $1,t$ because the derivative has degree at most one.

This choice matters. The pair $(3,4)$ means $3+4t$ in the output basis. If we had listed $t$ first, the same pair would have meant $3t+4$.

## Build the matrix one column at a time

Start with the first input basis element, 1. Its derivative is zero, so the first output column is $(0,0)$.

Next differentiate $t$. The answer is 1, meaning one constant and no $t$. The second column is $(1,0)$.

Finally differentiate $t^2$. The answer is $2t$, so write $(0,2)$ in the last column. Put the columns together and try the opening polynomial.

$$\begin{bmatrix}0&1&0\\0&0&2\end{bmatrix}\begin{bmatrix}4\\3\\2\end{bmatrix}=\begin{bmatrix}3\\4\end{bmatrix}.$$

There are two rows because the answer needs two coefficients. There are three columns because the input needs three.

## Why do three tests cover every polynomial here?

Differentiation respects addition and constant multiples. If $D$ means “take the derivative,” then

$$D(a+bt+ct^2)=aD(1)+bD(t)+cD(t^2).$$

This property defines a **linear transformation**. Once we know what the transformation does to each basis element, we can rebuild its effect on every input by combining the answers with the original weights.

## Which answers can we get?

The **kernel** is the collection of inputs sent to zero. In this example it's all constant polynomials. Changing the 4 in our example to 400 wouldn't affect the derivative.

The **range** is the collection of possible answers. Want $r+st$? Start with $rt+(s/2)t^2$. Differentiating gives exactly what you wanted. So the range is all polynomials of degree at most one.

In the practice problems we sometimes keep the same three-element basis on both sides. If the answer has no $t^2$ term, record a zero in that position. This lets you apply the same matrix twice.

## Test a rule before you build its matrix

A rule that adds a fixed nonzero vector fails immediately. It moves zero, while every linear map must send zero to zero. Passing that first test isn't enough. Squaring sends zero to zero, but $T(2)=4$ differs from $2T(1)=2$.

For a rule that passes, try rotating the plane through angle $\theta$. The horizontal unit arrow goes to $(\cos\theta,\sin\theta)$. The vertical unit arrow points a quarter turn farther, so it goes to $(-\sin\theta,\cos\theta)$. These are the columns of the rotation matrix.

$$R_\theta=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}.$$

Two successive rotations add their angles. Multiply $R_\alpha R_\beta$ and read the top left entry to recover $\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$.

## Change the basis on just one side

Project onto the diagonal $y=x$. In standard coordinates both unit arrows land at $(1/2,1/2)$. The matrix has four entries equal to $1/2$. In axes along and perpendicular to the diagonal, the very same operation keeps the first coordinate and zeros the second.

More generally, let $V$ contain the input basis and $W$ the output basis in ordinary coordinates. Convert the input with $V$, apply $A$, then convert back with $W^{-1}$. The new matrix is $W^{-1}AV$. The two bases needn't match. That's how the SVD can simplify a rectangular transformation.

## Try it yourself

What matrix column corresponds to $t^3$ if we extend the input basis by one term and use $1,t,t^2$ for the output?

**Check your work.** The derivative is $3t^2$. Write $(0,0,3)$ in the fourth column.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/linear-transformations-and-their-matrices/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-6sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-6prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-6sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §8.1. Printed pages 401–410 correspond to PDF pages 412–421 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/linear-transformations-and-their-matrices/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§8.1–8.2.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
T(p)=p'
$$

1. On polynomials of degree at most two verify linearity and build the matrix using $1,t,t^2$ on both sides.

2. Find bases for kernel and range.

3. Find all preimages of $1+t$.

4. Compute the rank and kernel of $T^2$.

### Questions 5–8

$$
T(p)=p(t+1)-p(t)
$$

5. On polynomials of degree at most two verify linearity and build the matrix using $1,t,t^2$ on both sides.

6. Find bases for kernel and range.

7. Find all preimages of $1+t$.

8. Compute the rank and kernel of $T^2$.

### Questions 9–12

$$
T(p)=p(0)+p(1)t
$$

9. On polynomials of degree at most two verify linearity and build the matrix using $1,t,t^2$ on both sides.

10. Find bases for kernel and range.

11. Find all preimages of $1+t$.

12. Compute the rank and kernel of $T^2$.

### Questions 13–16

$$
T(p)=tp'-2p
$$

13. On polynomials of degree at most two verify linearity and build the matrix using $1,t,t^2$ on both sides.

14. Find bases for kernel and range.

15. Find all preimages of $1+t$.

16. Compute the rank and kernel of $T^2$.

### Challenges

17. Explain why $T(p)=p^2$ fails linearity even with larger output space.

18. Find the matrix of reflection across $y=2x$ in standard coordinates.

19. Represent transposition on two by two matrices in the ordered basis $E_{11},E_{12},E_{21},E_{22}$ of single-entry matrices.

20. Prove an injective linear map between spaces of equal finite dimension is onto.

---

Previous: [3.5 Singular value decomposition](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-5/)

Next: [3.7 Change of basis and image compression](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-7/)
