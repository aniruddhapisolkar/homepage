---
title: "2.4 Orthogonal matrices and Gram–Schmidt"
description: "2.4 Orthogonal matrices and Gram–Schmidt in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Imagine measuring a room with two rulers fixed at an awkward angle. A step along the second ruler also moves you partway along the first. How do you separate the two movements?

Keep the first direction. Break the second arrow into the part that follows the first and the part that's perpendicular. Keep just the perpendicular part.

![A vector splits into its shadow along the first axis and the perpendicular remainder.](/homepage/static/images/linear-algebra/2.4.svg)

This is the idea behind **Gram–Schmidt**. We want perpendicular directions that still reach all the points the original arrows could reach.

## Make the first step one unit long

Try $a=(1,1,0)$ and $b=(1,0,1)$. The picture shows the plane of these two vectors with the first direction drawn horizontally. The length of $a$ is $\sqrt2$. Divide by that length to get the unit vector $q_1=(1,1,0)/\sqrt2$.

A unit vector simplifies projection. The denominator $q_1^Tq_1$ equals 1. So the amount of $b$ along the first direction is just $q_1^Tb=1/\sqrt2$.

## Subtract the shared part

Multiply that amount by $q_1$. The piece to remove is $(1/2,1/2,0)$. Subtract it from $b$.

$$r=\begin{bmatrix}1\\0\\1\end{bmatrix}-\begin{bmatrix}1/2\\1/2\\0\end{bmatrix}=\begin{bmatrix}1/2\\-1/2\\1\end{bmatrix}.$$

Check with the original first vector. The dot product gives $1/2-1/2+0=0$. Good. The length of $r$ is $\sqrt6/2$, so the next unit vector is $q_2=(1,-1,2)/\sqrt6$.

These directions are **orthonormal**. Each has length one and their dot product is zero. We can reconstruct $b$ by adding the part we took away to the remainder, so we still span the same plane.

## Where QR comes from

Put $a,b$ into $A$ and $q_1,q_2$ into $Q$. The amounts needed to rebuild each original column form $R$.

$$A=QR,\qquad R=\begin{bmatrix}\sqrt2&1/\sqrt2\\0&\sqrt6/2\end{bmatrix}.$$

Read the second column of $R$. It says $b$ uses $1/\sqrt2$ units of $q_1$ and $\sqrt6/2$ units of $q_2$. The zero below the diagonal says the first arrow didn't need the second.

With a third arrow, subtract its projection on each earlier unit direction before dividing by the remaining length. A zero remainder means the arrow was already in the span. Skip it.

Because $Q^TQ=I$, multiplying by $Q^T$ reads off the amounts along each direction. A square $Q$ with this property is called an orthogonal matrix.

## A matrix that preserves distances

Take $Q=\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}$. Its columns are perpendicular unit vectors. It turns two measurements into a scaled sum and a scaled difference. On $(3,1)$ the result is $(4,2)/\sqrt2$. Before the change the squared length is 10. Afterward it's $(16+4)/2=10$.

For any orthonormal columns, $(Qx)^T(Qy)=x^TQ^TQy=x^Ty$. This preserves dot products, so it preserves lengths and angles too. Our example is a normalized **Hadamard matrix**. Larger examples can be built by arranging four copies of an unscaled sign matrix in a square, reversing the signs in the lower right copy and normalizing the columns.

## Use QR to solve a least squares problem

Return to our two columns $a,b$ and fit the target $d=(1,1,1)$. The perpendicular axes make the closest prediction $QQ^Td$. To get the original column weights solve $Rx=Q^Td$.

The two dot products give $\sqrt2$ and $2/\sqrt6$. The bottom equation is $(\sqrt6/2)x_2=2/\sqrt6$, so $x_2=2/3$. The top equation gives $2x_1+x_2=2$, hence $x_1=2/3$.

Check the fit. The prediction is $(4/3,2/3,2/3)$ and the error $(-1,1,1)/3$ is perpendicular to both original columns. For this tall $Q$, $Q^TQ$ is the two-by-two identity while $QQ^T$ projects onto a plane in three dimensions.

## Try it yourself

Start with $(2,0)$ and $(3,4)$. What's left of the second arrow after removing its projection?

**Check your work.** The first unit direction is $(1,0)$. Remove $(3,0)$, leaving $(0,4)$. Dividing by four gives $(0,1)$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/orthogonal-matrices-and-gram-schmidt/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-4sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-4prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-4sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §4.4. Printed pages 233–246 correspond to PDF pages 244–257 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/orthogonal-matrices-and-gram-schmidt/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §4.4.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1&1\\1&0\end{bmatrix}
$$

1. Orthogonalize the columns and discard zero remainders.

2. Compute the reduced $Q,R$ and verify $QR=A$.

3. Project the first unit vector using $Q$.

4. Solve the least squares problem with first unit right side using $R$.

### Questions 5–8

$$
A=\begin{bmatrix}1&1\\1&2\\1&3\end{bmatrix}
$$

5. Orthogonalize the columns and discard zero remainders.

6. Compute the reduced $Q,R$ and verify $QR=A$.

7. Project the first unit vector using $Q$.

8. Solve the least squares problem with first unit right side using $R$.

### Questions 9–12

$$
A=\begin{bmatrix}1&1&0\\0&1&1\\1&0&1\end{bmatrix}
$$

9. Orthogonalize the columns and discard zero remainders.

10. Compute the reduced $Q,R$ and verify $QR=A$.

11. Project the first unit vector using $Q$.

12. Solve the least squares problem with first unit right side using $R$.

### Questions 13–16

$$
A=\begin{bmatrix}1&2\\2&4\\2&4\end{bmatrix}
$$

13. Orthogonalize the columns and discard zero remainders.

14. Compute the reduced $Q,R$ and verify $QR=A$.

15. Project the first unit vector using $Q$.

16. Solve the least squares problem with first unit right side using $R$.

### Challenges

17. Prove that orthonormal columns preserve lengths.

18. When is $QQ^T=I$ for a matrix with orthonormal columns?

19. Explain why positive diagonal entries make square invertible QR unique.

20. Find an orthogonal reflection sending $(3,4)$ to $(5,0)$.

---

Previous: [2.3 Least squares and projection matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-3/)

Next: [2.5 Properties of determinants](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-5/)
