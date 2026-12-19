---
title: "1.9 All solutions of Ax = b"
description: "1.9 All solutions of Ax = b in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

You have four hours to spend on reading and practice. How many ways can you split the time?

Let $x$ be reading hours and $y$ practice hours. One plan is $(0,4)$. Move an hour from practice to reading and you get $(1,3)$. Do it again and you get $(2,2)$.

![The table gives three solutions of x + y = 4. Moving right by one and down by one keeps the sum fixed.](/homepage/static/images/linear-algebra/1.9.svg)

Two pieces describe every plan. Start with one plan that works. Then make any change that preserves the total.

$$(x,y)=(0,4)+t(1,-1).$$

For the schedule, $t$ must be between zero and four. For the equation $x+y=4$ by itself, any real $t$ works.

## Find the starting point by elimination

Try a bigger system. We want $x+y+z=4$ and $y+2z=3$. Subtract the second equation from the first. This removes $y$ and leaves $x-z=1$.

$$\left[\begin{array}{ccc|c}1&0&-1&1\\0&1&2&3\end{array}\right].$$

The first two columns each have a leading 1 with zeros everywhere else in that column. The second leading 1 is farther right than the first. With any all-zero rows at the bottom, this is **reduced row echelon form**. It lets us read off $x=1+z$ and $y=3-2z$.

The last variable is free. Set $z=0$ to get one working answer, called a **particular solution**. Then set $z=t$ to see what changes.

$$\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}1\\3\\0\end{bmatrix}+t\begin{bmatrix}1\\-2\\1\end{bmatrix}.$$

Check the change in each original row. The first gives $1-2+1=0$. The second gives $-2+2=0$. Every step in this direction preserves both totals.

## Why this gives all the answers

If $p$ and $v$ both solve $Ax=b$, subtract their outputs. You get $A(v-p)=b-b=0$. So the difference must belong to the nullspace. Conversely, adding any nullspace vector to $p$ keeps the output equal to $b$.

First check that a starting point exists. A reduced row saying $0=5$ rules one out. Otherwise, no free variables means one answer. Even one free variable means infinitely many real answers.

## Predict the number of solutions before solving

A pivot in every row means no row is left over to impose a condition on the totals. A pivot in every variable column means no variable is free. These are separate tests.

**Both tests pass.** The matrix is square with full rank. Every right side has exactly one solution.

**Only the row test passes.** The equation $x+y=b$ has a pivot in its only row. Every $b$ works, and you can choose $y$ freely.

**Only the column test passes.** The two equations $x=b_1$ and $2x=b_2$ have just one variable and one pivot. You get a unique answer if $b_2=2b_1$ and none otherwise.

**Neither test passes.** Try $x+y=b_1$ and $2x+2y=b_2$. Again we need $b_2=2b_1$. If that holds we have infinitely many answers, since one variable is free.

## Keep the right side attached

Suppose elimination changes the left side of a row to zero. Carry the very same subtractions through the symbols on the right. In the last example subtracting twice the first equation gives $0=b_2-2b_1$. This single equation describes every allowable target. Reducing only the coefficient matrix would hide that information.

## Try it yourself

In the three-variable example, what happens at $z=2$?

**Check your work.** Add twice $(1,-2,1)$ to $(1,3,0)$. The result $(3,-1,2)$ gives $3-1+2=4$ and $-1+4=3$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/solving-ax-b-row-reduced-form-r/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-8sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-8prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-8sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §§3.3–3.4. Printed pages 150–180 correspond to PDF pages 161–191 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/solving-ax-b-row-reduced-form-r/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§3.2–3.4.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1&2\\2&4\end{bmatrix},b=(3,t)
$$

1. Reduce $[A\mid b]$ and state consistency conditions.

2. Give all solutions when consistent.

3. Find $t$ allowing a solution with first coordinate zero.

4. Classify the possible numbers of solutions as $b$ varies freely.

### Questions 5–8

$$
A=\begin{bmatrix}1&1&0\\0&1&1\end{bmatrix},b=(t,2)
$$

5. Reduce $[A\mid b]$ and state consistency conditions.

6. Give all solutions when consistent.

7. Find $t$ allowing a solution with first coordinate zero.

8. Classify the possible numbers of solutions as $b$ varies freely.

### Questions 9–12

$$
A=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix},b=(1,t,4)
$$

9. Reduce $[A\mid b]$ and state consistency conditions.

10. Give all solutions when consistent.

11. Find $t$ allowing a solution with first coordinate zero.

12. Classify the possible numbers of solutions as $b$ varies freely.

### Questions 13–16

$$
A=\begin{bmatrix}1&2&3\\2&4&6\\1&1&1\end{bmatrix},b=(2,4,t)
$$

13. Reduce $[A\mid b]$ and state consistency conditions.

14. Give all solutions when consistent.

15. Find $t$ allowing a solution with first coordinate zero.

16. Classify the possible numbers of solutions as $b$ varies freely.

### Challenges

17. Prove the midpoint of two solutions solves the same system.

18. When is the solution set a subspace?

19. Construct a system whose solutions form the line $(1,2,3)+t(2,0,1)$.

20. Show that solvability for every unit right side gives a right inverse.

---

Previous: [1.8 Pivot variables and special solutions](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-8/)

Next: [1.10 Independence, basis and dimension](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-10/)
