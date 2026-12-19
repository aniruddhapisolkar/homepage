---
title: "1.7 Column space and nullspace"
description: "1.7 Column space and nullspace in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

A machine accepts two numbers. It adds the first to twice the second. Call that result $s$. Then it prints $s$ and $2s$.

Try $(1,1)$. We get $s=1+2=3$, then the machine prints $(3,6)$. Could you get it to print $(3,7)$ by choosing a cleverer input?

![The first two inputs both give zero. The last two give outputs with the second number twice the first.](/homepage/static/images/linear-algebra/1.7.svg)

No. Once the first number is three, the second has to be six. We can learn quite a bit about this machine without trying every input.

## Which outputs can we reach?

Write the rule as a matrix. The top row calculates $s$. The bottom row doubles everything in the top row.

$$\begin{bmatrix}1&2\\2&4\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}x+2y\\2x+4y\end{bmatrix}.$$

The first column is $(1,2)$. The second is $(2,4)$, twice the first. Any mixture of them stays on the line through $(1,2)$ and the origin.

We can also reach every point on that line. Want $(s,2s)$? Choose $(s,0)$ as the input. We've shown both that the machine can't leave the line and that it can reach all of it.

The set of possible outputs is called the **column space**, written $C(A)$. Its name comes from building every output as a combination of columns.

## Which inputs disappear?

Now ask a different question. What can we put in to get $(0,0)$ out?

The first row requires $x+2y=0$. The second asks for twice that same equation. Pick any value for $y$, say $t$. The first number must be $-2t$.

$$\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}-2t\\t\end{bmatrix}=t\begin{bmatrix}-2\\1\end{bmatrix}.$$

This whole line of inputs is called the **nullspace**, $N(A)$. Any move along it is invisible to the machine. For example, adding $(-2,1)$ to $(1,1)$ gives $(-1,2)$. Both inputs print $(3,6)$.

## Which side are you on?

The column space contains outputs. The nullspace contains inputs. A matrix with three rows and two columns takes pairs in and sends triples out. Its nullspace contains pairs, while its column space contains triples. Count the entries before you start calculating.

## Try it yourself

Is $(2,-1)$ in this machine's nullspace? Is it in its column space?

**Check your work.** It gives $2+2(-1)=0$, so it's in the nullspace. An output beginning with 2 must end with 4. That rules it out of the column space.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/column-space-and-nullspace/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 3

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1&2\\3&6\\0&0\end{bmatrix}
$$

1. Describe $C(A)$ with as few generators as possible.

2. Find $N(A)$ in parameters.

3. Decide whether the all-ones output is possible.

4. Describe every input giving the first column.

### Questions 5–8

$$
A=\begin{bmatrix}1&0&1\\0&1&1\end{bmatrix}
$$

5. Describe $C(A)$ with as few generators as possible.

6. Find $N(A)$ in parameters.

7. Decide whether the all-ones output is possible.

8. Describe every input giving the first column.

### Questions 9–12

$$
A=\begin{bmatrix}1&-1\\2&1\end{bmatrix}
$$

9. Describe $C(A)$ with as few generators as possible.

10. Find $N(A)$ in parameters.

11. Decide whether the all-ones output is possible.

12. Describe every input giving the first column.

### Questions 13–16

$$
A=\begin{bmatrix}0&0&0\\1&-2&3\\2&-4&6\end{bmatrix}
$$

13. Describe $C(A)$ with as few generators as possible.

14. Find $N(A)$ in parameters.

15. Decide whether the all-ones output is possible.

16. Describe every input giving the first column.

### Challenges

17. Can $C(A)=N(A)$ for a nonzero square matrix? Give evidence.

18. Prove $N(B)$ is contained in $N(AB)$.

19. When does appending a column leave the column space unchanged?

20. Prove that $A^2=0$ exactly when $C(A)$ lies in $N(A)$ for square $A$.

---

Previous: [1.6 Transposes, permutations and vector spaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-6/)

Next: [1.8 Pivot variables and special solutions](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-8/)
