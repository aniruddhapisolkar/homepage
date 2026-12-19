---
title: "2.11 Markov matrices and Fourier series"
description: "2.11 Markov matrices and Fourier series in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Each day a fifth of town A moves to B and a tenth of B moves to A. Put today’s population shares in a column. Tomorrow’s shares are $Mx$ with $M=[0.8,0.1;0.2,0.9]$. Each column lists destinations from one town. Its entries are nonnegative and sum to one, so total population stays fixed.

At equilibrium the two flows agree. Solve $0.2x_1=0.1x_2$ with total one to get $(1,2)/3$. Every deviation has form $c(1,-1)$ and multiplication shrinks it by $0.7$. This explains convergence. The swap matrix shows why conserved total alone cannot guarantee it.

![Daily flows. A sends 20 percent to B and B sends 10 percent to A](/homepage/static/images/linear-algebra/2.11.svg)

A **Fourier series** also separates a complicated object into simple pieces. For functions use $\langle f,g\rangle=\int_{-\pi}^{\pi}fg\,dt$. The constant, sines and cosines of positive integer frequencies are mutually orthogonal. Divide each dot product by the corresponding squared length, $2\pi$ for 1 and $\pi$ for each wave. For $f(t)=t$ oddness removes constants and cosines. Integration by parts gives first sine coefficient $[-t\cos t+\sin t]_{-\pi}^{\pi}/\pi=2$.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/markov-matrices-fourier-series/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), §§ 10.3, 10.5

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $M=[0.7,0.4;0.3,0.6],f(t)=t^2$, find the stationary probability vectors.

2. For $M=[0.7,0.4;0.3,0.6],f(t)=t^2$, predict the distribution after $k$ steps starting in state one and discuss convergence.

3. For $M=[0.7,0.4;0.3,0.6],f(t)=t^2$, project $f$ onto the span of $1,\cos t,\sin t$ on $[-\pi,\pi]$.

4. For $M=[0.7,0.4;0.3,0.6],f(t)=t^2$, compute the second harmonic coefficients and the decrease in squared integral error from adding them.

5. For $M=[0,1;1,0],f(t)=\sin^2 t$, find the stationary probability vectors.

6. For $M=[0,1;1,0],f(t)=\sin^2 t$, predict the distribution after $k$ steps starting in state one and discuss convergence.

7. For $M=[0,1;1,0],f(t)=\sin^2 t$, project $f$ onto the span of $1,\cos t,\sin t$ on $[-\pi,\pi]$.

8. For $M=[0,1;1,0],f(t)=\sin^2 t$, compute the second harmonic coefficients and the decrease in squared integral error from adding them.

9. For $M=[1,0.2;0,0.8],f(t)=t^3$, find the stationary probability vectors.

10. For $M=[1,0.2;0,0.8],f(t)=t^3$, predict the distribution after $k$ steps starting in state one and discuss convergence.

11. For $M=[1,0.2;0,0.8],f(t)=t^3$, project $f$ onto the span of $1,\cos t,\sin t$ on $[-\pi,\pi]$.

12. For $M=[1,0.2;0,0.8],f(t)=t^3$, compute the second harmonic coefficients and the decrease in squared integral error from adding them.

13. For $M=[0.1,0.6;0.9,0.4],f(t)=1+\cos(2t)$, find the stationary probability vectors.

14. For $M=[0.1,0.6;0.9,0.4],f(t)=1+\cos(2t)$, predict the distribution after $k$ steps starting in state one and discuss convergence.

15. For $M=[0.1,0.6;0.9,0.4],f(t)=1+\cos(2t)$, project $f$ onto the span of $1,\cos t,\sin t$ on $[-\pi,\pi]$.

16. For $M=[0.1,0.6;0.9,0.4],f(t)=1+\cos(2t)$, compute the second harmonic coefficients and the decrease in squared integral error from adding them.

17. Prove that column sums of one give a left eigenvector of ones.

18. Classify convergence from every probability vector for $[1-a,b;a,1-b]$ with $a,b$ in the unit interval.

19. Find all sine coefficients of $f(t)=t$.

20. Use product-to-sum identities to prove orthogonality of distinct positive integer cosine frequencies.

---

Previous: [2.10 Differential equations and the matrix exponential](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-10/)

Next: [3.1 Symmetric matrices and positive definiteness](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-1/)
