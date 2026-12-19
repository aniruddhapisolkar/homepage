---
title: "2.10 Differential equations and the matrix exponential"
description: "2.10 Differential equations and the matrix exponential in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Two rooms share a wall. One starts at 30 degrees and the other at 10. Heat flows from the warmer room to the cooler one. Suppose the rooms lose no heat to the outside and have equal heat capacities. Where do the temperatures end up?

You might guess 20 degrees in each. Let's find out what happens along the way.

![Both temperatures approach 20 degrees. Their sum stays at 40.](/homepage/static/images/linear-algebra/2.10.svg)

## Read the equations as rates

Write the two temperatures as $x(t)$ and $y(t)$. A prime means the rate of change at that instant. In suitable time units our model is

$$x'=y-x,\qquad y'=x-y.$$

At the start the first room cools at 20 degrees per time unit. The other warms at exactly the same rate. Those rates get smaller as the temperatures get closer.

Add the equations. We get $x'+y'=0$. The total never changes, so $x+y=40$.

Subtract the second equation from the first. This gives $x'-y'=-2(x-y)$. Call the difference $d$. Now we have one simple equation, $d'=-2d$.

## Solve for the difference first

Which function gives itself times $-2$ when differentiated? The chain rule tells us $e^{-2t}$ does. At time zero that function equals 1. Our starting difference is 20, so we need $d(t)=20e^{-2t}$.

We know the sum and the difference. Add them to get twice the first temperature. Subtract to get twice the second.

$$x(t)=20+10e^{-2t},\qquad y(t)=20-10e^{-2t}.$$

At zero we recover 30 and 10. As time passes the exponential approaches zero and both rooms approach 20.

## Connect this to eigenvectors

The temperature pair is $20(1,1)+10e^{-2t}(1,-1)$. The shared part stays constant. The temperature imbalance fades. These two directions are eigenvectors of the rate matrix $A=\begin{bmatrix}-1&1\\1&-1\end{bmatrix}$ with eigenvalues 0 and $-2$.

For $u'=Au$, an eigenvector $v$ with eigenvalue $\lambda$ gives the solution $e^{\lambda t}v$. Differentiating multiplies it by $\lambda$, exactly what $A$ does. Split the initial state into eigenvectors and let each piece evolve that way.

The matrix doing this for every starting state is $e^{At}$. Its series starts $I+tA+t^2A^2/2!+\cdots$. When $A=SDS^{-1}$, use $Se^{Dt}S^{-1}$ and exponentiate each diagonal entry of $Dt$. The series still works if an eigenbasis doesn't exist.

## How to tell whether a system settles down

For repeated multiplication we looked at $|\lambda|$. In continuous time we look at the **real part**. A multiplier $-3$ gives a growing alternating sequence $(-3)^k$ in discrete time but a fading exponential $e^{-3t}$ in continuous time.

For a complex root $a+ib$, the exponential is $e^{at}(\cos bt+i\sin bt)$. The first factor controls the size. The other part rotates. Every solution tends to zero exactly when all roots have negative real part. With zero real part, check for a persistent oscillation, a constant component, or growth from a missing eigenvector.

For a real two-by-two rate matrix, both roots have negative real parts exactly when the trace is negative and determinant positive. Real roots then have the same sign and negative sum. A conjugate pair shares the negative real part given by half the trace.

## Turn a second derivative into two first derivatives

Suppose $y''+3y'+2y=0$, $y(0)=0$, $y'(0)=1$. Name the velocity $v=y'$. The equation says $v'=-2y-3v$. The state $(y,v)$ therefore has rate matrix $\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$.

Its roots are $-1,-2$. The corresponding position functions are $e^{-t}$ and $e^{-2t}$. Write $y=ce^{-t}+de^{-2t}$. At zero we need $c+d=0$ and $-c-2d=1$. Hence $c=1,d=-1$. Both terms fade.

For a pure oscillator $y''+y=0$ the rate matrix satisfies $A^2=-I$. Group even and odd powers of the exponential series. They give $I\cos t+A\sin t$, which explains the oscillation without any decay.

## Try it yourself

What changes if the rooms start at 24 and 16?

**Check your work.** The average is still 20. The difference starts at 8, so the temperatures are $20+4e^{-2t}$ and $20-4e^{-2t}$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/differential-equations-and-exp-at/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-10sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-10prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-10sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §6.3. Printed pages 319–337 correspond to PDF pages 330–348 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/differential-equations-and-exp-at/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §6.5.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}-2&1\\1&-2\end{bmatrix}
$$

1. Find the eigenvalues and predict possible growth.

2. Compute $e^{At}$ and check its value at zero.

3. Solve $u'=Au$ from $(1,2)$ and verify by differentiation.

4. Describe all initial states giving bounded solutions for $t\ge0$.

### Questions 5–8

$$
A=\begin{bmatrix}0&-2\\2&0\end{bmatrix}
$$

5. Find the eigenvalues and predict possible growth.

6. Compute $e^{At}$ and check its value at zero.

7. Solve $u'=Au$ from $(1,2)$ and verify by differentiation.

8. Describe all initial states giving bounded solutions for $t\ge0$.

### Questions 9–12

$$
A=\begin{bmatrix}0&1\\0&0\end{bmatrix}
$$

9. Find the eigenvalues and predict possible growth.

10. Compute $e^{At}$ and check its value at zero.

11. Solve $u'=Au$ from $(1,2)$ and verify by differentiation.

12. Describe all initial states giving bounded solutions for $t\ge0$.

### Questions 13–16

$$
A=\begin{bmatrix}1&2\\0&-1\end{bmatrix}
$$

13. Find the eigenvalues and predict possible growth.

14. Compute $e^{At}$ and check its value at zero.

15. Solve $u'=Au$ from $(1,2)$ and verify by differentiation.

16. Describe all initial states giving bounded solutions for $t\ge0$.

### Challenges

17. Derive the exponential for $A^2=-I$ by grouping even and odd powers.

18. Turn $y''+3y'+2y=0$ into a first-order system and solve from $y(0)=0,y'(0)=1$.

19. Why does $e^{At}$ always have an inverse?

20. Give noncommuting matrices for which $e^{tA}e^{tB}$ differs from $e^{t(A+B)}$ at second order.

---

Previous: [2.9 Diagonalization and powers](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-9/)

Next: [2.11 Markov matrices and Fourier series](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-11/)
