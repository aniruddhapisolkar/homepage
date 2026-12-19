---
title: "2.2 Projections onto subspaces"
description: "2.2 Projections onto subspaces in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Stand at $b=(4,2)$ beside the diagonal road in direction $a=(1,1)$. Where is the nearest point? A point on the road looks like $p=ta$. At the closest point the remaining walk $e=b-p$ goes straight across the road. Otherwise moving a little along it would help.

Set $a^T(b-ta)=0$. This gives $t=a^Tb/(a^Ta)=6/2=3$, so $p=(3,3)$ and $e=(1,-1)$. Check the zero dot product. Any other road point adds a perpendicular leg to this last walk, increasing squared distance by the square of that leg.

![The shortest path from b to the diagonal ends at p at a right angle](/homepage/static/images/linear-algebra/2.2.svg)

Collect the work into $P=aa^T/(a^Ta)$ for nonzero $a$. Then $Pb=p$. Projecting again leaves $p$ fixed, so $P^2=P$. For a plane with independent columns in $A$, require the residual to be perpendicular to each column. Solve $A^TAx=A^Tb$ and take $p=Ax$.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projections-onto-subspaces/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 4

## Practice questions

*Original problems. Read tuples as column vectors unless specified. A semicolon inside a matrix starts a new row.*

1. For $a=(1,2),b=(3,-1)$, compute the closest point on the line through $a$.

2. For $a=(1,2),b=(3,-1)$, build $P$ and verify symmetry and $P^2=P$.

3. For $a=(1,2),b=(3,-1)$, find the distance to the hyperplane $a^Tx=0$.

4. For $a=(1,2),b=(3,-1)$, find the nearest point on $a^Tx=1$.

5. For $a=(2,-1,2),b=(1,4,2)$, compute the closest point on the line through $a$.

6. For $a=(2,-1,2),b=(1,4,2)$, build $P$ and verify symmetry and $P^2=P$.

7. For $a=(2,-1,2),b=(1,4,2)$, find the distance to the hyperplane $a^Tx=0$.

8. For $a=(2,-1,2),b=(1,4,2)$, find the nearest point on $a^Tx=1$.

9. For $a=(1,1,1,1),b=(2,5,0,9)$, compute the closest point on the line through $a$.

10. For $a=(1,1,1,1),b=(2,5,0,9)$, build $P$ and verify symmetry and $P^2=P$.

11. For $a=(1,1,1,1),b=(2,5,0,9)$, find the distance to the hyperplane $a^Tx=0$.

12. For $a=(1,1,1,1),b=(2,5,0,9)$, find the nearest point on $a^Tx=1$.

13. For $a=(1,0,-1),b=(2,3,2)$, compute the closest point on the line through $a$.

14. For $a=(1,0,-1),b=(2,3,2)$, build $P$ and verify symmetry and $P^2=P$.

15. For $a=(1,0,-1),b=(2,3,2)$, find the distance to the hyperplane $a^Tx=0$.

16. For $a=(1,0,-1),b=(2,3,2)$, find the nearest point on $a^Tx=1$.

17. Derive the projection onto the orthogonal complement from $P$.

18. Prove that rescaling $a$ leaves $P$ unchanged.

19. Find the projector onto the plane spanned by $(1,1,0),(0,1,1)$.

20. Give a nonsymmetric matrix squaring to itself and explain its geometry.

---

Previous: [2.1 Orthogonal vectors and subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-1/)

Next: [2.3 Least squares and projection matrices](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-3/)
