---
title: "1.8 Pivot variables and special solutions"
description: "1.8 Pivot variables and special solutions in the MIT 18.06 Linear Algebra guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/unit-1/)

Two people split a bill. One person pays twice as much per ticket as the other. How could you change the ticket counts without changing the total?

If the cheaper tickets cost one dollar and the expensive ones cost two, buying one extra expensive ticket means buying two fewer cheap ones. In symbols, $x+2y=0$, where $x,y$ are changes in counts. You can choose $y$ freely, and then $x=-2y$.

## Give each choice its own direction

Add a third ticket price of three dollars. Now a change that leaves the bill alone must satisfy

$$x+2y+3z=0.$$

There are two decisions you can make yourself. Choose $y$ and $z$. The equation tells you $x=-2y-3z$. We call $y,z$ **free variables**. We call $x$ a **pivot variable** because its column contains the leading entry in this row.

It helps to try one change at a time. Choose $y=1,z=0$. This forces $x=-2$, giving the change $(-2,1,0)$. Next choose $y=0,z=1$. This forces $x=-3$, giving $(-3,0,1)$.

These are **special solutions**. Each switches on just one free variable and sets the other free variables to zero.

## Build every solution

Suppose you want $y=4$ and $z=-1$. Take four copies of the first change and subtract one copy of the second. You get $(-5,4,-1)$. Check the bill. The change is $-5+8-3=0$.

The same recipe works for any two numbers $s,t$.

$$\begin{bmatrix}x\\y\\z\end{bmatrix}=s\begin{bmatrix}-2\\1\\0\end{bmatrix}+t\begin{bmatrix}-3\\0\\1\end{bmatrix}.$$

Look at the last two entries. They're exactly $s$ and $t$. Once those are set, only one first entry works. That's how we know we haven't missed any solutions.

## When there are several rows

Use elimination first. For example, if another row says $y+z=0$, you now have to let $y=-z$. Substituting into the first row gives $x=-z$. Only $z$ is free, so the special solution is $(-1,-1,1)$.

In general, $n$ variables and $r$ pivots leave $n-r$ free choices. That's also the dimension of the nullspace, called its **nullity**. A row of zeros takes away no choices.

## Read the missing columns straight from elimination

Here's the idea behind Strang's **$A=CR$**. If a few columns can build every other column, keep those originals in $C$ and save the instructions for rebuilding the table in $R$.

$$A=\begin{bmatrix}1&2&0&3\\1&2&1&4\\2&4&1&7\end{bmatrix}.$$

Subtract row one from row two. You get $(0,0,1,1)$. Subtract twice row one from row three. You get the same row, so one final subtraction leaves zero. The pivot columns are 1 and 3. Keep them from the original matrix and keep only the nonzero rows of the reduced matrix.

$$C=\begin{bmatrix}1&0\\1&1\\2&1\end{bmatrix},\qquad R=\begin{bmatrix}1&2&0&3\\0&0&1&1\end{bmatrix}.$$

Read column four of $R$. It says to take three copies of the first column of $C$ and one of the second. This gives $(3,4,7)$, exactly column four of $A$. The other three instructions work too.

## Turn those instructions into a nullspace basis

Column two is twice column one. Move everything to one side and the weights are $(-2,1,0,0)$. Column four is three times column one plus column three. Its weights are $(-3,0,-1,1)$. These are precisely the two special solutions. Each free column supplies one relation.

If we temporarily list pivot columns first, the reduced rows look like $[I\ F]$. The identity copies the pivot columns and $F$ gives recipes for the free columns. With free coordinates $t$, the pivot coordinates must be $-Ft$. Stacking $-F$ over an identity gives all the special solutions as columns. Put the variables back in their original order before checking them in $A$.

A useful shortcut follows from counting. A matrix with more columns than rows must have a free variable, since no row supplies two pivots. So its homogeneous system always has a nonzero solution. This argument doesn't require calculating a single pivot.

## Try it yourself

Find a special solution for $x-4y=0$.

**Check your work.** Choose $y=1$. Then $x=4$, so the answer is $(4,1)$. The sign comes from moving $-4y$ to the other side.

## Read and practice

[MIT lesson and recitation](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/solving-ax-0-pivot-variables-special-solutions/) · [Lecture summary](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-7sum/) · [Problems](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-7prob/) · [Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-7sol/)

**MIT’s assigned reading** in Strang’s [fifth edition](https://math.mit.edu/~gs/linearalgebra/ila5/indexila5.html) is §3.2. Printed pages 135–149 correspond to PDF pages 146–160 in the 585-page copy. See the [reading on OCW](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/solving-ax-0-pivot-variables-special-solutions/#suggested-reading).

**Sixth-edition match** from the [book contents](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html) — §3.2 and [§1.4 PDF](https://math.mit.edu/~gs/linearalgebra/ila6/ila6_1_4.pdf).

## Practice questions

*Work through one set at a time. Each set uses the same information for four questions. The last four are challenges.*

### Questions 1–4

$$
A=\begin{bmatrix}1&2&3\\2&4&6\end{bmatrix}
$$

1. Find the pivot and free columns.

2. Construct all standard special solutions.

3. Describe the solutions with final coordinate one.

4. Give a minimal set of new rows making the nullspace zero.

### Questions 5–8

$$
A=\begin{bmatrix}0&1&3&4\\0&2&7&9\end{bmatrix}
$$

5. Find the pivot and free columns.

6. Construct all standard special solutions.

7. Describe the solutions with final coordinate one.

8. Give a minimal set of new rows making the nullspace zero.

### Questions 9–12

$$
A=\begin{bmatrix}1&2&0&1\\2&4&1&0\\3&6&1&1\end{bmatrix}
$$

9. Find the pivot and free columns.

10. Construct all standard special solutions.

11. Describe the solutions with final coordinate one.

12. Give a minimal set of new rows making the nullspace zero.

### Questions 13–16

$$
A=\begin{bmatrix}1&1&1\\1&2&3\\1&3&6\end{bmatrix}
$$

13. Find the pivot and free columns.

14. Construct all standard special solutions.

15. Describe the solutions with final coordinate one.

16. Give a minimal set of new rows making the nullspace zero.

### Challenges

17. Why can no special solution be built from the others?

18. Build a matrix with nullspace spanned by $(1,2,0),(0,1,1)$.

19. Can an invertible column exchange change the nullspace as a set? Illustrate.

20. For $\begin{bmatrix}1&t&2\\2&4&t\end{bmatrix}$ locate every change in nullity.

---

Previous: [1.7 Column space and nullspace](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-7/)

Next: [1.9 All solutions of Ax = b](/homepage/portfolio/winter-break-learning-experiment/mit-18-06/topic-1-9/)
