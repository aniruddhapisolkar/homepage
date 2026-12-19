---
title: "2.3 Least squares and projection matrices"
description: "2.3 Least squares and projection matrices in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-2/)

At times 0, 1 and 2, a sensor reads 1, 2 and 5. You'd like a simple rule for predicting the reading. Could a straight line hit all three?

From the first reading to the second we go up one. From the second to the third we go up three. A straight line has the same rise in both intervals. Whatever line we choose, we'll miss at least one point.

## Decide what a good fit means

Try the line through the first and last points. It predicts 1, 3 and 5. Subtract predictions from readings. The errors are $0,-1,0$. Squaring and adding gives a score of 1.

We square so positive and negative errors can't cancel, and so a large miss costs more than a small one. **Least squares** means choosing the line with the smallest such score.

![The readings are 1, 2 and 5. At the middle time the fit is two thirds too high.](/homepage/static/images/linear-algebra/2.3.svg)

The blue line misses all three readings, yet it scores better. Here's how we find it.

## Turn the line into two adjustable numbers

Write the prediction as $C+Dt$. The starting height $C$ affects every reading equally. The slope $D$ affects a reading in proportion to its time. At our three times, the predictions form this vector.

$$\begin{bmatrix}C\\C+D\\C+2D\end{bmatrix}=C\begin{bmatrix}1\\1\\1\end{bmatrix}+D\begin{bmatrix}0\\1\\2\end{bmatrix}.$$

These two columns describe every adjustment we can make. Imagine the actual readings as one point $(1,2,5)$ in three dimensions. All prediction vectors lie in the plane spanned by the columns. The closest one is the projection onto that plane.

## Make the error perpendicular to both adjustments

Our three errors are $1-C$, $2-C-D$ and $5-C-2D$. Take their dot product with the first column. Setting it to zero just says the errors add to zero.

$$(1-C)+(2-C-D)+(5-C-2D)=0.$$

Collect terms to get $3C+3D=8$. The other column weights the errors by 0, 1 and 2. We get $(2-C-D)+2(5-C-2D)=0$, or $3C+5D=12$.

Subtract the first equation from the second. Now $2D=4$, so $D=2$ and $C=2/3$.

## Check the score

The errors are $1/3,-2/3,1/3$. Their squared sum is $6/9=2/3$. That beats our first score of 1.

In general, put the adjustment columns in $A$ and the unknown coefficients in $x$. The two dot product tests together say $A^T(b-Ax)=0$. Rearranging gives the **normal equations** $A^TAx=A^Tb$. If the columns are independent, the solution is unique.

## Why the normal equations really minimize error

Let $p=A\hat x$ be the prediction we found and $e=b-p$. Another choice of coefficients changes the prediction by some vector $Ah$. The old error is perpendicular to every such change. The Pythagorean theorem gives

$$\|b-A(\hat x+h)\|^2=\|e\|^2+\|Ah\|^2.$$

The extra term can't be negative. This proves the fitted prediction is best. If $Ah=0$ for a nonzero change, several coefficient lists give that same prediction. For example, when every measurement is at time 2, we learn only $C+2D$. A slope and intercept can't be separated from those data.

## Make a line fit easier by moving time zero

For the readings $1,2,5$, subtract the mean time 1 from every time. The new time column is $(-1,0,1)$. It is perpendicular to $(1,1,1)$ because its entries sum to zero.

Now use two ordinary line projections. The constant coefficient is the mean reading $8/3$. The slope is $(-1+5)/(1+1)=2$. The result $8/3+2(t-1)$ simplifies to the line we found above. In general a least squares line with an intercept passes through the mean time and mean reading.

To fit a parabola, add a column of squared times. To give the last error twice the weight, multiply the last row of both $A$ and $b$ by $\sqrt2$ before fitting. Squaring that error supplies the factor of two.

## Get the same answer using calculus

For data $(t_i,b_i)$ let $e_i=b_i-C-Dt_i$. The score is $E=\sum_i e_i^2$. Increasing $C$ changes each error at rate $-1$. Increasing $D$ changes error $i$ at rate $-t_i$. The chain rule gives

$$\frac{\partial E}{\partial C}=-2\sum_i e_i,\qquad \frac{\partial E}{\partial D}=-2\sum_i t_i e_i.$$

Set both derivatives to zero. Those sums are exactly the two perpendicularity tests. For $m$ observations, expanding them gives $mC+D\sum t_i=\sum b_i$ and $C\sum t_i+D\sum t_i^2=\sum t_i b_i$. The earlier right-triangle argument proves the stationary point is a minimum.

## Try it yourself

If the prediction has to be constant, what value works best?

**Check your work.** Only the column of ones remains. The errors must sum to zero, so $8-3C=0$. The best constant is the mean, $8/3$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projection-matrices-and-least-squares/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-3sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-3prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses2-3sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §4.3. Printed pages 219–232 correspond to PDF pages 230–243 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projection-matrices-and-least-squares/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §4.3.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
(t,b)=((0,1,3),(2,1,6))
$$

1. Set up the normal equations for a line with intercept.

2. Find all best coefficients and the squared error.

3. Verify the residual tests and predict at time three if determined.

4. Refit through the origin and quantify the cost.

### Questions 5–8

$$
(t,b)=((-2,-1,1,2),(4,1,1,4))
$$

5. Set up the normal equations for a line with intercept.

6. Find all best coefficients and the squared error.

7. Verify the residual tests and predict at time three if determined.

8. Refit through the origin and quantify the cost.

### Questions 9–12

$$
(t,b)=((1,1,2,2),(3,5,6,9))
$$

9. Set up the normal equations for a line with intercept.

10. Find all best coefficients and the squared error.

11. Verify the residual tests and predict at time three if determined.

12. Refit through the origin and quantify the cost.

### Questions 13–16

$$
(t,b)=((2,2,2),(1,4,7))
$$

13. Set up the normal equations for a line with intercept.

14. Find all best coefficients and the squared error.

15. Verify the residual tests and predict at time three if determined.

16. Refit through the origin and quantify the cost.

### Challenges

17. Prove the fitted line passes through the mean point.

18. Show that centering times makes the two columns orthogonal.

19. Fit a quadratic at times $-1,0,1,2$ to $1,0,2,3$.

20. Derive the normal equations when the last squared error counts twice.

---

Previous: [2.2 Projections onto subspaces](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-2/)

Next: [2.4 Orthogonal matrices and Gram–Schmidt](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-2-4/)
