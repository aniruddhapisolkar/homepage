---
title: "1.13 Graphs, networks and incidence matrices"
description: "1.13 Graphs, networks and incidence matrices in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

A trail starts at height 2, passes a lookout at height 5 and ends at height 9. Another trail goes straight from the start to the finish. How much height do you gain on each route?

![A climb from 2 to 5 and then 9 gains seven units, just like the direct route.](/homepage/static/images/linear-algebra/1.13.svg)

The first climb gains $5-2=3$. The next gains $9-5=4$. Together they gain seven, just like the direct trail. This small observation lets us check measurements across an entire network.

## Give each trail one row

Call the three places **nodes** and the trails **edges**. Choose a travel direction on each edge. To calculate a rise, subtract the starting height and add the ending height. Give the start a $-1$, the end a $+1$ and every other node a zero.

The first row below describes the trip from 1 to 2. The next two describe 2 to 3 and 1 to 3. This table is an **incidence matrix**.

$$Ax=\begin{bmatrix}-1&1&0\\0&-1&1\\-1&0&1\end{bmatrix}\begin{bmatrix}2\\5\\9\end{bmatrix}=\begin{bmatrix}3\\4\\7\end{bmatrix}.$$

Read down the result. Each entry is a change along a trail. The input listed places, while the output lists trips.

## What information did we lose?

Add ten to every height. All rises stay the same because the extra tens cancel. In fact, on a connected network, the only way all rises can be zero is for every node to have the same height. Follow any path to see why.

So one starting height is enough to recover the others from consistent rises. A connected graph with $n$ nodes has one free height and rank $n-1$. If the graph falls into separate pieces, each piece needs its own starting height.

## How do we catch a bad reading?

The first two rows add to the third. So the reported rises must satisfy $b_1+b_2-b_3=0$. A report of $(3,4,8)$ fails that test. The weights $(1,1,-1)$ belong to the left nullspace.

Those same weights describe walking up the two short trails and back down the long one. Each node has as much coming in as going out. That's a **circulation**.

For general edge flows $f$, $A^Tf$ computes inflow minus outflow at each node. If you plug in the rises for $f$, you get $A^TAx$. Its first entry is $(2-5)+(2-9)=-10$, the sum of the first height's differences from its neighbors.

## Choose enough edges to connect everyone

A **tree** connects all the nodes without a loop. To build one, start with one node and add a new node with one edge at a time. Connecting $n$ nodes takes $n-1$ edges. Their incidence rows are independent because a leaf appears in only one edge. Any combination giving zero must give that edge weight zero. Remove the leaf and repeat.

Each extra edge closes a loop with the path already in the tree. Give that loop flow one, with negative signs where you go against an arrow. These flows are independent because each uses its own new edge. A connected graph with $m$ edges therefore has $m-n+1$ independent loops.

For a connected drawing with no crossing edges, each extra edge splits a face into two. A tree starts with just the outside face. Counting the outside gives $f=1+(m-n+1)$, or Euler's formula $n-m+f=2$. Our triangle has three nodes, three edges and two faces.

## From heights to an electrical network

Read the node values as voltages. With our arrow convention $Ax$ measures end voltage minus start voltage. Current flows toward lower voltage, so the current along each arrow is its negative rise times its conductance. If $G$ holds the conductances on its diagonal, $i=-GAx$.

Kirchhoff's current law says inflow and external supply must balance. With external supply $s$, write $A^Ti+s=0$. Substitution gives $A^TGAx=s$. The supplies must sum to zero because every internal current leaves one node and enters another. Choose one voltage as zero to remove the arbitrary common shift.

## Try it yourself

Reverse the direct edge. What happens to the consistency check?

**Check your work.** Its rise becomes $-7$. Now all three arrows follow a loop, so add the rises. We get $3+4-7=0$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/graphs-networks-incidence-matrices/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-12sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-12prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-12sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §10.1. Printed pages 452–461 correspond to PDF pages 463–472 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/graphs-networks-incidence-matrices/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §3.5 for the four spaces. Use MIT’s network lesson for the graph applications.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
E=(12,23,34)
$$

1. Read $ij$ as an arrow from $i$ to $j$ and build $A$ on vertices 1 through 4.

2. Find a basis of constant-on-component potentials.

3. Find independent circulations spanning $N(A^T)$.

4. Solve $A^TAx=(1,0,0,-1)$ or explain the obstruction.

### Questions 5–8

$$
E=(12,23,34,41,13)
$$

5. Read $ij$ as an arrow from $i$ to $j$ and build $A$ on vertices 1 through 4.

6. Find a basis of constant-on-component potentials.

7. Find independent circulations spanning $N(A^T)$.

8. Solve $A^TAx=(1,0,0,-1)$ or explain the obstruction.

### Questions 9–12

$$
E=(12,21,34)
$$

9. Read $ij$ as an arrow from $i$ to $j$ and build $A$ on vertices 1 through 4.

10. Find a basis of constant-on-component potentials.

11. Find independent circulations spanning $N(A^T)$.

12. Solve $A^TAx=(1,0,0,-1)$ or explain the obstruction.

### Questions 13–16

$$
E=(12,13,14,23,24,34)
$$

13. Read $ij$ as an arrow from $i$ to $j$ and build $A$ on vertices 1 through 4.

14. Find a basis of constant-on-component potentials.

15. Find independent circulations spanning $N(A^T)$.

16. Solve $A^TAx=(1,0,0,-1)$ or explain the obstruction.

### Challenges

17. Prove reversing one edge leaves $A^TA$ unchanged.

18. Why does a tree allow arbitrary edge differences?

19. Find the rank after connecting two separate components with one edge in terms of the old rank.

20. Show that the sum of squared edge rises equals $x^TA^TAx$.

---

Previous: [1.12 Matrix spaces, rank one and small worlds](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-12/)

Next: [2.1 Orthogonal vectors and subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-1/)
