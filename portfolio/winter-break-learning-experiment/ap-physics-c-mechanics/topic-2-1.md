---
title: "2.1 Systems and Center of Mass"
description: "Systems and Center of Mass in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-2/)

A **system** is any chosen collection of objects. A force on a system member is **internal** if its source is also in the system and **external** if its source is outside. Internal forces cancel in pairs when you sum forces on the whole system. Only external forces can change the overall motion of the system.

The **center of mass** is

$$
\mathbf{r}_{\mathrm{cm}}=\frac{\sum_i m_i\mathbf{r}_i}{\sum_i m_i}=\frac{1}{M}\int\mathbf{r}\,dm.
$$

For a composite body, replace each part by a point mass at its own center of mass; a hole acts as negative mass. A plane, axis, or point of symmetry contains the center of mass if the mass distribution respects it.

Differentiating,

$$
\mathbf{v}_{\mathrm{cm}}=\frac{1}{M}\sum_i m_i\mathbf{v}_i,\qquad \mathbf{a}_{\mathrm{cm}}=\frac{1}{M}\sum_i m_i\mathbf{a}_i,
$$

$$
\mathbf{P}=\sum_i m_i\mathbf{v}_i=M\mathbf{v}_{\mathrm{cm}}.
$$

Summing Newton's second law over the parts cancels internal forces:

$$
\mathbf{F}_{\mathrm{ext,net}}=M\mathbf{a}_{\mathrm{cm}}.
$$

The center of mass moves as a particle of mass $M$ under the net external force, independent of internal structure or relative motion. An exploding shell's fragments keep their center of mass on the original trajectory until an external force acts.

The center of mass need not lie inside the material, as for a ring. It can remain at rest while every part moves, as when equal-momentum skaters push apart.

Including all interacting bodies makes their forces internal and removes them from the center-of-mass equation; excluding some keeps them external and requires them. Both choices must agree. The **center-of-mass frame** moves with the center of mass. It is inertial only when the center of mass has constant velocity. In this frame $\mathbf{v}_{\mathrm{cm}}=0$, where total momentum is zero.

A rod gets denser toward its right end. For $\lambda(x)=dm/dx=cx$ on $0\le x\le L$, each slice weighs in proportion to $x\,dx$. Its mass is $dm=cx\,dx$, so $M=\int_0^L cx\,dx=cL^2/2$ and $x_\mathrm{cm}=\int_0^L cx^2\,dx/M=2L/3$. The extra factor of $x$ weights each slice by location. For sheets and solids use $dm=\sigma\,dA$ and $dm=\rho\,dV$. A point model preserves bulk motion but loses deformation and rotation. If matter crosses the boundary, track the momentum and energy it carries.

---

Previous: [1.5 Motion in Two or Three Dimensions](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-1-5/)

Next: [2.2 Forces and Free-Body Diagrams](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-2/)
