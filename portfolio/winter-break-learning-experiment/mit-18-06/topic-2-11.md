---
title: "2.11 Markov matrices and Fourier series"
description: "2.11 Markov matrices and Fourier series in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Two towns each start with 100 people. Each day 20 percent of town A moves to B, and 10 percent of town B moves to A. Which town grows on the first day?

Twenty people leave A and ten arrive. So A has 90 and B has 110. Tomorrow the percentages stay the same, but the numbers they apply to change.

![Twenty move from A to B and ten from B to A. Totals become 90 and 110.](/homepage/static/images/linear-algebra/2.11.svg)

## Follow one starting town at a time

Of every 100 people in A, 80 stay and 20 leave. Put those fractions down the first column. Of every 100 in B, 10 move to A and 90 stay. Those give the second column. The table above lists starting towns across rows, so turn those rows into columns for multiplication.

$$M=\begin{bmatrix}0.8&0.1\\0.2&0.9\end{bmatrix},\qquad M\begin{bmatrix}100\\100\end{bmatrix}=\begin{bmatrix}90\\110\end{bmatrix}.$$

This is a **Markov matrix** in the column convention. Each entry is nonnegative. Each column adds to one because everyone ends up somewhere. Multiply by $M$ again for another day.

## Will the moving ever balance out?

At equilibrium, the number leaving A equals the number leaving B. Write $a,b$ for their shares of the total population. We want $0.2a=0.1b$, so $b=2a$. Since $a+b=1$, the steady shares are $(1/3,2/3)$.

How quickly do we get there? Any difference from those shares has the form $(c,-c)$ because the total is fixed. Multiply $(1,-1)$ by $M$. You get $(0.7,-0.7)$. Each day only 70 percent of the previous imbalance remains. After $k$ days the factor is $0.7^k$.

A matrix that swaps the two populations also preserves the total, yet unequal populations would alternate forever. The multiplier on that imbalance is $-1$.

## From separating populations to separating waves

The second half of this MIT lesson asks a different question. Suppose you hear a sound made of several pure tones. How much of a particular tone is present? We can use the projection idea from earlier. This time the vectors are entire functions.

For ordinary vectors, multiply corresponding entries and add. For functions, multiply their values at each time and integrate. On $[-\pi,\pi]$ the dot product becomes

$$\langle f,g\rangle=\int_{-\pi}^{\pi} f(t)g(t)\,dt.$$

A **Fourier series** builds a function from a constant and waves $\sin(nt),\cos(nt)$ for positive integers $n$. Different waves in this list have zero dot product. Over the interval, their positive and negative products cancel.

## Pull out one tone

Take $f(t)=3+2\sin t$. Multiply by $\sin t$ and integrate. The constant contributes zero because $\sin t$ is odd. The other term contributes $2\pi$ since $\sin^2t$ averages $1/2$ over an interval of length $2\pi$.

Divide by the squared length of the wave, $\int_{-\pi}^{\pi}\sin^2t\,dt=\pi$. We recover $2\pi/\pi=2$. That's the same projection formula we used for arrows.

For any wave $g$ in the list, its coefficient is $\langle f,g\rangle/\pi$. For the constant 1, divide by $2\pi$ instead. This gives the average value of the function.

## Why a Markov matrix always has the eigenvalue one

Multiplying by the row of ones adds up each column. That row is unchanged by $M$, which makes its transpose an eigenvector of $M^T$. Transposing doesn't change a determinant, so $M$ and $M^T$ have the same characteristic polynomial. This proves 1 is also an eigenvalue of $M$. The steady population is a **right** eigenvector. Find it by solving $(M-I)p=0$ and normalizing its entries to total one.

No eigenvalue can have magnitude greater than one. Distributing an input among destinations with nonnegative weights can't increase the sum of its absolute values. Use the triangle inequality at each destination and then add the column totals. If every entry of a finite Markov matrix is strictly positive, the steady probability vector is unique and the other eigenvalues have magnitude below one. Zeros can allow separate groups or periodic swaps.

## Find a whole series of coefficients

Try the function $f(t)=t$ on $[-\pi,\pi]$, repeated periodically. Its average is zero. Every cosine coefficient vanishes because an odd function times an even function integrates to zero over a symmetric interval.

For a positive integer $n$, use integration by parts on the sine coefficient. Differentiating $t$ gives 1 and integrating $\sin(nt)$ gives $-\cos(nt)/n$.

$$b_n=\frac1\pi\left[-\frac{t\cos(nt)}n+\frac{\sin(nt)}{n^2}\right]_{-\pi}^{\pi}=\frac{2(-1)^{n+1}}n.$$

