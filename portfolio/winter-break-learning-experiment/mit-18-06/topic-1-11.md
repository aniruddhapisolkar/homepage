---
title: "1.11 The four fundamental subspaces"
description: "1.11 The four fundamental subspaces in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

A quiz has three questions worth one, two and three points. A teacher records your score and a second number equal to twice your score. What has the teacher learned about which questions you answered?

Write $x,y,z$ for the amounts of credit you earned on each question. We'll allow any real numbers while studying the rule. The two recorded numbers are

$$A\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}1&2&3\\2&4&6\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}.$$

There are three numbers going in and two coming out. Each side has two useful spaces. Let's find all four by asking what the numbers mean.

## On the input side, what counts and what disappears?

The first row measures $x+2y+3z$. The second measures exactly twice that. Only one independent measurement is made. All combinations of the rows form the **row space**. Here it's the line spanned by $(1,2,3)$.

What changes can escape detection? Solve $x+2y+3z=0$. Pick $y$ and $z$ freely. A basis of the **nullspace** is $(-2,1,0)$ and $(-3,0,1)$. For example, gaining one unit of credit on question two offsets losing two on question one.

That accounts for three input dimensions. One measured direction and two invisible directions.

## On the output side, what reports are possible?

Every possible report looks like $(s,2s)$. That's our **column space**, with basis $(1,2)$. We can reach every such pair by choosing $(s,0,0)$.

Suppose someone types in $(5,11)$. We need a quick way to spot the error. Multiply the first reading by $-2$ and add the second. Every valid report gives zero. This one gives $-10+11=1$.

The checking weights $(-2,1)$ cancel the two rows of $A$. All weights that do this make up the **left nullspace**. We call it “left” because the weights multiply from the left, $w^TA=0$. Equivalently $A^Tw=0$.

## Count before you calculate

For $m$ rows, $n$ columns and $r$ pivots, both the row and column spaces have dimension $r$. The input nullspace gets the remaining $n-r$ dimensions. The left nullspace gets $m-r$. In our example those last two counts are $3-1=2$ and $2-1=1$.

## Find the four bases with one reduction

Use a matrix with rows $(1,2,0),(0,1,1),(1,3,1)$. The last row is the sum of the first two. Put an identity matrix beside it to remember which subtractions you make.

Subtract the first two rows from the last. Then subtract twice row two from row one. The result is

$$\left[\begin{array}{ccc|ccc}1&0&-2&1&-2&0\\0&1&1&0&1&0\\0&0&0&-1&-1&1\end{array}\right].$$

**Row space.** The nonzero reduced rows $(1,0,-2)$ and $(0,1,1)$ span it because each row operation can be undone.

**Nullspace.** Set the third coordinate to one. The first two equations give $(2,-1,1)$ as a basis vector.

**Column space.** Return to the original pivot columns, $(1,0,1)$ and $(2,1,3)$. Using the reduced columns here would incorrectly force the third output to zero.

**Left nullspace.** Read the last row on the right. The weights $(-1,-1,1)$ tell us which original rows combined to give the zero row on the left. Apply those same weights to a target to test whether $-b_1-b_2+b_3=0$.

This also explains why row rank equals column rank. Each pivot gives both a nonzero reduced row and an independent original column. Both counts are two here.

## Try it yourself

A matrix has four rows, six columns and three pivots. How long is a left null vector and how many are in a basis?

**Check your work.** Each vector needs four weights, one per row. The basis has $4-3=1$ vector. Length of a list and dimension of a space are different counts.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-four-fundamental-subspaces/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-10sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-10prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-10sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §3.5. Printed pages 181–193 correspond to PDF pages 192–204 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-four-fundamental-subspaces/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — [§3.5 PDF](https://math.mit.edu/~gs/linearalgebra/ila6/ila6_3_5.pdf).

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1&2&0\\0&1&1\end{bmatrix}
$$

1. Predict the four dimensions by counting pivots.

2. Give bases for both spaces on the input side.

3. Give bases for both spaces on the output side.

4. Use the left nullspace to test an all-ones right side.

### Questions 5–8

$$
A=\begin{bmatrix}1&1\\2&2\\-1&-1\end{bmatrix}
$$

5. Predict the four dimensions by counting pivots.

6. Give bases for both spaces on the input side.

7. Give bases for both spaces on the output side.

8. Use the left nullspace to test an all-ones right side.

### Questions 9–12

$$
A=\begin{bmatrix}1&0&1\\0&1&1\\1&1&2\end{bmatrix}
$$

9. Predict the four dimensions by counting pivots.

10. Give bases for both spaces on the input side.

11. Give bases for both spaces on the output side.

12. Use the left nullspace to test an all-ones right side.

### Questions 13–16

$$
A=\begin{bmatrix}0&1&2&1\\0&2&4&2\\0&0&0&1\end{bmatrix}
$$

13. Predict the four dimensions by counting pivots.

14. Give bases for both spaces on the input side.

15. Give bases for both spaces on the output side.

16. Use the left nullspace to test an all-ones right side.

### Challenges

17. Which spaces are unchanged by invertible row operations? Prove it.

18. Construct a rank two matrix with left nullity three and nullity one.

19. Can a rectangular matrix have equal left and right nullities?

20. Recover a basis for the left nullspace by reducing $[A\mid I]$ and explain why it works.

---

Previous: [1.10 Independence, basis and dimension](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-10/)

Next: [1.12 Matrix spaces, rank one and small worlds](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-12/)
