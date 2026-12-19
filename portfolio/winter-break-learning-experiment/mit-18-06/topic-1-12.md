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

## Count overlapping spaces without counting twice

Consider all three-by-three symmetric matrices. Choose the three diagonal entries and the three above them. The entries below are forced, so the dimension is six. Upper triangular matrices also have six free entries.

What belongs to both spaces? A symmetric table with zeros below the diagonal must have zeros above it too. The intersection consists of diagonal matrices and has dimension three.

The **sum** of two spaces contains everything made by adding one member of each. Here it fills all nine positions. Use a symmetric matrix to match the desired lower triangle, then an upper triangular one to correct the rest. We counted the shared diagonal twice, so subtract it once.

$$\dim(S+U)=\dim S+\dim U-\dim(S\cap U)=6+6-3=9.$$

## A space whose members are functions

Both $\sin t$ and $\cos t$ solve $y''+y=0$. So does every combination $a\cos t+b\sin t$. The value at zero gives $a$, and the initial slope gives $b$. These two numbers specify the solution completely. We have a two-dimensional space even though a function has a value at every time.

## Measure a shortcut

Put eight people around a ring. Everyone knows their two neighbors. Opposite people are four introductions apart. Connect person 1 directly to person 5. Now 8 reaches 5 in two steps via 1 instead of three. Even people who didn't gain a new contact can benefit. When counting routes with powers of an adjacency matrix, the first positive power with a nonzero entry gives the shortest distance between distinct people.

## Try it yourself

If a bus also goes from 3 back to 1, how many three-ride walks return to 1 from 1 in the original chain with this return bus?

**Check your work.** Exactly one. The route is $1\to2\to3\to1$. That's entry $(1,1)$ of $A^3$ for the new network.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/matrix-spaces-rank-1-small-world-graphs/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-11sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-11prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-11sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §§3.3 and 10.1. Printed pages 150–163, 452–461 correspond to PDF pages 161–174, 463–472 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/matrix-spaces-rank-1-small-world-graphs/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§1.4 and 3.4 for the matrix ideas. Use the MIT summary for small-world graphs.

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
