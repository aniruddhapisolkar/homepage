---
title: "2.1 Orthogonal vectors and subspaces"
description: "2.1 Orthogonal vectors and subspaces in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Walk three blocks east and four north. Now imagine turning your whole route a quarter turn to the left. East becomes north, and north becomes west. Your new trip goes four west and three north.

![The arrows point three right and four up, and four left and three up. They meet at a right angle.](/homepage/static/images/linear-algebra/2.1.svg)

The arrows have the same length, five blocks. They meet at a right angle. How could you check that angle using only the numbers $(3,4)$ and $(-4,3)$?

## Multiply matching entries and add

The **dot product** pairs the first numbers, then the second numbers, and adds the products. Here we get

$$(3)(-4)+(4)(3)=-12+12=0.$$

We write this operation $x^Ty$. Turning the column $x$ into a row makes ordinary matrix multiplication do the arithmetic. Vectors whose dot product is zero are called **orthogonal**.

Pair a vector with itself and something familiar happens. We get $3^2+4^2=25$, the square of the length. The symbol $\|x\|$ means length, so $\|x\|=\sqrt{x^Tx}$.

## Why does zero mean a right angle?

Draw arrows $x$ and $y$ from the same starting point. The third side joining their tips has length $\|x-y\|$. Expand its square just as you would expand $(a-b)^2$.

$$\|x-y\|^2=x^Tx-2x^Ty+y^Ty.$$

When the dot product vanishes, the squared lengths of the two arrows add to the squared length of the third side. That's the Pythagorean theorem. It works in reverse too. For two nonzero arrows, this equality tells us the angle is a right angle.

The zero vector has no direction, but it still has dot product zero with every vector.

## A whole space of perpendicular directions

In three dimensions, think of a vertical pole and a level floor. Every horizontal direction is perpendicular to the pole. All the vectors perpendicular to a given space form its **orthogonal complement**.

Take a matrix with one row $(1,2,2)$. A vector $(x,y,z)$ belongs to its nullspace exactly when $x+2y+2z=0$. That's the dot product with the row. So the nullspace is the plane perpendicular to the row.

With more rows, the vector has to pass every row's test. This is why the nullspace is the orthogonal complement of the row space. Apply the same reasoning to the transpose to pair the column space with the left nullspace.

## Try it yourself

Does $(2,0,-1)$ lie in that plane?

**Check your work.** Yes. Its dot product with $(1,2,2)$ is $2+0-2=0$. You don't need to draw a three-dimensional picture to check.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/orthogonal-vectors-and-subspaces/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 4

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1&2&2\end{bmatrix}
$$

1. Find the orthogonal complement of the rows.

2. Find the orthogonal complement of the columns.

3. Compute $A^TA$ and compare its nullspace with $N(A)$.

4. Split the all-ones input into a row-space part and a perpendicular part.

### Questions 5–8

$$
A=\begin{bmatrix}1&1&0\\0&1&1\end{bmatrix}
$$

5. Find the orthogonal complement of the rows.

6. Find the orthogonal complement of the columns.

7. Compute $A^TA$ and compare its nullspace with $N(A)$.

8. Split the all-ones input into a row-space part and a perpendicular part.

### Questions 9–12

$$
A=\begin{bmatrix}1&2\\2&4\\3&6\end{bmatrix}
$$

9. Find the orthogonal complement of the rows.

10. Find the orthogonal complement of the columns.

11. Compute $A^TA$ and compare its nullspace with $N(A)$.

12. Split the all-ones input into a row-space part and a perpendicular part.

### Questions 13–16

$$
A=\begin{bmatrix}1&0&1&0\\0&1&0&1\end{bmatrix}
$$

13. Find the orthogonal complement of the rows.

14. Find the orthogonal complement of the columns.

15. Compute $A^TA$ and compare its nullspace with $N(A)$.

16. Split the all-ones input into a row-space part and a perpendicular part.

### Challenges

17. Prove $N(A^TA)=N(A)$ using squared length.

18. Can two planes through zero in three dimensions be orthogonal as subspaces?

19. Prove that a subspace meets its orthogonal complement only at zero.

20. Show that equal lengths of $u+v$ and $u-v$ imply orthogonality.

---

Previous: [1.13 Graphs, networks and incidence matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-13/)

Next: [2.2 Projections onto subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-2/)
