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

## Try it yourself

What happens if the destination is exactly $a_2$?

**Check your work.** Replacing the first column gives two identical sides, so the first weight is zero. Replacing the second changes nothing, so the second weight is one.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/cramers-rule-inverse-matrix-and-volume/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 5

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
