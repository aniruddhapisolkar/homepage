---
title: "3.7 Change of basis and image compression"
description: "3.7 Change of basis and image compression in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

The pair $(5,1)$ uses five horizontal steps and one vertical step. Using directions $(1,1),(1,-1)$ it uses three and two. If $B$ contains those directions, $Bc=x$ converts coordinates to the original vector and $B^{-1}x$ finds the new coordinates. From basis $B$ to basis $C$ use $C^{-1}B$.

A grayscale image is a matrix of brightness values. Look at $A=[5,4;4,5]$. In the orthonormal basis $u=(1,1)/\sqrt2$, $v=(1,-1)/\sqrt2$, the image is $9uu^T+vv^T$. Keep only the first piece and all four entries become 4.5. You retain the average brightness and lose a faint diagonal pattern.

![Original four pixels of values 5 and 4 compared with the uniform rank one result](/homepage/static/images/linear-algebra/3.7.svg)

For larger images the SVD picks separate row and column directions. Keep the first $k$ terms $\sigma_i u_i v_i^T$. This takes $k(m+n+1)$ numbers instead of $mn$ when storing the factors directly. The squared error summed over pixels is the sum of discarded $\sigma_i^2$. No rank-$k$ approximation does better in this measure when $k$ is within the rank. Tiny examples illustrate the arithmetic but may cost more to store.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/change-of-basis-image-compression/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 7–8

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[5,1;1,5]$, express the image as $B^TAB$ using the orthonormal basis above.

2. For $A=[5,1;1,5]$, find an SVD accounting for signs.

3. For $A=[5,1;1,5]$, give a best rank-one image and its squared pixel error.

4. For $A=[5,1;1,5]$, decide whether that best image is unique and justify.

5. For $A=[3,3;3,3]$, express the image as $B^TAB$ using the orthonormal basis above.

6. For $A=[3,3;3,3]$, find an SVD accounting for signs.

7. For $A=[3,3;3,3]$, give a best rank-one image and its squared pixel error.

8. For $A=[3,3;3,3]$, decide whether that best image is unique and justify.

9. For $A=[2,0;0,2]$, express the image as $B^TAB$ using the orthonormal basis above.

10. For $A=[2,0;0,2]$, find an SVD accounting for signs.

11. For $A=[2,0;0,2]$, give a best rank-one image and its squared pixel error.

12. For $A=[2,0;0,2]$, decide whether that best image is unique and justify.

13. For $A=[1,2;2,1]$, express the image as $B^TAB$ using the orthonormal basis above.

14. For $A=[1,2;2,1]$, find an SVD accounting for signs.

15. For $A=[1,2;2,1]$, give a best rank-one image and its squared pixel error.

16. For $A=[1,2;2,1]$, decide whether that best image is unique and justify.

17. Convert coordinates from $(1,2),(2,1)$ to $(1,1),(1,-1)$.

18. Find the largest $k$ saving storage for a 600 by 800 image.

19. For singular values $10,4,3,1$ find the smallest rank retaining at least 95 percent of squared energy.

20. Prove that orthogonal changes of row and column bases preserve total squared pixel values.

---

Previous: [3.6 Linear transformations and their matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-6/)

Next: [3.8 Left and right inverses and the pseudoinverse](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-8/)
