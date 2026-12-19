---
title: "2.2 Projections onto subspaces"
description: "2.2 Projections onto subspaces in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

You're standing at $(4,2)$. A straight road follows the diagonal $y=x$. Where should you step onto the road if you want the shortest walk?

You could walk left to $(2,2)$ or up to $(4,4)$. Each trip is two units long. Try walking one unit left and one up at the same time. You reach $(3,3)$ in just $\sqrt2$ units.

![From (4, 2) the shortest path goes up one and left one to (3, 3).](/homepage/static/images/linear-algebra/2.2.svg)

## Why can't we do better?

From $(3,3)$, pick any other point on the road. The orange path and the stretch along the road make a right angle. A direct walk from your starting point to that other point is the hypotenuse. It has to be longer than the orange path.

We call the closest point the **projection** of your position onto the road. Let's find it without guessing.

## First find how far along the road to go

Name your position $b=(4,2)$ and the road's direction $a=(1,1)$. Every point on the road is some number of steps along $a$, so write the point we're looking for as $p=ta$.

The difference from that point to you is $b-p=(4-t,2-t)$. We want this difference perpendicular to the road. Take its dot product with $(1,1)$ and set it to zero.

$$(4-t)+(2-t)=0.$$

So $6-2t=0$, giving $t=3$. Three steps along $(1,1)$ give the point $(3,3)$. The leftover vector $e=b-p=(1,-1)$ is called the **residual**.

## Use the same steps for any line through zero

For any nonzero direction $a$, the perpendicularity condition is $a^T(b-ta)=0$. Move the second term to the other side and divide.

$$t=\frac{a^Tb}{a^Ta},\qquad p=ta.$$

Keep the distinction clear. The first answer tells you how many steps. The second gives the actual point. Writing $p=Pb$ packages this calculation in a **projection matrix** $P=aa^T/(a^Ta)$.

Project a point that already lies on the road and it stays put. That's why $P^2=P$. For a plane, the leftover vector must be perpendicular to both directions spanning it. We'll use that idea to fit a line to data.

## Find the nearest point on a plane

Let the plane be spanned by $a_1=(1,0,1)$ and $a_2=(0,1,1)$. We want the point closest to $b=(1,1,0)$. Any point on the plane looks like $p=(s,t,s+t)$. The remaining walk is $(1-s,1-t,-s-t)$.

Force that walk to be perpendicular to $a_1$. We get $1-s-s-t=0$. Using $a_2$ instead gives $1-t-s-t=0$. So $2s+t=1$ and $s+2t=1$. Subtract to get $s=t$, then $s=t=1/3$.

Our closest point is $(1,1,2)/3$. The leftover $(2,2,-2)/3$ has zero dot product with both columns. Adding separate projections onto the two lines would give the wrong answer here because the two spanning directions aren't perpendicular.

## Project many targets with one matrix

With $A$ built from the spanning columns, the tests above say $A^T(b-Ax)=0$. Independent columns let us solve for $x$ and multiply by $A$.

$$P=A(A^TA)^{-1}A^T,\qquad p=Pb.$$

This matrix is symmetric and $P^2=P$. The first fact distinguishes an orthogonal projection from a slanted one. The second says projecting twice adds nothing. The complementary matrix $I-P$ keeps the leftover. Check that $P(I-P)=0$.

For a shifted plane containing a known point $c$, subtract $c$ before projecting and add it back afterward. The answer is $c+P(b-c)$. If the columns are dependent, pick a basis of the plane first.

## Try it yourself

Change the road direction to $(2,2)$. Does the closest point change?

**Check your work.** Each step is twice as big. The formula gives $t=12/8=1.5$, and $1.5(2,2)$ still gives $(3,3)$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projections-onto-subspaces/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-2sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-2prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-2sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §4.2. Printed pages 206–218 correspond to PDF pages 217–229 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projections-onto-subspaces/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §4.2.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
a=(1,2),b=(3,-1)
$$

1. Compute the closest point on the line through $a$.

2. Build $P$ and verify symmetry and $P^2=P$.

3. Find the distance to the hyperplane $a^Tx=0$.

4. Find the nearest point on $a^Tx=1$.

### Questions 5–8

$$
a=(2,-1,2),b=(1,4,2)
$$

5. Compute the closest point on the line through $a$.

6. Build $P$ and verify symmetry and $P^2=P$.

7. Find the distance to the hyperplane $a^Tx=0$.

8. Find the nearest point on $a^Tx=1$.

### Questions 9–12

$$
a=(1,1,1,1),b=(2,5,0,9)
$$

9. Compute the closest point on the line through $a$.

10. Build $P$ and verify symmetry and $P^2=P$.

11. Find the distance to the hyperplane $a^Tx=0$.

12. Find the nearest point on $a^Tx=1$.

### Questions 13–16

$$
a=(1,0,-1),b=(2,3,2)
$$

13. Compute the closest point on the line through $a$.

14. Build $P$ and verify symmetry and $P^2=P$.

15. Find the distance to the hyperplane $a^Tx=0$.

16. Find the nearest point on $a^Tx=1$.

### Challenges

17. Derive the projection onto the orthogonal complement from $P$.

18. Prove that rescaling $a$ leaves $P$ unchanged.

19. Find the projector onto the plane spanned by $(1,1,0),(0,1,1)$.

20. Give a nonsymmetric matrix squaring to itself and explain its geometry.

---

Previous: [2.1 Orthogonal vectors and subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-1/)

Next: [2.3 Least squares and projection matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-3/)
