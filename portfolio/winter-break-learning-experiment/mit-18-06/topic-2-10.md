---
title: "2.10 Differential equations and the matrix exponential"
description: "2.10 Differential equations and the matrix exponential in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Two rooms exchange heat. In suitable units their temperatures satisfy $x'=y-x$ and $y'=x-y$. Add the equations and the total stays fixed. Subtract them and the difference obeys $d'=-2d$. Starting at $(30,10)$ gives $d=20e^{-2t}$, so the temperatures are $20\pm10e^{-2t}$.

The constant and fading parts point along $(1,1)$ and $(1,-1)$. For $u'=Au$, each eigenvector $v$ supplies a solution $e^{\lambda t}v$. Differentiate to check. Express the initial state in an eigenbasis and use the same weights on these solutions.

![The two temperatures approach their common average of 20](/homepage/static/images/linear-algebra/2.10.svg)

The **matrix exponential** $e^{At}=I+tA+t^2A^2/2!+\cdots$ works even without an eigenbasis. For $A=SDS^{-1}$ it becomes $Se^{Dt}S^{-1}$ with scalar exponentials on the diagonal. Negative real parts make eigenmodes decay. A repeated zero root with too few vectors can allow linear growth.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/differential-equations-and-exp-at/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 6

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[-2,1;1,-2]$, find the eigenvalues and predict possible growth.

2. For $A=[-2,1;1,-2]$, compute $e^{At}$ and check its value at zero.

3. For $A=[-2,1;1,-2]$, solve $u'=Au$ from $(1,2)$ and verify by differentiation.

4. For $A=[-2,1;1,-2]$, describe all initial states giving bounded solutions for $t\ge0$.

5. For $A=[0,-2;2,0]$, find the eigenvalues and predict possible growth.

6. For $A=[0,-2;2,0]$, compute $e^{At}$ and check its value at zero.

7. For $A=[0,-2;2,0]$, solve $u'=Au$ from $(1,2)$ and verify by differentiation.

8. For $A=[0,-2;2,0]$, describe all initial states giving bounded solutions for $t\ge0$.

9. For $A=[0,1;0,0]$, find the eigenvalues and predict possible growth.

10. For $A=[0,1;0,0]$, compute $e^{At}$ and check its value at zero.

11. For $A=[0,1;0,0]$, solve $u'=Au$ from $(1,2)$ and verify by differentiation.

12. For $A=[0,1;0,0]$, describe all initial states giving bounded solutions for $t\ge0$.

13. For $A=[1,2;0,-1]$, find the eigenvalues and predict possible growth.

14. For $A=[1,2;0,-1]$, compute $e^{At}$ and check its value at zero.

15. For $A=[1,2;0,-1]$, solve $u'=Au$ from $(1,2)$ and verify by differentiation.

16. For $A=[1,2;0,-1]$, describe all initial states giving bounded solutions for $t\ge0$.

17. Derive the exponential for $A^2=-I$ by grouping even and odd powers.

18. Turn $y''+3y'+2y=0$ into a first-order system and solve from $y(0)=0,y'(0)=1$.

19. Why does $e^{At}$ always have an inverse?

20. Give noncommuting matrices for which $e^{tA}e^{tB}$ differs from $e^{t(A+B)}$ at second order.

---

Previous: [2.9 Diagonalization and powers](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-9/)

Next: [2.11 Markov matrices and Fourier series](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-11/)
