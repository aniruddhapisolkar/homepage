---
title: "2.8 Eigenvalues and eigenvectors"
description: "2.8 Eigenvalues and eigenvectors in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Swap the two numbers in $(2,1)$. You get $(1,2)$. Draw arrows from the origin to those two points and you'll see that the arrow has turned.

Now swap the numbers in $(1,1)$. Nothing happens. Try $(1,-1)$. It becomes $(-1,1)$, exactly the same arrow pointing backward.

![The first point stays fixed. The second reverses direction. The third changes direction.](/homepage/static/images/linear-algebra/2.8.svg)

What makes the last two arrows special? Both stay on the same line through the origin. We could describe the whole change just by multiplying the original arrow by a number.

## Give the arrow and the multiplier names

A nonzero vector $v$ is an **eigenvector** of $A$ when applying $A$ has the same effect as multiplying $v$ by a single number $\lambda$. That number is the **eigenvalue**.

$$Av=\lambda v.$$

For the swap, $(1,1)$ has eigenvalue 1. The arrow $(1,-1)$ has eigenvalue $-1$. Any nonzero multiple of either arrow also works. An eigenvalue of zero means the arrow collapses to zero. We exclude the zero input because it would satisfy the equation for every multiplier.

## Find the multipliers without guessing

The swap matrix is $A=\begin{bmatrix}0&1\\1&0\end{bmatrix}$. We want $Av-\lambda v=0$. Since the identity matrix $I$ leaves $v$ unchanged, we can write this as $(A-\lambda I)v=0$.

We need a nonzero answer. That means the new matrix must lose a direction. From determinants we know exactly how to test this.

$$\det \begin{bmatrix} -\lambda&1\\1&-\lambda\end{bmatrix}=\lambda^2-1=0.$$

This expression before setting it to zero is a **characteristic polynomial** (using the $\det(A-\lambda I)$ convention). Factor it into $(\lambda-1)(\lambda+1)$. The only possible multipliers are 1 and $-1$.

## Return to the arrows

For $\lambda=1$, the first row says $-x+y=0$. So $y=x$, which gives the line through $(1,1)$. For $\lambda=-1$, the first row says $x+y=0$, giving the other diagonal. Each solution space, including zero, is an **eigenspace**.

As a check, the eigenvalues sum to the trace, the sum of the diagonal entries. Here $1-1=0$. Their product is the determinant, here $-1$. Count repeated roots each time they occur.

## Try it yourself

A matrix doubles the horizontal coordinate and triples the vertical one. Is $(1,1)$ an eigenvector?

**Check your work.** No. The output $(2,3)$ would need the same scale factor in both positions. The two coordinate axes do supply eigenvectors.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/eigenvalues-and-eigenvectors/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 6

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}2&1\\1&2\end{bmatrix}
$$

1. Find the characteristic polynomial and its roots over the complex numbers.

2. Find bases for the eigenspaces.

3. Check trace and determinant and count independent real eigenvectors.

4. Predict the eigenvalues of $A^2-2A$ and test for extra eigenvectors.

### Questions 5–8

$$
A=\begin{bmatrix}3&1\\0&3\end{bmatrix}
$$

5. Find the characteristic polynomial and its roots over the complex numbers.

6. Find bases for the eigenspaces.

7. Check trace and determinant and count independent real eigenvectors.

8. Predict the eigenvalues of $A^2-2A$ and test for extra eigenvectors.

### Questions 9–12

$$
A=\begin{bmatrix}1&2&3\\0&0&4\\0&0&-1\end{bmatrix}
$$

9. Find the characteristic polynomial and its roots over the complex numbers.

10. Find bases for the eigenspaces.

11. Check trace and determinant and count independent real eigenvectors.

12. Predict the eigenvalues of $A^2-2A$ and test for extra eigenvectors.

### Questions 13–16

$$
A=\begin{bmatrix}0&-1\\1&0\end{bmatrix}
$$

13. Find the characteristic polynomial and its roots over the complex numbers.

14. Find bases for the eigenspaces.

15. Check trace and determinant and count independent real eigenvectors.

16. Predict the eigenvalues of $A^2-2A$ and test for extra eigenvectors.

### Challenges

17. Why is zero excluded as an eigenvector but allowed as an eigenvalue?

18. Prove that eigenvectors for distinct eigenvalues are independent for a pair.

19. Show that $A$ and $A^T$ have the same characteristic polynomial.

20. Construct a nonzero matrix whose only eigenvalue is zero.

---

Previous: [2.7 Cramer’s rule, inverse and volume](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-7/)

Next: [2.9 Diagonalization and powers](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-9/)
