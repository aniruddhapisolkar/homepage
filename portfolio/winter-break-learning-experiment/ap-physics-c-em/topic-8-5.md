---
title: "8.5 Electric Flux"
description: "Electric Flux in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 8](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-8/)

Put a charge at the center of a cube. Symmetry gives each face one sixth of the total flux, $q/(6\varepsilon_0)$. Move the charge toward a corner without crossing the surface. The total stays fixed while the six shares change.

**Electric flux** adds up the electric field component perpendicular to a surface over its area. Its unit is $\mathrm{N\cdot m^2/C}$:

$$
\Phi_E=\mathbf{E}\cdot\mathbf{A}=EA\cos\theta,
$$

with $\mathbf{A}=A\hat n$ and $\theta$ between $\mathbf{E}$ and $\hat n$.

The **area vector** is perpendicular to the surface, outward for a closed surface; for an open surface either direction may be chosen, and reversing $\hat n$ reverses the sign.

Flux is positive along $\hat n$, negative opposite it, zero when $\mathbf{E}$ lies in the surface. Flux is additive over separate surfaces.

For a nonuniform field or curved surface,

$$
\Phi_E=\int_S \mathbf{E}\cdot d\mathbf{A},
$$

each element contributing $E\,dA\cos\theta$.

Through a closed surface, entering lines give negative flux and leaving lines positive. Net flux depends only on enclosed charge, not on surface shape or size. A uniform field through a closed surface gives zero net flux. Rotating a loop in a steady field changes $\theta$ and therefore the flux.

For a point charge $q$ at the center of a sphere of radius $r$,

$$
\Phi_E=EA=\frac{kq}{r^2}\,4\pi r^2=\frac{q}{\varepsilon_0},
$$

independent of $r$: the inverse-square field decrease cancels the area increase.

![A tilted flat surface in a uniform field, with the area vector and the angle between field and normal](/homepage/static/images/physics-c/electromagnetism/8.5-flux-tilted-surface.svg)

Only the field component perpendicular to the surface contributes; tilting the normal perpendicular to the field gives zero flux.

## Practice questions

1. Discuss how would orient a planar surface of area A in a uniform electric field of magnitude $E_0$ to obtain (a) the maximum flux and (b) the minimum flux through the area.

2. The net electric flux crossing a closed surface is always zero. True or false?

3. The net electric flux crossing an open surface is never zero. True or false?

4. A uniform electric field of magnitude $1.1×10^4N/C$ is perpendicular to a square sheet with sides 2.0 m long. What is the electric flux through the sheet?

5. Find the electric flux through a rectangular area 3cm×2cm between two parallel plates where there is a constant electric field of 30 N/C for the following orientations of the area: (a) parallel to the plates, (b) perpendicular to the plates, and (c) the normal to the area making a 30° angle with the direction of the electric field. Note that this angle can also be given as 180°+30°.

6. The electric flux through a square-shaped area of side 5 cm near a large charged sheet is found to be $3×10^{-5}N⋅m^2/C$. when the area is parallel to the plate. Find the charge density on the sheet.

7. Two large rectangular aluminum plates of area $150cm^2$ face each other with a separation of 3 mm between them. The plates are charged with equal amount of opposite charges, ±20μC. The charges on the plates face each other. Find the flux through a circle of radius 3 cm between the plates when the normal to the circle makes an angle of 5° with a line perpendicular to the plates. Note that this angle can also be given as 180°+5°.

8. A square surface of area $2cm^2$ is in a space of uniform electric field of magnitude $10^3N/C$. The amount of flux through it depends on how the square is oriented relative to the direction of the electric field. Find the electric flux through the square, when the normal to it makes the following angles with electric field: (a) 30°, (b) 90°, and (c) 0°. Note that these angles can also be given as 180°+θ.

9. A vector field is pointed along the z-axis, $\vec{v} =\frac{α}{x^2+y^2}\hat{z}$. (a) Find the flux of the vector field through a rectangle in the xy-plane between a<x<ba<x<b and c<y<dc<y<d. (b) Do the same through a rectangle in the yz-plane between a<z<ba<z<b and c<y<dc<y<d. (Leave your answer as an integral.)

10. Consider the uniform electric field $\vec{E} =(4.0\hat{j}+3.0\hat{k})×10^3N/C$. What is its electric flux through a circular area of radius 2.0 m that lies in the xy-plane?

11. An infinite charged wire with charge per unit length $λ$ lies along the central axis of a cylindrical surface of radius r and length l. What is the flux through the surface due to the electric field of the charged wire?

**Questions 12–20**  
A rectangular sheet spans $0\le x\le a$ and $0\le y\le b$ at $z=0$ with upward normal. The field is $\vec E=cx^2\hat z+E_0\hat x$.

12. Calculate electric flux.

13. Why does the horizontal component drop out?

14. Find the flux after shifting the sheet by $a$ along positive $x$.

15. How does reversing the normal affect the result?

16. Compare the fluxes through the left and right halves.

17. At what $x$ does the local normal field equal its area average?

18. Sketch flux versus $a$ at fixed $b$.

19. What is the net flux through a box made by extending the sheet vertically?

20. How would adding a term $kz\hat z$ change that box flux for height $h$?

*Questions 1–11 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 6](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/06%3A_Gauss%27s_Law/6.07%3A_Gauss%27s_Law_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [8.4 Electric Fields of Charge Distributions](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-4/)

Next: [8.6 Gauss’s Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-6/)
