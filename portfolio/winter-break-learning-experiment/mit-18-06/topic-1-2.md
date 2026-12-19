---
title: "1.2 What a matrix does"
description: "1.2 What a matrix does in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

You took two quizzes. Your teacher remembers that your scores added up to four. Can you tell what you scored on each?

Maybe you got three points and one point. Maybe you got two on each. The problem is that the teacher saved only the sum. Several different answers look exactly alike once we add them.

![Three different score pairs all have a total of four.](/homepage/static/images/linear-algebra/1.2.svg)

Compare the first two rows. The first score went down by one and the second went up by one. The change $(-1,1)$ has a total of zero. You can add that change to any pair without affecting its sum.

## Think of a matrix as a rule

Let's write $T(x,y)=x+y$. The letter $T$ names the rule. The two numbers in parentheses go in and one number comes out.

To discover what each score contributes, try one point at a time. First feed in $(1,0)$. The answer is 1. Next feed in $(0,1)$. The answer is also 1. Put those answers into columns. We get a matrix with just one row.

$$\begin{bmatrix}1&1\end{bmatrix}\begin{bmatrix}3\\1\end{bmatrix}=1\cdot3+1\cdot1=4.$$

Why do these two tests tell us so much? We can build $(3,1)$ out of three copies of $(1,0)$ and one copy of $(0,1)$. For this rule, we can also build the answer out of the corresponding outputs. A rule is **linear** when this works for any sums and any numerical multiples.

## Save one more piece of information

Suppose the teacher also remembers that your first score beat your second by two. Now we know $x+y=4$ and $x-y=2$. Add those equations. We get $2x=6$, so $x=3$ and $y=1$.

Let's build the new matrix. One point on the first quiz increases both the total and the difference by one. Its column is $(1,1)$. One point on the second quiz increases the total by one but decreases the difference by one. Its column is $(1,-1)$.

$$\begin{bmatrix}1&1\\1&-1\end{bmatrix}\begin{bmatrix}3\\1\end{bmatrix}=\begin{bmatrix}4\\2\end{bmatrix}.$$

The two columns now point in different directions. By combining them we can reach any pair of real numbers. The **rank** counts how many independent output directions we have. It rose from one to two.

Saving twice the total instead of the difference would have given us two readings, but we could predict the second from the first. The rank would still be one.

## The difference between a reading and a change

A running total reads 3, then 8, then 6. Starting from zero, you must have added 3, added 5, then taken away 2. A **difference matrix** does those subtractions.

$$D=\begin{bmatrix}1&0&0\\-1&1&0\\0&-1&1\end{bmatrix},\qquad D\begin{bmatrix}3\\8\\6\end{bmatrix}=\begin{bmatrix}3\\5\\-2\end{bmatrix}.$$

Read each row. The first copies the starting reading. The second subtracts the first reading from the second. The third subtracts the second from the third.

Can you go backward? Add up the changes as you go. The matrix for these running sums has rows $(1,0,0),(1,1,0),(1,1,1)$. Call it $S$. Try multiplying $SD$. The subtractions cancel, leaving the identity. Taking differences and taking running sums undo each other, much like differentiation and integration with a known starting value.

## What if the readings go around a circle?

Instead of measuring the first reading from zero, subtract the last reading from it. Our changes become $(-3,5,-2)$. They add to zero. Every reading appears once with a plus and once with a minus sign.

This time $(13,18,16)$ gives the same changes. An unknown common starting level has disappeared. Any triple of changes $(a,b,c)$ with sum zero is possible. Start at 0, take the next readings to be $b$ and $b+c$, and the first change is $-(b+c)=a$. We have described a whole plane of outputs with a single condition.

## Try it yourself

A rule returns $(x+y,3x+3y)$. Which inputs give $(4,12)$?

**Check your work.** Pick any first score $t$. The other must be $4-t$. The second reading merely confirms that three times four is twelve.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/an-overview-of-key-ideas/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-13sum/) · [Recitation video](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/an-overview-of-key-ideas/)

MIT provides a recitation for this overview. Use the exercises below for written practice.

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §1.3. Printed pages 22–30 correspond to PDF pages 33–41 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/an-overview-of-key-ideas/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§1.3–1.4 and 2.2.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
T(x,y)=(x+2y,2x+4y)
$$

1. Build the matrix from unit inputs.

2. Describe all inputs hidden at zero.

3. Find every input sharing the output of $(2,-1)$.

4. Find the rank and decide whether every output in the stated coordinate space is possible.

### Questions 5–8

$$
T(x,y)=(x-y,y,x)
$$

5. Build the matrix from unit inputs.

6. Describe all inputs hidden at zero.

7. Find every input sharing the output of $(2,-1)$.

8. Find the rank and decide whether every output in the stated coordinate space is possible.

### Questions 9–12

$$
T(x,y)=(0,0)
$$

9. Build the matrix from unit inputs.

10. Describe all inputs hidden at zero.

11. Find every input sharing the output of $(2,-1)$.

12. Find the rank and decide whether every output in the stated coordinate space is possible.

### Questions 13–16

$$
T(x,y)=(3x+y,x-y)
$$

13. Build the matrix from unit inputs.

14. Describe all inputs hidden at zero.

15. Find every input sharing the output of $(2,-1)$.

16. Find the rank and decide whether every output in the stated coordinate space is possible.

### Challenges

17. Can three scores be recovered from two linear totals? Explain geometrically.

18. Show why adding one to every score breaks linearity.

19. Design a rule hiding precisely multiples of $(2,-3)$.

20. Prove that unique recovery on reachable outputs is equivalent to hiding only zero.

---

Previous: [1.1 The geometry of linear equations](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-1/)

Next: [1.3 Elimination with matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-3/)
