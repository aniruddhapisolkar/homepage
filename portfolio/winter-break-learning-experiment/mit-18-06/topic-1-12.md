---
title: "1.12 Matrix spaces, rank one and small worlds"
description: "1.12 Matrix spaces, rank one and small worlds in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

A café sells three drinks. On Monday it sells three teas, no coffees and one juice. On Tuesday it sells twice as much of each. How many numbers do you really need to describe the pattern?

$$A=\begin{bmatrix}3&0&1\\6&0&2\end{bmatrix}.$$

You could store all six counts. Or you could store the pattern $(3,0,1)$ and say the two days use multipliers 1 and 2.

## Build a table from two lists

Put the day multipliers in a column $u$ and the drink counts in a row $v^T$. Multiply each entry of the column by the whole row.

$$uv^T=\begin{bmatrix}1\\2\end{bmatrix}\begin{bmatrix}3&0&1\end{bmatrix}=\begin{bmatrix}3&0&1\\6&0&2\end{bmatrix}.$$

Every nonzero column points along $(1,2)$. There's only one independent column, so the rank is one. Any rank-one matrix can be built this way. Pick a nonzero column as $u$, then record how much of it each column needs.

## Can matrices themselves be vectors?

Yes. You can add two tables of the same shape entry by entry. You can double every entry. A two-by-two table has four independently adjustable positions. The four tables with a single 1 and three zeros form a basis.

Rank-one tables don't form a subspace. Put a 1 in the upper left of one blank table and a 1 in the lower right of another. Each has rank one, but their sum is the identity, of rank two.

## What does a shortcut change?

Imagine a different table. Its rows are starting towns and its columns are destinations. Put a 1 wherever there is a direct bus and zero otherwise. Suppose buses go from town 1 to 2 and from 2 to 3.

$$A=\begin{bmatrix}0&1&0\\0&0&1\\0&0&0\end{bmatrix}.$$

Can you get from 1 to 3 in exactly two rides? Multiply row 1 by column 3. The answer is $0(0)+1(1)+0(0)=1$. Each term tries a different transfer town. Only town 2 works. That's why entry $(i,j)$ of $A^2$ counts two-step walks.

Adding a direct bus from 1 to 3 changes just one entry. The change matrix has rank one. In a large network a single shortcut can shorten routes for many travelers who pass through those towns. This helps explain how a network can have few connections per person yet short paths between people.

## Try it yourself

If a bus also goes from 3 back to 1, how many three-ride walks return to 1 from 1 in the original chain with this return bus?

**Check your work.** Exactly one. The route is $1\to2\to3\to1$. That's entry $(1,1)$ of $A^3$ for the new network.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/matrix-spaces-rank-1-small-world-graphs/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 3, 10

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}0&1&0\\1&0&1\\0&1&0\end{bmatrix}
$$

1. Interpret the directed links and find the rank.

2. Express $A$ as a sum of rank-one matrices using as few terms as possible.

3. Count length-three walks from vertex one to each vertex.

4. Add a missing directed edge between distinct vertices and compute the change in $A^2$.

### Questions 5–8

$$
A=\begin{bmatrix}0&1&0\\0&0&1\\1&0&0\end{bmatrix}
$$

5. Interpret the directed links and find the rank.

6. Express $A$ as a sum of rank-one matrices using as few terms as possible.

7. Count length-three walks from vertex one to each vertex.

8. Add a missing directed edge between distinct vertices and compute the change in $A^2$.

### Questions 9–12

$$
A=\begin{bmatrix}0&1&1\\0&0&1\\0&0&0\end{bmatrix}
$$

9. Interpret the directed links and find the rank.

10. Express $A$ as a sum of rank-one matrices using as few terms as possible.

11. Count length-three walks from vertex one to each vertex.

12. Add a missing directed edge between distinct vertices and compute the change in $A^2$.

### Questions 13–16

$$
A=\begin{bmatrix}0&1&1&1\\1&0&0&0\\1&0&0&0\\1&0&0&0\end{bmatrix}
$$

13. Interpret the directed links and find the rank.

14. Express $A$ as a sum of rank-one matrices using as few terms as possible.

15. Count length-three walks from vertex one to each vertex.

16. Add a missing directed edge between distinct vertices and compute the change in $A^2$.

### Challenges

17. Prove $(uv^T)^2=(v^Tu)uv^T$.

18. Find the dimension of the space of four by four matrices with zero row sums.

19. Classify rank-one matrices satisfying $A^2=A$.

20. Compare the maximum shortest distance on a six-cycle before and after adding one undirected diameter.

---

Previous: [1.11 The four fundamental subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-11/)

Next: [1.13 Graphs, networks and incidence matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-13/)
