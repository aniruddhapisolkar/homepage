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

## Turn a recurrence into a matrix power

Start with $F_0=0$, $F_1=1$ and add the previous two numbers to get the next. To keep going we only need the latest pair. Store it as $u_k=(F_{k+1},F_k)$.

$$u_{k+1}=\begin{bmatrix}1&1\\1&0\end{bmatrix}u_k.$$

The first row adds the pair. The second saves the old first entry. The characteristic equation is $\lambda^2-\lambda-1=0$. Call the roots $\phi=(1+\sqrt5)/2$ and $\psi=(1-\sqrt5)/2$. For either root $(\lambda,1)$ is an eigenvector since $\lambda+1=\lambda^2$.

Subtract the two eigenvectors. You get $(\sqrt5,0)$, so dividing by $\sqrt5$ gives our starting pair $(1,0)$. After $k$ steps the first vector has been multiplied by $\phi^k$ and the second by $\psi^k$. Read the lower coordinate to obtain

$$F_k=\frac{\phi^k-\psi^k}{\sqrt5}.$$

## Decide whether repeated steps settle down

Since $|\psi|<1$, its contribution fades. Since $\phi>1$, its contribution grows. If all eigenvalues have magnitude below one, every starting vector tends to zero. For diagonalizable matrices this follows by taking each power separately.

A multiplier 1 preserves its component. A multiplier $-1$ alternates. A repeated root needs a separate check. The identity and the shear in the earlier example both have two roots equal to 1, but the shear can grow because it lacks a second independent eigenvector. Distinct roots guarantee independent eigenvectors. Repeated roots require counting the directions in each eigenspace.

## Why distinct eigenvalues are enough

Suppose a dependent list of eigenvectors with distinct eigenvalues exists. Pick a shortest relation with nonzero coefficients. Apply $A$ to the relation, then subtract the original relation multiplied by the last eigenvalue. The last vector cancels. Every other coefficient is multiplied by a nonzero eigenvalue difference. That leaves a shorter relation, contradicting our choice. Thus $n$ distinct roots of an $n$-by-$n$ matrix supply a basis.

## Try it yourself

What happens to $(0,1)$ after three steps of the original rule?

**Check your work.** Write it as $(u-v)/2$. After three steps we get $(27u-v)/2=(13,14)$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/diagonalization-and-powers-of-a/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-9sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-9prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-9sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §6.2. Printed pages 304–318 correspond to PDF pages 315–329 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/diagonalization-and-powers-of-a/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §6.2.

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
