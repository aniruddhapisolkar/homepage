---
title: "1.10 Independence, basis and dimension"
description: "1.10 Independence, basis and dimension in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Imagine giving directions on a street grid. You can say “walk three blocks east and two north.” You could also say “walk two blocks northeast and one east,” where a northeast step moves one block each way.

Both descriptions reach $(3,2)$. Why have we got two ways of describing the very same trip? We gave ourselves a direction we could already build.

## Can you reach everything?

Suppose we allow fractional steps and negative steps. East $(1,0)$ and north $(0,1)$ together reach any point $(x,y)$. Take $x$ steps east and $y$ steps north.

The **span** of a list of vectors is everything we can reach by combining them. East and north span the plane. East and west only span a line. Adding northeast to east and north doesn't enlarge their span.

## Can you get back to zero without undoing each step separately?

Take one east step, one north step, and minus one northeast step. Their sum is zero.

$$1\begin{bmatrix}1\\0\end{bmatrix}+1\begin{bmatrix}0\\1\end{bmatrix}-1\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}.$$

This is a **dependence**. We used nonzero weights and ended up at zero. Rearrange this equation and you can express northeast using the other two directions.

A list is **independent** if the only weights that give zero are all zero. East and north pass that test. Moving north can never cancel any amount of eastward movement.

## Put the two tests together

A **basis** spans the space and is independent. Spanning means every point has a description. Independence means the description is unique. If two descriptions worked, subtracting them would give a trip back to zero with some nonzero weights.

The number of basis vectors is the **dimension**. The plane has dimension two, even when we describe it using three arrows.

To pick a basis from many columns, reduce the matrix. In our example the rows are already $(1,0,1)$ and $(0,1,1)$. Columns one and two have pivots. Keep those columns from the original matrix. Elimination preserves which combinations give zero but can change the actual arrows.

## Try it yourself

Could east and northeast be a basis?

**Check your work.** Yes. To reach $(x,y)$ take $y$ northeast steps and $x-y$ east steps. The vertical coordinate forces the first choice, and then the horizontal coordinate forces the other.

[MIT OpenCourseWare lesson](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/independence-basis-and-dimension/) · [Gilbert Strang, *Introduction to Linear Algebra*, 5th ed.](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html), Ch. 3

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1&1&2\\1&-1&0\end{bmatrix}
$$

1. Choose a basis from the columns.

2. Express each remaining column in that basis.

3. Extend your basis to the whole output space.

4. Find every single column whose deletion preserves the span.

### Questions 5–8

$$
A=\begin{bmatrix}1&2&0\\2&4&1\\3&6&1\end{bmatrix}
$$

5. Choose a basis from the columns.

6. Express each remaining column in that basis.

7. Extend your basis to the whole output space.

8. Find every single column whose deletion preserves the span.

### Questions 9–12

$$
A=\begin{bmatrix}1&1\\0&1\\1&0\\2&1\end{bmatrix}
$$

9. Choose a basis from the columns.

10. Express each remaining column in that basis.

11. Extend your basis to the whole output space.

12. Find every single column whose deletion preserves the span.

### Questions 13–16

$$
A=\begin{bmatrix}0&1&0&2\\0&0&1&3\\0&1&1&5\end{bmatrix}
$$

13. Choose a basis from the columns.

14. Express each remaining column in that basis.

15. Extend your basis to the whole output space.

16. Find every single column whose deletion preserves the span.

### Challenges

17. Why are four quadratics always dependent in the space of degree at most two?

18. Find a basis for symmetric three by three matrices.

19. Prove that adding a vector outside a span preserves independence of an independent list.

20. Find all $t$ for which $(1,t,0),(0,1,t),(t,0,1)$ form a basis.

---

Previous: [1.9 All solutions of Ax = b](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-9/)

Next: [1.11 The four fundamental subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-11/)
