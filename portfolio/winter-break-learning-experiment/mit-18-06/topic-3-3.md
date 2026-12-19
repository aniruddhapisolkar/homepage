---
title: "3.3 Positive definite matrices and minima"
description: "3.3 Positive definite matrices and minima in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

If you know how to complete a square, you already know how to find the bottom of some curved surfaces. Start with $x^2-6x$. Rewrite it as $(x-3)^2-9$. A square can't go below zero, so the lowest value is $-9$ at $x=3$.

Now suppose you can move in two directions. Your height is

$$f(x,y)=2x^2+2xy+2y^2-6x.$$

The $xy$ term ties the directions together. How can we find the lowest point without testing every pair?

## Find a candidate

At the bottom, a tiny move in either direction should have zero first-order slope. Hold $y$ fixed and differentiate with respect to $x$. You get $4x+2y-6$. Hold $x$ fixed instead and you get $2x+4y$.

Set both slopes to zero and divide by two.

$$2x+y=3,\qquad x+2y=0.$$

The second equation gives $x=-2y$. Put that into the first to get $-3y=3$. So $y=-1$ and $x=2$. Substituting into the original expression gives $8-4+2-12=-6$.

![The low point is (2, −1). The smaller ellipse is one unit above it, the larger four units above.](/homepage/static/images/linear-algebra/3.3.svg)

A flat spot could also be a hilltop or a saddle. We still have to check what happens when we move away.

## Measure the change in height

Move $h$ units in the first direction and $k$ in the second. Put $x=2+h$ and $y=-1+k$ into the formula. After expanding, all the terms with just one power of $h$ or $k$ cancel because both slopes were zero.

$$f(2+h,-1+k)=-6+2h^2+2hk+2k^2.$$

Complete the square using the first two terms of the change.

$$2h^2+2hk+2k^2=2(h+k/2)^2+\tfrac32 k^2.$$

Both pieces are nonnegative. They can vanish together only if $k=0$ and $h=0$. So every actual move takes us higher. We've proved the point is the unique minimum.

## Replace the expansion with a matrix test

Let $z=(x,y)$, $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$ and $b=(3,0)$. Then $f(z)=z^TAz-2b^Tz$. Each off-diagonal 1 contributes one $xy$, which explains the coefficient 2.

The slope equations say $Ap=b$. At such a point $p$, a move $v$ changes the height by exactly $v^TAv$. This is why positive definiteness guarantees a minimum.

The numbers 2 and $3/2$ in our squares are also the pivots of $A$ under elimination without swaps. For a symmetric matrix, all positive pivots in that elimination guarantee positive definiteness. A direction with a negative quadratic value lets the function fall without bound as you go farther.

## Use curvature when the function isn't quadratic

At a stationary point both first derivatives vanish. The next question is how those slopes change. Put the second derivatives into the **Hessian**. For two smooth variables it looks like

$$H=\begin{bmatrix}f_{xx}&f_{xy}\\f_{yx}&f_{yy}\end{bmatrix}.$$

Near the stationary point, the change in height is approximately $\tfrac12 v^THv$ for a small move $v$. For our original quadratic the approximation is exact and $H=2A$. A positive definite Hessian guarantees a strict local minimum. A negative definite one gives a local maximum. If the form takes both signs we have a saddle.

For example $f=x^2-y^2$ has zero slope at the origin. Moving along $x$ raises the height while moving along $y$ lowers it. The Hessian has diagonal entries 2 and $-2$. A zero eigenvalue can leave the test undecided. Both $x^2+y^4$ and $x^2-y^4$ have the same Hessian at zero. Only the first has a minimum there.

## Read a contour from the eigenvalues

Take the level curve $v^TAv=1$ for the earlier matrix. In perpendicular eigenvector coordinates the equation is $3s^2+t^2=1$. Setting $t=0$ gives a radius $1/\sqrt3$. Setting $s=0$ gives radius 1. The larger eigenvalue points along the shorter axis because height grows faster there.

The same idea explains a flat direction. If $A$ is positive semidefinite and $Ap=b$ has a solution, every point $p+v$ with $Av=0$ is also a minimum. If $b$ has a component along a null direction, the quadratic cost stays fixed there while the linear term can keep decreasing.

## Try it yourself

If the change in height is $(h+k)^2$, is the lowest point unique?

**Check your work.** No. Every move with $h=-k$ leaves the height unchanged. There's a whole line of equally low points.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/positive-definite-matrices-and-minima/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-3sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-3prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-3sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §6.5. Printed pages 350–363 correspond to PDF pages 361–374 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/positive-definite-matrices-and-minima/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§6.3 and 9.1.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}3&1\\1&2\end{bmatrix},b=(1,2)
$$

1. Write out $f(z)=z^TAz-2b^Tz$ and complete squares.

2. Find all stationary points by solving $Az=b$.

3. Determine the infimum and whether it is attained.

4. Minimize on the line $z_1+z_2=1$ or show unboundedness.

### Questions 5–8

$$
A=\begin{bmatrix}1&2\\2&4\end{bmatrix},b=(1,2)
$$

5. Write out $f(z)=z^TAz-2b^Tz$ and complete squares.

6. Find all stationary points by solving $Az=b$.

7. Determine the infimum and whether it is attained.

8. Minimize on the line $z_1+z_2=1$ or show unboundedness.

### Questions 9–12

$$
A=\begin{bmatrix}1&2\\2&4\end{bmatrix},b=(0,1)
$$

9. Write out $f(z)=z^TAz-2b^Tz$ and complete squares.

10. Find all stationary points by solving $Az=b$.

11. Determine the infimum and whether it is attained.

12. Minimize on the line $z_1+z_2=1$ or show unboundedness.

### Questions 13–16

$$
A=\begin{bmatrix}2&3\\3&2\end{bmatrix},b=(1,-1)
$$

13. Write out $f(z)=z^TAz-2b^Tz$ and complete squares.

14. Find all stationary points by solving $Az=b$.

15. Determine the infimum and whether it is attained.

16. Minimize on the line $z_1+z_2=1$ or show unboundedness.

### Challenges

17. Derive the positive definiteness test for $\begin{bmatrix}a&b\\b&c\end{bmatrix}$.

18. Find the range of $t$ giving a positive definite three by three matrix with ones on the diagonal and $t$ elsewhere.

19. Show why a singular positive semidefinite matrix requires $b$ in its range for a minimum.

20. Derive the minimum value for general symmetric positive definite $A$.

---

Previous: [3.2 Complex matrices and the fast Fourier transform](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-2/)

Next: [3.4 Similar matrices and Jordan form](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-4/)
