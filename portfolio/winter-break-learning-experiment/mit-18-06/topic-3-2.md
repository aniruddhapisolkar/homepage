---
title: "3.2 Complex matrices and the fast Fourier transform"
description: "3.2 Complex matrices and the fast Fourier transform in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-3/)

A sound recorder gives you four numbers in time order. You'd like to know whether they describe a steady sound or a pattern that alternates rapidly. Try adding the samples. Then try adding with signs $+,-,+,-$.

For the samples $(3,1,3,1)$ the ordinary sum is 8. The alternating sum is 4. For $(2,2,2,2)$ the ordinary sum is still 8, but the alternating sum is zero. The second test picks up a pattern the first misses.

## Why bring in imaginary numbers?

The two tests above use weights that stay fixed or flip halfway around a circle. For four samples we can also turn a quarter of a circle at each step. Complex numbers give us a convenient way to write those turns.

The number $i$ satisfies $i^2=-1$. Multiplying by $i$ rotates a point a quarter turn counterclockwise. Multiplying by $-i$ goes clockwise. Starting at 1, four clockwise steps bring you back to 1.

![Read clockwise starting on the right at 1, then minus i, minus one and i.](/homepage/static/images/linear-algebra/3.2.svg)

For samples $a,b,c,d$ write $p(z)=a+bz+cz^2+dz^3$. Substitute $z=1$ for the ordinary sum and $z=-1$ for the alternating sum. With $z=-i$ the weights are $1,-i,-1,i$. Each weight is a quarter turn past the last one.

The four answers at $1,-i,-1,i$ make up our **discrete Fourier transform**. Other books sometimes reverse the sign or change the overall scale.

## Save work by pairing opposite points

Try $(1,2,3,4)$. Group the even powers and odd powers.

$$p(z)=(1+3z^2)+z(2+4z^2).$$

At 1 and $-1$, the square is 1. Calculate the two parentheses once. They're 4 and 6. Add for $p(1)=10$. Subtract for $p(-1)=-2$.

At $-i$ and $i$, the square is $-1$. Now the two parentheses are $-2$ and $-2$. Multiply the second by $-i$ and add to get $-2+2i$. Using $i$ instead gives $-2-2i$.

In the order shown in the picture, the transform is $(10,-2+2i,-2,-2-2i)$. Reusing the two shorter calculations is the idea behind the **fast Fourier transform**, or FFT. For a power-of-two length, keep halving until only single samples remain. There are $\log_2 n$ stages with work proportional to $n$ per stage.

## How do we undo the transform?

Complex lengths require one change to the dot product. Squaring the entries of $(1,i)$ and adding would give zero. Instead change the sign of each imaginary part in the first copy before multiplying. This is called conjugation. Now $1+(-i)i=2$.

Write $x^*$ for the conjugate transpose. The Fourier matrix $F$ has perpendicular columns under this dot product, each of squared length four. Thus $F^*F=4I$. To recover the samples multiply by $F^*/4$. The scaled matrix $F/2$ preserves lengths, which is what **unitary** means.

## Which real matrix rules survive?

For complex entries the inner product $x^*y$ conjugates the first vector. Swapping the vectors gives the conjugate answer. For example, the inner product of $(1,i)$ with $(1,1)$ is $1-i$. Reversing the order gives $1+i$.

A **Hermitian** matrix satisfies $H^*=H$. Its diagonal must be real. For example, $\begin{bmatrix}2&i\\-i&2\end{bmatrix}$ is Hermitian because exchanging the off-diagonal entries and conjugating them restores the original matrix. Its characteristic equation is $(2-\lambda)^2-1=0$, giving real eigenvalues 1 and 3. Hermitian matrices have perpendicular unit eigenbases, just like real symmetric matrices.

If $U^*U=I$ for square $U$, then $\|Ux\|^2=x^*U^*Ux=x^*x$. An eigenvector keeps its length, so every eigenvalue of a unitary matrix has magnitude one.

## Why Fourier columns are perpendicular

Set $w=e^{-2\pi i/n}$. Index the rows and columns from zero. Entry $(j,k)$ of $F$ is $w^{jk}$. Pair two different columns using the conjugate transpose. The sum is $1+r+\cdots+r^{n-1}$, where $r$ is a nontrivial power of $w$. Multiplying by $1-r$ leaves $1-r^n=0$. Since $r\ne1$, the sum vanishes. A column paired with itself gives $n$, hence $F^{-1}=F^*/n$.

For even $n$, let $E_k,O_k$ be the shorter transforms of the even and odd samples. The two outputs are $E_k+w^kO_k$ and $E_k-w^kO_k$ because $w^{n/2}=-1$. At length eight, four such pairs combine two length-four transforms. At length 32 there are five stages of 16 pairs, or 80 combinations.

## Break down the cost

A direct length-$n$ transform takes about $n^2$ complex multiplications. At each FFT stage there are $n/2$ pairs, each using at most one multiplication by a power of $w$. Thus a power-of-two transform needs at most $(n/2)\log_2 n$ of these multiplications. For 1024 samples that compares 1,048,576 with 5,120. A circular right shift of the samples multiplies output $k$ by $w^k$ because every power advances by one and $w^n=1$.

## Try it yourself

What are the four outputs for $(1,0,0,0)$?

**Check your work.** The polynomial is just 1. Every evaluation gives 1, so the transform is $(1,1,1,1)$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/complex-matrices-fast-fourier-transform-fft/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-2sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-2prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses3-2sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §§9.2–9.3. Printed pages 438–451 correspond to PDF pages 449–462 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/complex-matrices-fast-fourier-transform-fft/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §6.4 for complex matrices. For the FFT use MIT’s summary and fifth-edition §9.3.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
x=(1,0,0,1)
$$

1. Compute the even and odd two-point transforms.

2. Combine them in the order $1,-i,-1,i$.

3. Recover $x$ with the conjugate transpose and the correct scale.

4. Check how the squared norm changes and predict the transform of a circular right shift by one.

### Questions 5–8

$$
x=(1,i,-1,-i)
$$

5. Compute the even and odd two-point transforms.

6. Combine them in the order $1,-i,-1,i$.

7. Recover $x$ with the conjugate transpose and the correct scale.

8. Check how the squared norm changes and predict the transform of a circular right shift by one.

### Questions 9–12

$$
x=(2,-1,2,-1)
$$

9. Compute the even and odd two-point transforms.

10. Combine them in the order $1,-i,-1,i$.

11. Recover $x$ with the conjugate transpose and the correct scale.

12. Check how the squared norm changes and predict the transform of a circular right shift by one.

### Questions 13–16

$$
x=(1,2i,3,-2i)
$$

13. Compute the even and odd two-point transforms.

14. Combine them in the order $1,-i,-1,i$.

15. Recover $x$ with the conjugate transpose and the correct scale.

16. Check how the squared norm changes and predict the transform of a circular right shift by one.

### Challenges

17. Prove the sum of all powers from zero through $n-1$ of a nontrivial $n$th root of unity vanishes.

18. Show $x^*Hx$ is real for $H=H^*$.

19. Explain conjugate symmetry of the transform for real inputs.

20. Count the two-output combinations used in a length-32 radix-two FFT.

---

Previous: [3.1 Symmetric matrices and positive definiteness](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-1/)

Next: [3.3 Positive definite matrices and minima](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-3-3/)
