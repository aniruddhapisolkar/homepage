---
title: "1.13 Graphs, networks and incidence matrices"
description: "1.13 Graphs, networks and incidence matrices in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Label three junctions 1, 2, 3. Direct edges from 1 to 2, 2 to 3 and 1 to 3. Give each edge a row with $-1$ at its tail and $+1$ at its head. This **incidence matrix** $A$ converts node values into differences.

At heights $(2,5,9)$ the rises are $(3,4,7)$. Going by way of node 2 gives the same rise as going directly. Thus $(1,1,-1)$ lies in $N(A^T)$. As an edge flow it circulates with zero net inflow at every node.

![The two rises 3 and 4 add to the direct rise 7](/homepage/static/images/linear-algebra/1.13.svg)

Adding a constant to every height changes no rise. On a connected graph equal values along each edge force one common value. So $n$ nodes give rank $n-1$. For unit conductances the matrix $A^TA$ sums each node’s differences from its neighbors. Fix one height per connected component to remove the ambiguity.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/graphs-networks-incidence-matrices/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 10

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $E=(12,23,34)$, read $ij$ as an arrow from $i$ to $j$ and build $A$ on vertices 1 through 4.

2. For $E=(12,23,34)$, find a basis of constant-on-component potentials.

3. For $E=(12,23,34)$, find independent circulations spanning $N(A^T)$.

4. For $E=(12,23,34)$, solve $A^TAx=(1,0,0,-1)$ or explain the obstruction.

5. For $E=(12,23,34,41,13)$, read $ij$ as an arrow from $i$ to $j$ and build $A$ on vertices 1 through 4.

6. For $E=(12,23,34,41,13)$, find a basis of constant-on-component potentials.

7. For $E=(12,23,34,41,13)$, find independent circulations spanning $N(A^T)$.

8. For $E=(12,23,34,41,13)$, solve $A^TAx=(1,0,0,-1)$ or explain the obstruction.

9. For $E=(12,21,34)$, read $ij$ as an arrow from $i$ to $j$ and build $A$ on vertices 1 through 4.

10. For $E=(12,21,34)$, find a basis of constant-on-component potentials.

11. For $E=(12,21,34)$, find independent circulations spanning $N(A^T)$.

12. For $E=(12,21,34)$, solve $A^TAx=(1,0,0,-1)$ or explain the obstruction.

13. For $E=(12,13,14,23,24,34)$, read $ij$ as an arrow from $i$ to $j$ and build $A$ on vertices 1 through 4.

14. For $E=(12,13,14,23,24,34)$, find a basis of constant-on-component potentials.

15. For $E=(12,13,14,23,24,34)$, find independent circulations spanning $N(A^T)$.

16. For $E=(12,13,14,23,24,34)$, solve $A^TAx=(1,0,0,-1)$ or explain the obstruction.

17. Prove reversing one edge leaves $A^TA$ unchanged.

18. Why does a tree allow arbitrary edge differences?

19. Find the rank after connecting two separate components with one edge in terms of the old rank.

20. Show that the sum of squared edge rises equals $x^TA^TAx$.

---

Previous: [1.12 Matrix spaces, rank one and small worlds](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-12/)

Next: [2.1 Orthogonal vectors and subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-1/)
