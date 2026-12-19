---
title: "3.7 Change of basis and image compression"
description: "3.7 Change of basis and image compression in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

You want to reach $(5,1)$. On a regular grid, walk five steps right and one up. Now suppose your two available steps are $(1,1)$ and $(1,-1)$. Can you reach the same place?

Take three steps of the first kind and two of the second. The horizontal moves add to five. The vertical moves give $3-2=1$. So $(5,1)$ and $(3,2)$ can describe the same point, provided we say which steps we're using.

## Which way does the conversion go?

Put the new steps in the columns of $B$. Multiplying by $B$ takes a list of step counts and gives the point in ordinary coordinates.

$$B\begin{bmatrix}3\\2\end{bmatrix}=\begin{bmatrix}1&1\\1&-1\end{bmatrix}\begin{bmatrix}3\\2\end{bmatrix}=\begin{bmatrix}5\\1\end{bmatrix}.$$

Going backward means solving for the counts, so use $B^{-1}$. If you want to switch from basis $B$ to another basis $C$, use $C^{-1}B$. First recover the point, then ask how many of each $C$ step reach it.

## Why change coordinates for an image?

Take a tiny grayscale picture. Each entry is a pixel brightness. Look for a pattern that's almost the same everywhere and a smaller detail that makes the pixels different.

![Four pixels with alternating values 5 and 4 become four copies of 4.5.](/homepage/static/images/linear-algebra/3.7.svg)

The four numbers average 4.5. Subtract that from each pixel. The two diagonal pixels are half a unit brighter, and the others are half a unit darker.

$$\begin{bmatrix}5&4\\4&5\end{bmatrix}=\begin{bmatrix}4.5&4.5\\4.5&4.5\end{bmatrix}+\begin{bmatrix}0.5&-0.5\\-0.5&0.5\end{bmatrix}.$$

The first table captures the overall brightness. The second captures the diagonal detail. Keeping just the first gives the picture on the right.

## Where the SVD enters

Use unit steps $u=(1,1)/\sqrt2$ and $v=(1,-1)/\sqrt2$. For the exercises let $B$ now mean the matrix with these **normalized** columns.

Multiply $Au$ for the original picture. Each row gives $9/\sqrt2$, so $Au=9u$. Similarly $Av=v$. In this basis $B^TAB$ is diagonal with entries 9 and 1. Those two numbers tell us how much of each pattern to use.

In ordinary coordinates the result is $A=9uu^T+vv^T$. The first term is the constant table and the second is the detail. Dropping the smaller term changes every pixel by $0.5$, so the total squared error is $4(0.5)^2=1$.

## When does this actually save storage?

A two-by-two example is too small to save space. For a 100-by-100 picture we normally store 10,000 numbers. One SVD term needs a 100-entry column, a 100-entry row and one weight. Keeping ten terms takes $10(100+100+1)=2010$ numbers.

For any image, keep the largest $k$ singular values and their matching directions. This gives the smallest total squared pixel error among matrices of rank at most $k$. Add the squares of the discarded singular values to measure the loss. For nonsymmetric images the left and right directions can differ.

## Compress a short signal with averages and differences

Imagine four neighboring pixels with brightnesses $(8,8,2,2)$. The left half is bright and the right half is dark. Within each half nothing changes. Can we store that fact directly?

Average each pair and keep half its difference. For the first pair you get 8 and 0. For the second pair you get 2 and 0. Repeat with the averages 8 and 2. Their average is 5 and their half-difference is 3. Now only two numbers are nonzero.

$$\begin{bmatrix}8\\8\\2\\2\end{bmatrix}=5\begin{bmatrix}1\\1\\1\\1\end{bmatrix}+3\begin{bmatrix}1\\1\\-1\\-1\end{bmatrix}+0\begin{bmatrix}1\\-1\\0\\0\end{bmatrix}+0\begin{bmatrix}0\\0\\1\\-1\end{bmatrix}.$$

These four perpendicular patterns are an unnormalized **Haar wavelet basis**. Rebuild the pair averages with $5+3$ and $5-3$. Add and subtract the local details to rebuild the individual pixels. Dividing the four basis vectors by lengths $2,2,\sqrt2,\sqrt2$ makes the basis orthonormal. The coefficients then become $10,6,0,0$.

## Choose a basis that fits the signal

Fourier waves cover the whole signal and work well for repeating patterns. Haar details can describe a sudden change near one location. Both have fast transforms. The SVD learns directions from the image itself, which means we also have to store those directions.

For a fixed orthonormal basis $W$, transform an image along columns and rows with $W^TAW$. Set small coefficients to zero. Reconstruct by multiplying on the left by $W$ and on the right by $W^T$. The sum of squares of the dropped coefficients gives the squared pixel error. Discarding an entry of size 2 costs four times as much as discarding one of size 1.

## Try it yourself

If an image has singular values 8, 3 and 1, what error remains after keeping just the first term?

**Check your work.** The discarded squared values add to $3^2+1^2=10$. Keeping the second term too brings that down to 1.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/change-of-basis-image-compression/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-7sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-7prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-7sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §8.2. Printed pages 411–420 correspond to PDF pages 422–431 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/change-of-basis-image-compression/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§7.2 and 8.2–8.3.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}5&1\\1&5\end{bmatrix}
$$

1. Express the image as $B^TAB$ using the orthonormal basis above.

2. Find an SVD accounting for signs.

3. Give a best rank-one image and its squared pixel error.

4. Decide whether that best image is unique and justify.

### Questions 5–8

$$
A=\begin{bmatrix}3&3\\3&3\end{bmatrix}
$$

5. Express the image as $B^TAB$ using the orthonormal basis above.

6. Find an SVD accounting for signs.

7. Give a best rank-one image and its squared pixel error.

8. Decide whether that best image is unique and justify.

### Questions 9–12

$$
A=\begin{bmatrix}2&0\\0&2\end{bmatrix}
$$

9. Express the image as $B^TAB$ using the orthonormal basis above.

10. Find an SVD accounting for signs.

11. Give a best rank-one image and its squared pixel error.

12. Decide whether that best image is unique and justify.

### Questions 13–16

$$
A=\begin{bmatrix}1&2\\2&1\end{bmatrix}
$$

13. Express the image as $B^TAB$ using the orthonormal basis above.

14. Find an SVD accounting for signs.

15. Give a best rank-one image and its squared pixel error.

16. Decide whether that best image is unique and justify.

### Challenges

17. Convert coordinates from $(1,2),(2,1)$ to $(1,1),(1,-1)$.

18. Find the largest $k$ saving storage for a 600 by 800 image.

19. For singular values $10,4,3,1$ find the smallest rank retaining at least 95 percent of squared energy.

20. Prove that orthogonal changes of row and column bases preserve total squared pixel values.

---

Previous: [3.6 Linear transformations and their matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-6/)

Next: [3.8 Left and right inverses and the pseudoinverse](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-8/)
