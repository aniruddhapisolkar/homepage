---
title: "10.3 Capacitors"
description: "Capacitors in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 10](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-10/)

A **capacitor** stores equal and opposite charge $Q$ on two conductors; its **capacitance** is

$$
C=\frac{Q}{\Delta V}.
$$

The unit is the farad, $1\ \mathrm{F}=1\ \mathrm{C/V}$; $C$ depends only on the geometry and the intervening material, not on how much charge is stored.

For a **parallel-plate capacitor** of area $A$ and separation $d$ much smaller than the plate size, the field is uniform except at the edges:

$$
E=\frac{\sigma}{\varepsilon_0}=\frac{Q}{\varepsilon_0 A},\qquad V=Ed,
$$

so

$$
C=\frac{\varepsilon_0 A}{d}.
$$

$C$ grows with area and shrinks with separation; edge fringing is neglected.

A charge between oppositely charged plates has constant $q\mathbf{E}$ and constant acceleration—projectile motion with the electric force replacing gravity.

Stored energy equals the work to assemble the charge:

$$
U_C=\frac12 Q\Delta V=\frac{Q^2}{2C}=\frac12 C(\Delta V)^2.
$$

The $\frac12$ comes from the average potential, which rises from zero to its final value.

The field energy density in vacuum is

$$
u_E=\frac12\varepsilon_0 E^2;
$$

multiplying by $Ad$ recovers $\frac12 CV^2$.

For concentric spheres $a\lt b$,

$$
C=\frac{4\pi\varepsilon_0 ab}{b-a},
$$

which becomes $4\pi\varepsilon_0 a$ as $b\to\infty$.

For coaxial cylinders of radii $a\lt b$ and length $L\gg b$, give the inner cylinder charge $+Q$ and the outer one $-Q$. Neglect end effects. Between them Gauss’s law gives $E(2\pi rL)=Q/\varepsilon_0$. Thus $V_a-V_b=\int_a^b E\,dr=Q\ln(b/a)/(2\pi\varepsilon_0 L)$. Dividing $Q$ by this difference gives

$$
C=\frac{2\pi\varepsilon_0 L}{\ln(b/a)}.
$$

For fixed geometry, $Q\propto E\propto\Delta V$ at constant $C$.

![A parallel-plate capacitor showing opposite surface charges, uniform field lines, plate separation, and plate area](/homepage/static/images/physics-c/electromagnetism/10.3-parallel-plate.svg)

A battery fixes $\Delta V$; an isolated capacitor fixes $Q$. Geometry or dielectric changes therefore produce different responses.

To find capacitance from geometry, assign charges $\pm Q$, find the field, then integrate for the voltage magnitude. Between concentric spherical conductors, $\Delta V=\int_a^b kQ\,dr/r^2=kQ(1/a-1/b)$. Dividing $Q$ by this voltage cancels the arbitrary test charge.

---

Previous: [10.2 Redistribution of Charge between Conductors](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-10-2/)

Next: [10.4 Dielectrics](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-10-4/)
