---
title: "3.2 Complex matrices and the fast Fourier transform"
description: "3.2 Complex matrices and the fast Fourier transform in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

The vector $(1,i)$ would have squared length $1+i^2=0$ under the real formula. Fix this by conjugating the first factor. The **conjugate transpose** $x^*$ turns a column into a row and replaces $i$ by $-i$. Now $x^*x=2$. A square matrix with $U^*U=I$ is unitary and preserves this length.

Think of four samples as coefficients of $p(z)=a+bz+cz^2+dz^3$. Evaluate at $1,-i,-1,i$. These are the four outputs of our Fourier transform. The rows are orthogonal under the new inner product because powers of each nontrivial fourth root sum to zero over four terms. Dividing the transform matrix by two makes it unitary.

![Four evaluation points around the complex unit circle in clockwise order](/homepage/static/images/linear-algebra/3.2.svg)

The **FFT** saves work by splitting $p(z)=(a+cz^2)+z(b+dz^2)$. Opposite roots share both parentheses. For $(1,2,3,4)$ at $z=-i$ they equal $-2,-2$, giving $-2+2i$. At $i$ just reverse the sign of the second contribution. Repeat the split for powers of two to get $\log_2 n$ stages of proportional-to-$n$ work.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/complex-matrices-fast-fourier-transform-fft/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 9

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $x=(1,0,0,1)$, compute the even and odd two-point transforms.

2. For $x=(1,0,0,1)$, combine them in the order $1,-i,-1,i$.

3. For $x=(1,0,0,1)$, recover $x$ with the conjugate transpose and the correct scale.

4. For $x=(1,0,0,1)$, check how the squared norm changes and predict the transform of a circular right shift by one.

5. For $x=(1,i,-1,-i)$, compute the even and odd two-point transforms.

6. For $x=(1,i,-1,-i)$, combine them in the order $1,-i,-1,i$.

7. For $x=(1,i,-1,-i)$, recover $x$ with the conjugate transpose and the correct scale.

8. For $x=(1,i,-1,-i)$, check how the squared norm changes and predict the transform of a circular right shift by one.

9. For $x=(2,-1,2,-1)$, compute the even and odd two-point transforms.

10. For $x=(2,-1,2,-1)$, combine them in the order $1,-i,-1,i$.

11. For $x=(2,-1,2,-1)$, recover $x$ with the conjugate transpose and the correct scale.

12. For $x=(2,-1,2,-1)$, check how the squared norm changes and predict the transform of a circular right shift by one.

13. For $x=(1,2i,3,-2i)$, compute the even and odd two-point transforms.

14. For $x=(1,2i,3,-2i)$, combine them in the order $1,-i,-1,i$.

15. For $x=(1,2i,3,-2i)$, recover $x$ with the conjugate transpose and the correct scale.

16. For $x=(1,2i,3,-2i)$, check how the squared norm changes and predict the transform of a circular right shift by one.

17. Prove the sum of all powers from zero through $n-1$ of a nontrivial $n$th root of unity vanishes.

18. Show $x^*Hx$ is real for $H=H^*$.

19. Explain conjugate symmetry of the transform for real inputs.

20. Count the two-output combinations used in a length-32 radix-two FFT.

---

Previous: [3.1 Symmetric matrices and positive definiteness](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-1/)

Next: [3.3 Positive definite matrices and minima](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-3/)
