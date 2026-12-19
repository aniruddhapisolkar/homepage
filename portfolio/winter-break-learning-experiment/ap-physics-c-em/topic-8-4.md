---
title: "8.4 Electric Fields of Charge Distributions"
description: "Electric Fields of Charge Distributions in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 8](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-8/)

For a continuous charge distribution, sum the field contributions of infinitesimal charge elements:

$$
d\mathbf{E}=k\frac{dq}{r^2}\,\hat r,\qquad \mathbf{E}=\int k\frac{dq}{r^2}\,\hat r,
$$

with $\mathbf r$ from $dq$ to the field point.

$$
dq=\lambda\,ds,\qquad dq=\sigma\,dA,\qquad dq=\rho\,dV,
$$

with $\lambda$ in C/m, $\sigma$ in C/m², $\rho$ in C/m³; for uniform distributions $Q=\lambda L=\sigma A=\rho V$.

**Symmetry** removes components: a reflection or rotation that reverses a component of $d\mathbf{E}$ makes that component integrate to zero. Choose coordinates for the surviving component.

For a **thin ring** of radius $R$, charge $Q$, on its axis,

$$
E_x=\frac{kQx}{(x^2+R^2)^{3/2}},
$$

zero at the center, maximum at $x=R/\sqrt2$, and $kQ/x^2$ far away.

**Project before integrating.** Center a uniform wire on the $x$-axis from $-a$ to $a$ and observe it at $(0,y)$ with $y>0$. Opposite elements cancel horizontally. Multiply each field by $y/\sqrt{x^2+y^2}$ to retain its vertical component.

$$
E_y=k\lambda\int_{-a}^a\frac{y\,dx}{(x^2+y^2)^{3/2}}=\frac{k\lambda}{y}\left[\frac{x}{\sqrt{x^2+y^2}}\right]_{-a}^a=\frac{2k\lambda a}{y\sqrt{a^2+y^2}}.
$$

For a circular **arc** of radius $R$, linear density $\lambda$, at its center,

$$
E=\frac{2k\lambda}{R}\sin\frac{\theta_0}{2},
$$

along the bisector, away from a positive arc. Measure $\phi$ from the midpoint radius. Since $dq=\lambda R\,d\phi$, the surviving component along the direction away from the midpoint is $(k\lambda/R)\int_{-\theta_0/2}^{\theta_0/2}\cos\phi\,d\phi$. A semicircle gives $2k\lambda/R$ and a full circle gives zero.

For an **infinite wire**,

$$
E=\frac{2k\lambda}{r}=\frac{\lambda}{2\pi\varepsilon_0 r},
$$

radially outward for $\lambda\gt 0$.

For a **finite wire** at distance $r$ on its perpendicular bisector,

$$
E_\perp=\frac{k\lambda}{r}\left(\sin\theta_1+\sin\theta_2\right),
$$

with $\theta_1,\theta_2$ measured from the perpendicular; the parallel component vanishes, and $\theta_1=\theta_2$ on the bisector. As $L\to\infty$, the result becomes the infinite-wire field.

For a point collinear with a uniform wire from $x=0$ to $x=L$, at $x\gt L$,

$$
E=k\lambda\left(\frac{1}{x-L}-\frac{1}{x}\right).
$$

Treat each infinitesimal charge element as a point source; an extended distribution requires the integral. Replacing it by its total charge is a far-field approximation in general and exact outside a spherically symmetric distribution.

![Geometry for the field of a charged ring on its axis, showing a charge element and its field components](/homepage/static/images/physics-c/electromagnetism/8.4-ring-axis.svg)

Pair opposite elements of a uniformly charged ring. Their sideways fields cancel and their axial components add. Each element lies at distance $s=\sqrt{x^2+R^2}$ and contributes $dE_x=(k\,dq/s^2)(x/s)$. Since $s$ is constant around the ring, integrating leaves $kxQ/s^3$. For a wire along $0\le u\le L$ observed at $x>L$, distance varies instead. Integrate $k\lambda\int_0^L (x-u)^{-2}du$ before substituting the endpoints.

---

Previous: [8.3 Electric Fields](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-3/)

Next: [8.5 Electric Flux](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-5/)
