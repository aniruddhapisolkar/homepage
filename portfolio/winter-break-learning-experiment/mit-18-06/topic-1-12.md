---
title: "1.12 Matrix spaces, rank one and small worlds"
description: "1.12 Matrix spaces, rank one and small worlds in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Treat a two by two matrix as four entries you can adjust. The four matrices with one entry equal to one and the rest zero form a basis. Symmetry ties two entries together and leaves three choices. Rank one is different. Adding the two diagonal single-entry matrices gives rank two.

A nonzero rank-one matrix has one column direction $u$. Record the multipliers in $v$ to get $uv^T$. For $u=(1,2)$ and $v=(3,0,1)$ the rows are $(3,0,1),(6,0,2)$. Acting on $x$ first makes the single number $v^Tx$, then scales $u$.

In a network set $A_{ij}=1$ for a link from $i$ to $j$ and zero otherwise. Each term $A_{ik}A_{kj}$ counts a route via $k$. Thus $A^2$ counts two-step walks. A single directed shortcut adds a rank-one matrix $e_i e_j^T$ and can shorten many journeys.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/matrix-spaces-rank-1-small-world-graphs/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 3, 10

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $A=[0,1,0;1,0,1;0,1,0]$, interpret the directed links and find the rank.

2. For $A=[0,1,0;1,0,1;0,1,0]$, express $A$ as a sum of rank-one matrices using as few terms as possible.

3. For $A=[0,1,0;1,0,1;0,1,0]$, count length-three walks from vertex one to each vertex.

4. For $A=[0,1,0;1,0,1;0,1,0]$, add a missing directed edge between distinct vertices and compute the change in $A^2$.

5. For $A=[0,1,0;0,0,1;1,0,0]$, interpret the directed links and find the rank.

6. For $A=[0,1,0;0,0,1;1,0,0]$, express $A$ as a sum of rank-one matrices using as few terms as possible.

7. For $A=[0,1,0;0,0,1;1,0,0]$, count length-three walks from vertex one to each vertex.

8. For $A=[0,1,0;0,0,1;1,0,0]$, add a missing directed edge between distinct vertices and compute the change in $A^2$.

9. For $A=[0,1,1;0,0,1;0,0,0]$, interpret the directed links and find the rank.

10. For $A=[0,1,1;0,0,1;0,0,0]$, express $A$ as a sum of rank-one matrices using as few terms as possible.

11. For $A=[0,1,1;0,0,1;0,0,0]$, count length-three walks from vertex one to each vertex.

12. For $A=[0,1,1;0,0,1;0,0,0]$, add a missing directed edge between distinct vertices and compute the change in $A^2$.

13. For $A=[0,1,1,1;1,0,0,0;1,0,0,0;1,0,0,0]$, interpret the directed links and find the rank.

14. For $A=[0,1,1,1;1,0,0,0;1,0,0,0;1,0,0,0]$, express $A$ as a sum of rank-one matrices using as few terms as possible.

15. For $A=[0,1,1,1;1,0,0,0;1,0,0,0;1,0,0,0]$, count length-three walks from vertex one to each vertex.

16. For $A=[0,1,1,1;1,0,0,0;1,0,0,0;1,0,0,0]$, add a missing directed edge between distinct vertices and compute the change in $A^2$.

17. Prove $(uv^T)^2=(v^Tu)uv^T$.

18. Find the dimension of the space of four by four matrices with zero row sums.

19. Classify rank-one matrices satisfying $A^2=A$.

20. Compare the maximum shortest distance on a six-cycle before and after adding one undirected diameter.

---

Previous: [1.11 The four fundamental subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-11/)

Next: [1.13 Graphs, networks and incidence matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-13/)
