---
title: "1.6 Transposes, permutations and vector spaces"
description: "1.6 Transposes, permutations and vector spaces in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Three runners finish in order Ana, Ben, Cam. Someone lists them as Ben, Cam, Ana. How would you put them back?

Write the three names as placeholders $a,b,c$. The new list is $(b,c,a)$. To restore the original order, move the last entry to the front. Doing the original shuffle a second time would give $(c,a,b)$ instead.

## Build a matrix that picks entries

To pick $b$ from $(a,b,c)$, use the row $(0,1,0)$. It gives $0a+1b+0c$. Build the next two rows the same way.

$$P=\begin{bmatrix}0&1&0\\0&0&1\\1&0&0\end{bmatrix},\qquad P^T=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}.$$

The first matrix is called a **permutation matrix**. It has one 1 in each row and column and zeros everywhere else.

Read the first column of $P$ across the first row of the second matrix. We've done that for every column. This operation is the **transpose**. Try $P^T$ on $(b,c,a)$. Its rows pick the last, first and second entries, in that order. We recover $(a,b,c)$.

Any permutation works this way, so $P^TP=I$. For other matrices the transpose still trades rows for columns, but it usually won't undo the matrix. A two-row, three-column table becomes a three-row, two-column table. Transposing a product reverses the order, $(AB)^T=B^TA^T$.

## Which lists can we freely combine?

Imagine instead that the three numbers record money gained or lost by three friends trading with each other. The total must be zero. Rearranging the entries keeps that true. What about adding two days together?

Take $(3,-1,-2)$ and $(-1,2,-1)$. Their sum $(2,1,-3)$ still totals zero. Doubling or halving either list preserves a zero total too.

A **vector space** lets us add vectors and multiply them by numbers while following the usual arithmetic rules. A **subspace** is a collection inside a vector space that works as a vector space itself. For a nonempty collection of triples, check that sums and all scalar multiples stay inside.

For zero totals the reason is simple. Adding lists adds their totals, and scaling a list scales its total. Zero plus zero and any multiple of zero are still zero.

## How many shuffles are there?

For three entries you have three choices for the first place, two for the next and one for the last. That's six permutations. For $n$ entries the count is $n!$. Left multiplication by a permutation matrix rearranges rows. Right multiplication rearranges columns. Check with the swap matrix on a table with two rows and two columns.

A useful consequence of $(AB)^T=B^TA^T$ is that $A^TA$ always equals its transpose. If $A$ is invertible, transpose $AA^{-1}=I$ to see that $(A^{-1})^T$ undoes $A^T$.

## Recognize every kind of subspace in three dimensions

Start with zero. Allow multiples of one nonzero arrow and you get a line through zero. Add a direction off the line and all combinations fill a plane through zero. A third direction outside the plane fills the whole space. These exhaust the possibilities, including the zero space itself.

Which of those spaces contain both the horizontal and vertical axes in a plane? Their union contains both axes, but adding $(1,0)$ to $(0,1)$ lands off both. The smallest subspace containing the two axes must include every sum, so it's the whole plane.

An intersection behaves differently. If two vectors obey both sets of linear restrictions, every combination still obeys both. For example, intersect $x+y+z=0$ with $z=0$ and you get the line of multiples of $(1,-1,0)$.

## Move a matrix to the other side of a dot product

Think of $Ax$ as a list of measurements and $y$ as the weights used to score them. You can either weight the measurements or first combine the measuring rows. The identity $(Ax)^Ty=x^T(A^Ty)$ says both ways give the same score. It follows immediately from the product transpose rule. Later this will let us replace many perpendicularity tests by one matrix equation.

## Try it yourself

Do triples that total ten form a subspace?

**Check your work.** No. Doubling $(10,0,0)$ gives $(20,0,0)$. One example that leaves the collection is enough to disprove closure.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/transposes-permutations-vector-spaces/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-5sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-5prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-5sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §2.7. Printed pages 109–122 correspond to PDF pages 120–133 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/transposes-permutations-vector-spaces/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§2.4 and 3.1.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
P(a,b,c)=(b,c,a)
$$

1. Write $P$ and its transpose.

2. Find the least positive $k$ with $P^k=I$.

3. Describe the subspace fixed by $P$.

4. Describe all outputs of $I-P$ by linear equations.

### Questions 5–8

$$
P(a,b,c)=(c,b,a)
$$

5. Write $P$ and its transpose.

6. Find the least positive $k$ with $P^k=I$.

7. Describe the subspace fixed by $P$.

8. Describe all outputs of $I-P$ by linear equations.

### Questions 9–12

$$
P(a,b,c)=(c,a,b)
$$

9. Write $P$ and its transpose.

10. Find the least positive $k$ with $P^k=I$.

11. Describe the subspace fixed by $P$.

12. Describe all outputs of $I-P$ by linear equations.

### Questions 13–16

$$
P(a,b,c)=(a,c,b)
$$

13. Write $P$ and its transpose.

14. Find the least positive $k$ with $P^k=I$.

15. Describe the subspace fixed by $P$.

16. Describe all outputs of $I-P$ by linear equations.

### Challenges

17. Test the union of two distinct lines through zero for closure.

18. Prove intersections of subspaces are subspaces.

19. Split a square matrix into symmetric and skew-symmetric parts.

20. Prove a permutation preserving every vector of total zero in three dimensions must be the identity.

---

Previous: [1.5 Saving elimination in LU](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-5/)

Next: [1.7 Column space and nullspace](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-7/)
