---
title: "2.6 Gravitational Force"
description: "Gravitational Force in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-2/)

A satellite moves from the surface radius $R$ to altitude $R$. Its distance from the planet’s center doubles, so the gravitational field falls to one quarter. On a graph of $g$ against $1/r^2$, the slope outside a spherical planet is $GM$.

Every pair of masses attracts with

$$
F=G\frac{m_1m_2}{r^2},\qquad G=6.67\times10^{-11}\ \mathrm{N\cdot m^2/kg^2}.
$$

The force on $m_2$ from $m_1$ is

$$
\mathbf{F}_{1\to2}=-G\frac{m_1m_2}{r^2}\hat{r}_{12},
$$

where $\hat{r}_{12}$ points from $m_1$ to $m_2$; the minus sign makes the force attractive along the joining line.

For several masses, forces superpose:

$$
\mathbf{F}_1=\sum_{j\ne1}\mathbf{F}_{j\to1}.
$$

The **gravitational field** is force per unit mass,

$$
\mathbf{g}=\frac{\mathbf{F}_g}{m},\qquad g=\frac{GM}{r^2},
$$

directed toward the source. At a planet's surface, $g=GM/R^2$; Earth's mass and radius give $9.8\ \mathrm{m/s^2}$.

**Weight** is $\mathbf{F}_g=m\mathbf{g}$, depending on the local field; mass is intrinsic. The same mass weighs less where $g$ is smaller.

A uniform spherical shell has zero field inside and point-mass field outside. Inside a uniform sphere of radius $R$, every shell outside radius $r$ contributes zero net field. The enclosed mass is $M_r=4\pi\rho r^3/3=M(r/R)^3$. Thus $g(r)=GM_r/r^2=GMr/R^3$ inward. The field grows from zero to $GM/R^2$ at the surface, then falls as $1/r^2$. This justifies treating spherically symmetric bodies as point masses externally.

At height $h$,

$$
g(h)=\frac{GM}{(R+h)^2}\approx g_0\left(1-\frac{2h}{R}\right)
$$

for $h\ll R$; small $h$ gives the constant-gravity free-fall model.

Gravity still acts in orbit; it provides the centripetal acceleration. An object inside a freely falling satellite feels weightless because it and the satellite fall with the same acceleration. No normal force is needed to support it.

Gravitational mass equals inertial mass experimentally, which is the equivalence principle. The inverse-square law is exact for point masses and spherical bodies, but fails for nonspherical distributions and in strong fields or at high speeds.

---

Previous: [2.5 Newton’s Second Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-5/)

Next: [2.7 Kinetic and Static Friction](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-7/)
