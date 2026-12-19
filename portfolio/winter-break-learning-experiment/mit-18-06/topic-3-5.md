---
title: "3.5 Singular value decomposition"
description: "3.5 Singular value decomposition in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

Draw a circle of radius one. Pick a point $(x,y)$ on the circle, add its coordinates, and put the answer on the horizontal axis. In other words, send $(x,y)$ to $(x+y,0)$.

Where does the circle go? The point $(1,0)$ lands at $(1,0)$. The point $(0,1)$ lands there too. A point with opposite coordinates, like $(1/\sqrt2,-1/\sqrt2)$, lands at zero.

![The rule (x,y) goes to (x+y,0). Opposite points on the falling diagonal both land at zero.](/homepage/static/images/linear-algebra/3.5.svg)

The circle flattens into a segment. How long is the segment? Which direction got stretched the most and which disappeared? These questions lead to the **singular value decomposition**, usually called the SVD.

## Try the two diagonals

Start with $v_1=(1,1)/\sqrt2$. We divided by $\sqrt2$ so the starting length is one. Its coordinates add to $2/\sqrt2=\sqrt2$. The output is $(\sqrt2,0)$. The opposite point gives the other end of the segment.

Now try $v_2=(1,-1)/\sqrt2$. Its coordinates cancel. The output has length zero. We found two perpendicular input directions. One is stretched by $\sqrt2$ and the other is flattened. Those two lengths are the **singular values**.

## Find those directions without guessing

Our matrix $A$ has first row $(1,1)$ and second row $(0,0)$. To measure the squared length of an output, take its dot product with itself.

$$\|Ax\|^2=(Ax)^T(Ax)=x^T(A^TA)x.$$

The middle matrix is symmetric, so the previous lessons tell us to look at its perpendicular eigenvectors. Here

$$A^TA=\begin{bmatrix}1&0\\1&0\end{bmatrix}\begin{bmatrix}1&1\\0&0\end{bmatrix}=\begin{bmatrix}1&1\\1&1\end{bmatrix}.$$

Multiply this by the two diagonal unit vectors. The first doubles and the second vanishes. The eigenvalues 2 and 0 are **squared** output lengths. Take square roots to get $\sqrt2$ and 0.

For different orthonormal eigenvectors $v_i,v_j$, the dot product of their outputs is $v_i^TA^TAv_j=\lambda_jv_i^Tv_j=0$. That's why the surviving output directions are perpendicular too.

## Assemble the three steps

Collect the input directions as columns of $V$. For every positive singular value $\sigma_i$, divide $Av_i$ by its length $\sigma_i$ to obtain the output unit direction $u_i$. Complete the output basis with perpendicular unit vectors if needed. Here we can use the usual horizontal and vertical axes for $U$.

$$A=U\Sigma V^T=I\begin{bmatrix} \sqrt2&0\\0&0\end{bmatrix}\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}.$$

Read from the right. Find the input's coordinates in the diagonal directions. Stretch or flatten each coordinate. Then express the result in the output directions.

This works even for rectangular matrices. $A^TA$ is always square. The middle matrix $\Sigma$ has the same shape as $A$ and lists the singular values from largest to smallest along its diagonal. Count the positive ones to find the rank.

## Read the four spaces from one rectangular example

Consider $A=\begin{bmatrix}1&1&0\\0&0&2\end{bmatrix}$. The third input goes straight into the second output at twice its size. The first two inputs are added together. Their difference disappears.

Start with $v_1=(0,0,1)$. Its output $(0,2)$ has length 2, so $u_1=(0,1)$. Next try $v_2=(1,1,0)/\sqrt2$. Its output is $(\sqrt2,0)$, giving $u_2=(1,0)$. Finally $v_3=(1,-1,0)/\sqrt2$ gives zero.

The first two input vectors span the row space. The last spans the nullspace. Both output vectors span the column space and there's no leftover output direction, so the left nullspace is just zero.

$$\Sigma=\begin{bmatrix}2&0&0\\0&\sqrt2&0\end{bmatrix}.$$

A two-by-three matrix lists only two singular values, even though the third input direction vanishes. The extra zero column records the missing direction.

## How do we know the output vectors are the right ones?

Starting with $A^TAv_i=\sigma_i^2v_i$, multiply by $A$ and divide by $\sigma_i$ for each positive value. We get $AA^Tu_i=\sigma_i^2u_i$. Thus the two symmetric matrices share the same positive eigenvalues. Computing $u_i=Av_i/\sigma_i$ keeps signs paired correctly.

We can omit the zero directions and rebuild the matrix one rank-one piece at a time.

$$A=2u_1v_1^T+\sqrt2\,u_2v_2^T.$$

The first term stores the 2. The second stores both ones. Dropping the second term gives a rank-one approximation with squared entry error $1^2+1^2=2$. This is the idea we'll use to compress pictures.

## Try it yourself

What are the singular values of a rule that triples the horizontal coordinate and reverses the vertical one?

**Check your work.** The horizontal unit arrow has output length 3 and the vertical one length 1. The reversal affects direction, so the singular values are 3 and 1.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/singular-value-decomposition/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-5sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-5prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-5sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §§7.1–7.2. Printed pages 364–381 correspond to PDF pages 375–392 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/singular-value-decomposition/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§7.1–7.2.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}3&0\\0&-2\end{bmatrix}
$$

1. Find $A^TA$ and its orthonormal eigenbasis.

2. Build a full SVD with decreasing singular values.

3. Describe the image of the input unit sphere including any interior points.

4. Read bases for all four fundamental spaces from the factors.

### Questions 5–8

$$
A=\begin{bmatrix}1&1\\2&2\end{bmatrix}
$$

5. Find $A^TA$ and its orthonormal eigenbasis.

6. Build a full SVD with decreasing singular values.

7. Describe the image of the input unit sphere including any interior points.

8. Read bases for all four fundamental spaces from the factors.

### Questions 9–12

$$
A=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix}
$$

9. Find $A^TA$ and its orthonormal eigenbasis.

10. Build a full SVD with decreasing singular values.

11. Describe the image of the input unit sphere including any interior points.

12. Read bases for all four fundamental spaces from the factors.

### Questions 13–16

$$
A=\begin{bmatrix}1&1&0\\0&1&1\end{bmatrix}
$$

13. Find $A^TA$ and its orthonormal eigenbasis.

14. Build a full SVD with decreasing singular values.

15. Describe the image of the input unit sphere including any interior points.

16. Read bases for all four fundamental spaces from the factors.

### Challenges

17. Prove that the largest singular value is the maximum output length on unit inputs.

18. Compute singular values of $uv^T$ for nonzero vectors.

19. Why can a matrix with all eigenvalues zero still have a large singular value?

20. Construct two distinct SVDs of the identity and explain the freedom.

---

Previous: [3.4 Similar matrices and Jordan form](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-4/)

Next: [3.6 Linear transformations and their matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-6/)
