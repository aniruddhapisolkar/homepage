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

---

Previous: [8.4 Electric Fields of Charge Distributions](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-4/)

Next: [8.6 Gauss’s Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-6/)
