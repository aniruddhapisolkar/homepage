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

## Practice questions

1. Suppose a fireworks shell explodes, breaking into three large pieces for which air resistance is negligible. How does the explosion affect the motion of the center of mass? How would it be affected if the pieces experienced significantly more air resistance than the intact shell?

2. Two particles of masses m$_{1}$ and m$_{2}$ separated by a horizontal distance D are released from the same height h at the same time. Find the vertical position of the center of mass of these two particles at a time before the two particles strike the ground. Assume no air resistance.

3. Two particles of masses m$_{1}$ and m$_{2}$ separated by a horizontal distance D are let go from the same height h at different times. Particle 1 starts at t = 0 , and particle 2 is let go at t = T. Find the vertical position of the center of mass at a time before the first particle strikes the ground. Assume no air resistance.

4. Two particles of masses m$_{1}$ and m$_{2}$ move uniformly in different circles of radii R$_{1}$ and R$_{2}$ about origin in the x,y-plane. The x- and y-coordinates of the center of mass and that of particle 1 are given as follows (where length is in meters and t in seconds): x$_{1}$(t) = 4cos(2t), y$_{1}$(t) = 4sin(2t) and: x$_{CM}$(t) = 3cos(2t), y$_{CM}$(t) = 3sin(2t). (a) Find the radius of the circle in which particle 1 moves. (b) Find the x- and y-coordinates of particle 2 and the radius of the circle this particle moves.

5. Two particles of masses m$_{1}$ and m$_{2}$ move uniformly in different circles of radii R$_{1}$ and R$_{2}$ about the origin in the x, y-plane. The coordinates of the two particles in meters are given as follows (z = 0 for both). Here t is in seconds: x$_{1}$(t) = 4cos(2t), y$_{1}$(t) = 4sin(2t), x$_{2}$(t) = 2cos$\left(3t - \frac{\pi}{2}\right)$, y$_{2}$(t) = 2sin$\left(3t - \frac{\pi}{2}\right)$ (a) Find the radii of the circles of motion of both particles. (b) Find the x- and y-coordinates of the center of mass. (c) Decide if the center of mass moves in a circle by plotting its trajectory.

6. Find the center of mass of a one-meter long rod, made of 50 cm of iron (density 8 g/cm$^{3}$) and 50 cm of aluminum (density 2.7 g/cm$^{3}$).

7. Find the center of mass of a rod of length L whose mass density changes from one end to the other quadratically. That is, if the rod is laid out along the x-axis with one end at the origin and the other end at x = L, the density is given by $\rho$(x) = $\rho_{0}$ + ($\rho_{1}$ − $\rho_{0}$) $\left(\dfrac{x}{L}\right)^{2}$, where $\rho_{0}$ and $\rho_{1}$ are constant values.

8. Find the center of mass of a rectangular block of length a and width b that has a nonuniform density such that when the rectangle is placed in the x,y-plane with one corner at the origin and the block placed in the first quadrant with the two edges along the x- and y-axes, the density is given by $\rho$(x, y) = $\rho_{0}$x, where $\rho_{0}$ is a constant.

9. Find the center of mass of a rectangular material of length a and width b made up of a material of nonuniform density. The density is such that when the rectangle is placed in the xy-plane, the density is given by $\rho$(x, y) = $\rho_{0}$xy.

10. Find the center of mass of cone of uniform density that has a radius R at the base, height h, and mass M. Let the origin be at the center of the base of the cone and have +z going through the cone vertex.

11. Find the center of mass of a thin wire of mass m and length L bent in a semicircular shape. Let the origin be at the center of the semicircle and have the wire arc from the +x axis, cross the +y axis, and terminate at the −x axis.

12. Find the center of mass of a uniform thin semicircular plate of radius R. Let the origin be at the center of the semicircle, the plate arc from the +x axis to the −x axis, and the z axis be perpendicular to the plate.

**Questions 13–16**  
A uniform rod of mass $M$ and length $L$ carries a point mass $2M$ at its right end.

13. Locate the balance point.

14. Where should a mass $M$ be attached to balance the system at the midpoint, allowing a massless extension?

15. Derive the center of mass after replacing the rod with one of density $2Mx/L^2$ measured from the left.

16. How does doubling every mass affect the balance point?

**Questions 17–20**  
Two skaters of masses 40 and 60 kg start at rest 10 m apart on frictionless ice and pull on a light rope.

17. Where do they meet?

18. Compare their accelerations while the rope is taut.

19. Plot center-of-mass velocity against time.

20. How would a steady 20 N eastward wind force on one skater affect that plot?

*Questions 1–12 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 9](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/09%3A_Linear_Momentum_and_Collisions/9.E%3A_Linear_Momentum_and_Collisions_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [1.5 Motion in Two or Three Dimensions](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-1-5/)

Next: [2.2 Forces and Free-Body Diagrams](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-2/)