The first three terms are $2\sin t-\sin(2t)+(2/3)\sin(3t)$. These give the least squares fit using those three waves. At the jump between periods the series takes the midpoint of the two limiting values, zero. To project on any interval of length $2\pi$, keep the same normalization and integrate over that full period.

## Population growth and production

If each generation produces new individuals, the columns needn't sum to one. Suppose a positive population matrix has eigenvector $(2,1)$ with multiplier $1.1$. Starting with $(200,100)$ gives $(220,110)$ next period. The proportions stay fixed even though the population grows. For a strictly positive matrix, the largest positive eigenvalue controls long-term growth from a nonzero nonnegative start.

Now let $C$ describe how much production the industries themselves consume per unit produced. To deliver outside demand $d$, total production must cover both uses, $x=Cx+d$. If the input requirements shrink under repeated multiplication and $C^k$ tends to zero, then $x=(I-C)^{-1}d=d+Cd+C^2d+\cdots$. Each term pays for the inputs needed to produce the preceding one. In a single industry that consumes a fifth of its output, outside demand 80 requires production 100.

## Check the scale of a Fourier coefficient

The constant function has squared length $2\pi$ and each positive-frequency sine or cosine has squared length $\pi$. Divide by the square roots of those numbers to get orthonormal functions. For example, the product of two cosines is half the sum of cosines at their difference and sum frequencies. For distinct positive integer frequencies both integrals vanish over a full period. This is why measuring one frequency leaves the others out.

## Try it yourself

If $f(t)=4-3\cos(2t)$, what coefficient would the first sine test give?

**Check your work.** Zero. The constant and the second cosine are both orthogonal to the first sine. Projecting onto $\cos(2t)$ instead returns $-3$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/markov-matrices-fourier-series/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-11sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-11prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-11sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §§10.3 and 10.5. Printed pages 474–482, 490–495 correspond to PDF pages 485–493, 501–506 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/markov-matrices-fourier-series/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — Appendix 8 for Markov matrices and the [Fourier supplement PDF](https://math.mit.edu/~gs/linearalgebra/ila6/ila5fourierseries.pdf).

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
M=\begin{bmatrix}0.7&0.4\\0.3&0.6\end{bmatrix},f(t)=t^2
$$

1. Find the stationary probability vectors.

2. Predict the distribution after $k$ steps starting in state one and discuss convergence.

3. Project $f$ onto the span of $1,\cos t,\sin t$ on $[-\pi,\pi]$.

4. Compute the second harmonic coefficients and the decrease in squared integral error from adding them.

### Questions 5–8

$$
M=\begin{bmatrix}0&1\\1&0\end{bmatrix},f(t)=\sin^2 t
$$

5. Find the stationary probability vectors.

6. Predict the distribution after $k$ steps starting in state one and discuss convergence.

7. Project $f$ onto the span of $1,\cos t,\sin t$ on $[-\pi,\pi]$.

8. Compute the second harmonic coefficients and the decrease in squared integral error from adding them.

### Questions 9–12

$$
M=\begin{bmatrix}1&0.2\\0&0.8\end{bmatrix},f(t)=t^3
$$

9. Find the stationary probability vectors.

10. Predict the distribution after $k$ steps starting in state one and discuss convergence.

11. Project $f$ onto the span of $1,\cos t,\sin t$ on $[-\pi,\pi]$.

12. Compute the second harmonic coefficients and the decrease in squared integral error from adding them.

### Questions 13–16

$$
M=\begin{bmatrix}0.1&0.6\\0.9&0.4\end{bmatrix},f(t)=1+\cos(2t)
$$

13. Find the stationary probability vectors.

14. Predict the distribution after $k$ steps starting in state one and discuss convergence.

15. Project $f$ onto the span of $1,\cos t,\sin t$ on $[-\pi,\pi]$.

16. Compute the second harmonic coefficients and the decrease in squared integral error from adding them.

### Challenges

17. Prove that column sums of one give a left eigenvector of ones.

18. Classify convergence from every probability vector for $\begin{bmatrix}1-a&b\\a&1-b\end{bmatrix}$ with $a,b$ in the unit interval.

19. Find all sine coefficients of $f(t)=t$.

20. Use product-to-sum identities to prove orthogonality of distinct positive integer cosine frequencies.

---

Previous: [2.10 Differential equations and the matrix exponential](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-10/)

Next: [3.1 Symmetric matrices and positive definiteness](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-1/)
