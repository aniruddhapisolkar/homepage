---
title: "2.7 Cramer’s rule, inverse and volume"
description: "2.7 Cramer’s rule, inverse and volume in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

Suppose you can walk in two directions, $a_1=(2,1)$ and $a_2=(1,3)$. You want to reach $b=(5,5)$. How far should you walk in each direction?

We could solve two equations. Let's see how an area measurement can also give the answer.

## Keep one side fixed

Start with the parallelogram formed by $a_1$ and $a_2$. Its signed area is $2(3)-1(1)=5$. Now replace only the first side with the destination arrow $b$. The new area is $5(3)-1(5)=10$.

![Both shapes keep the same green side (1,3). Replacing (2,1) with (5,5) doubles the area.](/homepage/static/images/linear-algebra/2.7.svg)

Why did the area double? Think of the green side as the base. Sliding the other arrow along the base doesn't change the height. Only the part that moves away from the base matters.

Write the trip as $b=x_1a_1+x_2a_2$. The $x_2a_2$ part slides along the base. The $x_1a_1$ part scales the height by $x_1$. The new signed area must therefore equal $x_1$ times the old one. Divide to get $x_1=10/5=2$.

## Find the other weight

Put the first side back. Replace the second side with $b$ instead. The new signed area is $2(5)-5(1)=5$. Divide by the original 5 to get $x_2=1$.

Check by walking. Two steps of $(2,1)$ plus one of $(1,3)$ land at $(5,5)$.

This is **Cramer's rule**. To find $x_j$ in $Ax=b$, replace column $j$ by $b$ and divide the new determinant by $\det A$. Keep the signs. A negative answer means walking backward. If the original determinant is zero, the rule can't be used.

## Two more uses of the same calculation

Expand a replacement determinant along the new column. The entries of $b$ multiply the old cofactors in that column. Those weights become a row of the inverse after division. This explains the switch of indices in $(A^{-1})_{ij}=C_{ji}/\det A$.

For ordinary areas and volumes, take absolute values. A triangle takes half its parallelogram. A tetrahedron takes one sixth of its parallelepiped. If the corners don't start at zero, subtract the same starting corner from the others to get the edge vectors first.

## Why do cofactors appear transposed?

Put all the signed cofactors in a matrix $C$. An entry of $AC^T$ pairs a row of $A$ with a row of cofactors. When the row numbers agree, that's exactly a cofactor expansion of $\det A$.

What if they differ? Pair row one of $A$ with the cofactors for row two. Imagine copying row one over row two. The cofactors for row two haven't changed because their calculation deletes row two. The new matrix has two identical rows, so this sum is zero.

Thus $AC^T=(\det A)I$, even for a singular matrix. The transpose $C^T$ is called the **adjugate**. For a singular matrix the identity still holds, but we can't divide by the determinant to make an inverse.

## Move the starting corner before measuring

A triangle has corners $(1,2),(4,4),(2,6)$. Start at the first corner. The two edges are $(3,2)$ and $(1,4)$. Their determinant is $3(4)-1(2)=10$. The triangle occupies half the parallelogram, so the area is 5.

The same local area calculation works for a curved change of variables. At a point, put the two small coordinate directions into the columns of the derivative matrix, called the Jacobian. In polar coordinates these directions are $(\cos t,\sin t)$ and $(-r\sin t,r\cos t)$. Their determinant is $r$. This is the extra factor in the area element $r\,dr\,dt$.

## Find a perpendicular arrow and an area at once

In three dimensions two edges can tilt out of the coordinate planes. The **cross product** $u\times v$ points perpendicular to both edges. Its three coordinates are the signed first-row cofactors of a matrix whose second and third rows are $u^T$ and $v^T$.

Take $u=(1,0,1)$ and $v=(0,1,1)$. Deleting each column in turn gives $0-1$, $-(1-0)$ and $1-0$. Thus $u\times v=(-1,-1,1)$. Both dot products with the edges vanish. Its length $\sqrt3$ is the parallelogram area. Exchanging the two edges reverses the normal.

For a third edge $w$, the signed volume is $w^T(u\times v)$ by cofactor expansion. Divide its absolute value by the base area to get the perpendicular height. For $w=(0,0,2)$ the volume is 2 and the height is $2/\sqrt3$.

## Try it yourself

What happens if the destination is exactly $a_2$?

**Check your work.** Replacing the first column gives two identical sides, so the first weight is zero. Replacing the second changes nothing, so the second weight is one.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/cramers-rule-inverse-matrix-and-volume/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-7sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-7prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-7sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §5.3. Printed pages 273–287 correspond to PDF pages 284–298 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/cramers-rule-inverse-matrix-and-volume/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§5.2–5.3.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}2&-1\\1&3\end{bmatrix},b=(4,9)
$$

1. Find the simplex volume with vertices zero and the columns.

2. Compute every replacement determinant.

3. Solve $Ax=b$ and explain whether ratios work.

4. Form the transposed cofactor matrix and check its product with $A$.

### Questions 5–8

$$
A=\begin{bmatrix}1&2\\3&6\end{bmatrix},b=(2,6)
$$

5. Find the simplex volume with vertices zero and the columns.

6. Compute every replacement determinant.

7. Solve $Ax=b$ and explain whether ratios work.

8. Form the transposed cofactor matrix and check its product with $A$.

### Questions 9–12

$$
A=\begin{bmatrix}1&0&2\\2&1&0\\0&1&1\end{bmatrix},b=(1,3,2)
$$

9. Find the simplex volume with vertices zero and the columns.

10. Compute every replacement determinant.

11. Solve $Ax=b$ and explain whether ratios work.

12. Form the transposed cofactor matrix and check its product with $A$.

### Questions 13–16

$$
A=\begin{bmatrix}0&1&2\\1&0&1\\2&1&0\end{bmatrix},b=(2,1,4)
$$

13. Find the simplex volume with vertices zero and the columns.

14. Compute every replacement determinant.

15. Solve $Ax=b$ and explain whether ratios work.

16. Form the transposed cofactor matrix and check its product with $A$.

### Challenges

17. Find the area of the triangle $(1,2),(4,4),(2,6)$.

18. Prove the cofactor product identity even when $A$ is singular.

19. Explain why rank at most $n-2$ kills all cofactors of an $n$ by $n$ matrix.

20. How does scaling every edge of a tetrahedron by three change volume and inverse edge matrix?

---

Previous: [2.6 Determinant formulas and cofactors](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-6/)

Next: [2.8 Eigenvalues and eigenvectors](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-8/)
