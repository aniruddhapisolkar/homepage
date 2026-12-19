---
title: "1.1 The geometry of linear equations"
description: "1.1 The geometry of linear equations in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

A shop sells fruit in two kinds of bags. Bag A contains two apples and one pear. Bag B contains one apple and two pears. You want seven apples and five pears. How many bags of each kind should you buy?

Try three bags of A. You now have six apples and three pears. You still need one apple and two pears. That's exactly one bag of B.

You just solved a system of linear equations. Let's see what the symbols say about the shopping you did.

## Count one fruit at a time

Call the number of A bags $x$ and the number of B bags $y$. Each A contributes two apples, so $x$ of them contribute $2x$ apples. Each B contributes one more. That gives the first line below. Count pears the same way to get the second.

$$2x+y=7 \qquad x+2y=5.$$

If you draw the first equation on a graph with bags A and B on the axes, every point on its line gives seven apples. Some of those orders have the wrong number of pears. The second line tells us which orders give five pears. We need the point on both lines.

How could we find it without guessing? Double the apple equation to get $4x+2y=14$. Subtract the pear equation. The $2y$ terms cancel, leaving $3x=9$. So $x=3$. Go back to $2x+y=7$ and you get $6+y=7$, or $y=1$.

## Now count one bag at a time

A **vector** here is simply an ordered list of two numbers. Agree to put apples first. Bag A is $(2,1)$ and bag B is $(1,2)$. Adding these lists means adding apples to apples and pears to pears.

![Each blue step adds two apples and one pear. The last step adds one apple and two pears.](/homepage/static/images/linear-algebra/1.1.svg)

The axes have changed. Here a point tells you how much fruit you have. Each step adds a bag. Follow the first two blue steps to $(4,2)$, then the third to $(6,3)$. The orange step finishes the order.

$$3\begin{bmatrix}2\\1\end{bmatrix}+1\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}7\\5\end{bmatrix}.$$

Multiplying vectors by numbers and adding the results is called a **linear combination**. A **matrix** puts the available vectors side by side. The same order can now be written

$$\underbrace{\begin{bmatrix}2&1\\1&2\end{bmatrix}}_{A}\underbrace{\begin{bmatrix}3\\1\end{bmatrix}}_{z}=\underbrace{\begin{bmatrix}7\\5\end{bmatrix}}_{b}.$$

Read $Az=b$ as “use the amounts in $z$ to combine the columns of $A$ and reach $b$.” In this equation $A$ names the whole table. The first column describes the first bag.

## What could go wrong?

Suppose bag B instead held twice as much of everything as bag A. Every order would have twice as many apples as pears. No order could give seven apples and five pears. Drawing the steps explains why. Both steps now follow the same line.

In the exercises, allow negative and fractional amounts unless a question restricts them. A negative amount means walking backward.

## What changes when we have three unknowns?

Try $x+y=3$, $y+z=5$ and $x+z=4$. Each equation describes a plane. For instance, the first allows $(1,2,z)$ for every height $z$. Two planes can meet along an entire line. The third can pick out one point.

Add the first and third equations and subtract the second. All the $y$ and $z$ terms disappear, leaving $2x=2$. Now $x=1$, $y=2$ and $z=3$. Read the same answer by columns.

$$1\begin{bmatrix}1\\0\\1\end{bmatrix}+2\begin{bmatrix}1\\1\\0\end{bmatrix}+3\begin{bmatrix}0\\1\\1\end{bmatrix}=\begin{bmatrix}3\\5\\4\end{bmatrix}.$$

Replace the last equation by $x+2y+z=8$. It's just the sum of the first two. You can now pick $y$ freely and use $x=3-y$, $z=5-y$. Change the 8 to 9 and no point works. The same two planes gave us a point, a line or no intersection depending on the third.

## How long is a step?

A step $(3,4)$ has length $\sqrt{3^2+4^2}=5$. Divide by five to keep the direction and get length one. For two nonzero steps $u,v$, multiply matching coordinates and add to get their dot product. Dividing by both lengths gives the cosine of the angle between them.

$$\cos\theta=\frac{u^Tv}{\|u\|\|v\|}.$$

For $(3,4)$ and $(1,0)$ this gives $3/5$. That's the horizontal distance divided by the whole distance. The cosine can never exceed one in magnitude, so $|u^Tv|\leq\|u\|\|v\|$. This is the Cauchy–Schwarz inequality. Equality means the nonzero arrows lie along one line, possibly facing opposite ways.

## Change the weights and watch the possible answers change

For two points $u,v$, a combination $(1-t)u+tv$ starts at $u$ when $t=0$ and reaches $v$ when $t=1$. Halfway gives their midpoint. Restrict $t$ to the interval from zero to one and you trace the segment. Allow every real $t$ and you trace the full line when the points differ. Allow the two weights to vary independently and two nonparallel vectors in a plane can reach the whole plane.

The triangle inequality $\|u+v\|\leq\|u\|+\|v\|$ says the straight trip is no longer than the two separate walks. Square both sides and cancel the two squared lengths. What remains is exactly the dot product bound above.

## Try it yourself

Could you reach $(5,4)$ with the original bags?

**Check your work.** Two A bags give $(4,2)$. One B adds $(1,2)$, so the answer is yes. The order is $(2,1)$ and the fruit total is $(5,4)$.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-geometry-of-linear-equations/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-1sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-1prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-1sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §§1.1, 1.2 and 2.1. Printed pages 2–21, 31–45 correspond to PDF pages 13–32, 42–56 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-geometry-of-linear-equations/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §§1.1–1.3 and 2.1.

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
u=(1,2),v=(2,1),b=(4,5)
$$

1. Write the row equations for $xu+yv=b$.

2. Find every real solution or prove impossibility.

3. Describe all reachable targets by equations.

4. Which solutions survive if both weights must be nonnegative integers?

### Questions 5–8

$$
u=(1,3),v=(-2,-6),b=(2,6)
$$

5. Write the row equations for $xu+yv=b$.

6. Find every real solution or prove impossibility.

7. Describe all reachable targets by equations.

8. Which solutions survive if both weights must be nonnegative integers?

### Questions 9–12

$$
u=(2,4),v=(1,2),b=(3,5)
$$

9. Write the row equations for $xu+yv=b$.

10. Find every real solution or prove impossibility.

11. Describe all reachable targets by equations.

12. Which solutions survive if both weights must be nonnegative integers?

### Questions 13–16

$$
u=(1,1,0),v=(0,1,1),b=(2,5,3)
$$

13. Write the row equations for $xu+yv=b$.

14. Find every real solution or prove impossibility.

15. Describe all reachable targets by equations.

16. Which solutions survive if both weights must be nonnegative integers?

### Challenges

17. Prove that two different orders for one target give a nonzero order for zero.

18. Construct three nonparallel directions in space that miss a target.

19. When do $(1,t),(t,1)$ reach every pair?

20. Describe the targets when $x+y=1$ for the bag example.

---

Previous: [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Next: [1.2 What a matrix does](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-2/)
