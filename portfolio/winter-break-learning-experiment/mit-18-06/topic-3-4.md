---
title: "3.4 Similar matrices and Jordan form"
description: "3.4 Similar matrices and Jordan form in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

A machine takes a point $(x,y)$ and returns $(2x,3y)$. Describe it in a coordinate system that lists the vertical direction first. You'd now write the rule as $(3a,2b)$, where $a$ is vertical and $b$ is horizontal. Did the machine change?

Only the labels changed. The same physical motion can have several different matrices.

## Translate in, apply the rule, translate out

Suppose the columns of $S$ are your new basis vectors written in the old coordinates. If your new coordinates are $c$, the actual vector in the old system is $Sc$.

Apply the old matrix $A$ to get $ASc$. To read that answer in your new system, multiply by $S^{-1}$. The matrix you see in the new system is

$$B=S^{-1}AS.$$

We call $A$ and $B$ **similar**. For the opening example $S$ swaps the two axes, so it also undoes itself. The diagonal entries trade places, but the two multipliers are still 2 and 3.

## What if no choice of axes makes the rule diagonal?

Consider $A=\begin{bmatrix}2&1\\0&2\end{bmatrix}$. Its characteristic polynomial is $(2-\lambda)^2$. The root 2 occurs twice. This count is the **algebraic multiplicity**.

Solve $Av=2v$. The first equation is $2x+y=2x$, so $y=0$. Only the horizontal direction works. The dimension of this eigenspace is one, called the **geometric multiplicity**. We need two basis vectors and have only one independent eigenvector.

## Keep track of the extra movement

Apply $A$ to a vertical unit step $e_2=(0,1)$. We get $(1,2)$. That's twice the vertical step plus one horizontal step. Take away the doubling and what's left is $e_1=(1,0)$.

$$N=A-2I=\begin{bmatrix}0&1\\0&0\end{bmatrix},\qquad Ne_2=e_1,\qquad Ne_1=0.$$

So $N$ moves down a short chain, from $e_2$ to $e_1$ to zero. Applying $N$ twice gives zero for any input. Our matrix is a **Jordan block**. The 1 above the diagonal records the extra step.

For instance, $A^2=(2I+N)^2=4I+4N$ because $N^2=0$. In $k$ factors we can choose one $N$ in $k$ places, giving $A^k=2^kI+k2^{k-1}N$.

Over the complex numbers every square matrix can be written in a basis of chains. For one eigenvalue, the nullity of $A-\lambda I$ counts its chains. Each increase in nullity for the next power counts how many chains reach that length. Here the nullities 1 and 2 mean one chain reaches length two.

## What can a coordinate change never alter?

Write $B=S^{-1}AS$. Then $B-\lambda I=S^{-1}(A-\lambda I)S$. Taking determinants cancels the factors $\det S$ and $1/\det S$. The characteristic polynomials agree. In particular the trace and determinant agree too.

If $Av=\lambda v$, the corresponding vector in the new coordinates is $S^{-1}v$. This gives a reversible match between eigenspaces. It explains why the identity and a shear can have identical characteristic polynomials and still fail to be similar.

If two matrices have the same distinct eigenvalues, each has a full eigenbasis over a field containing those roots. Write each in its eigenbasis, ordering the roots the same way. Both become the same diagonal matrix, proving similarity.

## Build a chain when the extra entry isn't one

Take $A=\begin{bmatrix}3&2\\0&3\end{bmatrix}$. Let $N=A-3I$. The horizontal step $v=(1,0)$ satisfies $Nv=0$. To get the standard Jordan block we want a second vector $w$ with $Nw=v$. Since $N(x,y)=(2y,0)$, choose $w=(0,1/2)$.

With $S=[v\ w]$, the columns of $AS$ are $3v$ and $v+3w$. So $S^{-1}AS=\begin{bmatrix}3&1\\0&3\end{bmatrix}$. The 2 disappeared because we changed the scale of the second basis vector.

For a larger example, suppose successive nullities of $N,N^2,N^3,N^4$ are $3,5,6,6$. The increases are $3,2,1,0$. Three chains start, two reach length two, and one reaches length three. The block sizes are 3, 2 and 1.

## What survives when positive matrices are combined?

A symmetric positive definite matrix has a symmetric positive definite inverse. Its perpendicular eigenvectors stay the same and the eigenvalues become their positive reciprocals. Adding two positive definite matrices also works. For a nonzero $x$, the score $x^T(A+B)x$ is the sum of two positive numbers. This argument needs no assumption that the two matrices share eigenvectors.

## Try it yourself

Would $2I$ be similar to our example?

**Check your work.** No. Every direction is an eigenvector of $2I$. An invertible coordinate change can't turn two independent eigenvectors into just one.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/similar-matrices-and-jordan-form/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-4sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-4prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-4sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §6.2. Printed pages 304–318 correspond to PDF pages 315–329 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/similar-matrices-and-jordan-form/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §8.3 and Appendix 5.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}3&2\\0&3\end{bmatrix}
$$

1. Find each eigenvalue and its geometric and algebraic multiplicities.

2. Use nullities of powers to predict block sizes.

3. Construct $S$ and check $AS=SJ$ for Jordan form $J$.

4. Compute $A^k$ for positive $k$ using the blocks.

### Questions 5–8

$$
A=\begin{bmatrix}2&1&0\\0&2&1\\0&0&2\end{bmatrix}
$$

5. Find each eigenvalue and its geometric and algebraic multiplicities.

6. Use nullities of powers to predict block sizes.

7. Construct $S$ and check $AS=SJ$ for Jordan form $J$.

8. Compute $A^k$ for positive $k$ using the blocks.

### Questions 9–12

$$
A=\begin{bmatrix}1&1&1\\0&1&0\\0&0&1\end{bmatrix}
$$

9. Find each eigenvalue and its geometric and algebraic multiplicities.

10. Use nullities of powers to predict block sizes.

11. Construct $S$ and check $AS=SJ$ for Jordan form $J$.

12. Compute $A^k$ for positive $k$ using the blocks.

### Questions 13–16

$$
A=\begin{bmatrix}3&1&0\\0&3&0\\0&0&2\end{bmatrix}
$$

13. Find each eigenvalue and its geometric and algebraic multiplicities.

14. Use nullities of powers to predict block sizes.

15. Construct $S$ and check $AS=SJ$ for Jordan form $J$.

16. Compute $A^k$ for positive $k$ using the blocks.

### Challenges

17. Show that similarity preserves rank of every polynomial in the matrix.

18. Give two nonsimilar matrices with equal trace and determinant in dimension two.

19. Determine block sizes for a nilpotent matrix with successive nullities 3, 5, 6, 6.

20. Prove a diagonalizable nilpotent matrix must vanish.

---

Previous: [3.3 Positive definite matrices and minima](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-3/)

Next: [3.5 Singular value decomposition](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-5/)
