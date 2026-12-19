---
title: "2.9 Diagonalization and powers"
description: "2.9 Diagonalization and powers in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Apply the rule $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$ to $(1,0)$. You get $(2,1)$. Apply it again. Now you have $(5,4)$. What would you get after fifty steps?

You could do forty-eight more matrix multiplications. Or you could look for starting arrows whose behavior you can predict for all fifty steps at once.

## Two easy starting arrows

Try $u=(1,1)$. Both rows give 3, so $Au=3u$. Another step gives $9u$, and after $k$ steps we have $3^ku$.

Now try $v=(1,-1)$. The first row gives $2-1=1$. The second gives $1-2=-1$. So $Av=v$. This arrow never changes.

Can we use these facts even though we started at $(1,0)$? Add $u$ and $v$. The result is $(2,0)$, twice our starting arrow.

$$(1,0)=\tfrac12u+\tfrac12v.$$

Because the rule is linear, we can follow each piece separately and add the answers at the end.

$$A^k\begin{bmatrix}1\\0\end{bmatrix}=\frac{3^k}{2}\begin{bmatrix}1\\1\end{bmatrix}+\frac12\begin{bmatrix}1\\-1\end{bmatrix}=\begin{bmatrix}(3^k+1)/2\\(3^k-1)/2\end{bmatrix}.$$

Check $k=2$. We recover $(5,4)$. For fifty steps, just substitute 50.

## Write the shortcut as a matrix

Let $S$ have columns $u,v$. Let $D$ contain their multipliers on the diagonal, in the same order.

$$S=\begin{bmatrix}1&1\\1&-1\end{bmatrix},\qquad D=\begin{bmatrix}3&0\\0&1\end{bmatrix}.$$

The columns of $AS$ are $3u,v$. So are the columns of $SD$. Thus $AS=SD$. Since our arrows form a basis, we can multiply by $S^{-1}$ to get $A=SDS^{-1}$. This is **diagonalization**.

Read from the right. $S^{-1}$ splits a starting vector into the two easy directions. $D$ scales each part. $S$ adds the parts back in ordinary coordinates. On repeated steps the neighboring $S^{-1}S$ pairs cancel, leaving $A^k=SD^kS^{-1}$.

## When the shortcut fails

For $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ the only eigenvalue is 1. The equation $Av=v$ forces the second coordinate to zero. We can't build a plane from that one line. The rule adds $y$ to $x$ each time, so after $k$ steps the output is $(x+ky,y)$.

## Try it yourself

What happens to $(0,1)$ after three steps of the original rule?

**Check your work.** Write it as $(u-v)/2$. After three steps we get $(27u-v)/2=(13,14)$.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/diagonalization-and-powers-of-a/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 6

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}2&3\\0&-1\end{bmatrix}
$$

1. Diagonalize if possible and justify any failure.

2. Find $A^k$ for positive integers $k$.

3. Classify initial vectors whose iterates converge.

4. Find all fixed vectors of $A^2$.

### Questions 5–8

$$
A=\begin{bmatrix}0&1\\1&0\end{bmatrix}
$$

5. Diagonalize if possible and justify any failure.

6. Find $A^k$ for positive integers $k$.

7. Classify initial vectors whose iterates converge.

8. Find all fixed vectors of $A^2$.

### Questions 9–12

$$
A=\begin{bmatrix}1&2\\0&1\end{bmatrix}
$$

9. Diagonalize if possible and justify any failure.

10. Find $A^k$ for positive integers $k$.

11. Classify initial vectors whose iterates converge.

12. Find all fixed vectors of $A^2$.

### Questions 13–16

$$
A=\begin{bmatrix}0.6&0.2\\0.2&0.6\end{bmatrix}
$$

13. Diagonalize if possible and justify any failure.

14. Find $A^k$ for positive integers $k$.

15. Classify initial vectors whose iterates converge.

16. Find all fixed vectors of $A^2$.

### Challenges

17. Prove that distinct eigenvalues suffice for diagonalization in dimension two.

18. Compute the hundredth Fibonacci number as an exact expression using $\begin{bmatrix}1&1\\1&0\end{bmatrix}$ and $F_0=0,F_1=1$.

19. Show that every projector is diagonalizable using its range and kernel.

20. For diagonalizable $A$ prove $A^k$ tends to zero exactly when all eigenvalues have magnitude below one.

---

Previous: [2.8 Eigenvalues and eigenvectors](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-8/)

Next: [2.10 Differential equations and the matrix exponential](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-10/)
