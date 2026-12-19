---
title: "9.2 Electric Potential"
description: "Electric Potential in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 9](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-9/)

**Electric potential** is potential energy per unit charge:

$$
V=\frac{U_E}{q}.
$$

Potential is a signed scalar: it has no spatial direction. Its unit is the volt, $1\ \mathrm{V}=1\ \mathrm{J/C}$.

For a point charge, with $V=0$ at infinity,

$$
V=k\frac{Q}{r},
$$

positive near $Q\gt 0$, negative near $Q\lt 0$.

Potentials superpose as scalars:

$$
V_{\text{net}}=\sum_i k\frac{Q_i}{r_i},
$$

so no components are needed. $V=0$ does not imply $E=0$.

The **potential difference** is

$$
\Delta V=V_f-V_i=\frac{\Delta U_E}{q}.
$$

Only differences are measurable; the zero point is a choice—infinity for localized distributions, ground in circuits.

Inside a thin shell of radius $R$,

$$
V=\frac{kQ}{R}\qquad(r\lt R),
$$

because $E=0$ inside; $V$ is continuous at the surface.

For a continuous distribution,

$$
V=\int k\frac{dq}{r},
$$

a scalar integral.

On the axis of a ring of radius $R$,

$$
V(x)=\frac{kQ}{\sqrt{x^2+R^2}},
$$

for positive charge, maximum at the center, where $E=-dV/dx=0$.

At the center of an arc of radius $R$ and angular extent $\theta_0$,

$$
V=\frac{kQ}{R}=k\lambda\theta_0,
$$

since all charge is at distance $R$.

An infinite line cannot use infinity as reference. Referenced to $r_0$,

$$
V(r)-V(r_0)=-2k\lambda\ln\frac{r}{r_0}.
$$

**Field and potential** are related by

$$
E_x=-\frac{dV}{dx},\qquad \Delta V=-\int_i^f \mathbf{E}\cdot d\mathbf{s}.
$$

The field points toward decreasing potential. For a uniform field, $\Delta V=-E\Delta x$: moving distance $d$ along $\mathbf{E}$ lowers $V$ by $Ed$.

An **equipotential** has constant $V$ and is perpendicular to $\mathbf{E}$; otherwise motion along it would change $V$. No work is done along an equipotential, so it is also a surface of constant $U_E$ for a given charge.

Equipotentials can be drawn perpendicular to field lines, and field lines perpendicular to equipotentials from high to low $V$. For equal voltage intervals, closely spaced equipotentials mean a strong field.

A conductor in equilibrium is an equipotential volume with $\mathbf{E}=0$ inside.

A battery maintains a terminal potential difference by chemical charge separation; this difference drives current.

![Equipotential curves around a dipole, perpendicular to the electric field lines](/homepage/static/images/physics-c/electromagnetism/9.2-equipotentials-dipole.svg)

Equipotentials never cross and never terminate on charge; they close or extend to infinity.

For a uniform wire from $0$ to $L$, a point on its extension at $x>L$ has $V=k\lambda\int_0^L du/(x-u)=k\lambda\ln[x/(x-L)]$. On the perpendicular bisector at distance $a$, pair equal halves to get $V=2k\lambda\int_0^{L/2}du/\sqrt{a^2+u^2}=2k\lambda\ln[(L/2+\sqrt{a^2+L^2/4})/a]$. Both reduce to $kQ/r$ far away. For an infinite solid cylinder of uniform charge density $\rho$ and radius $R$, choose $V(R)=0$. Inside, integrate $E_r=\rho r/(2\varepsilon_0)$ from the surface inward. Outside, integrate $E_r=\rho R^2/(2\varepsilon_0r)$ outward. Using $V(r)=-\int_R^r E_s\,ds$ gives

$$
V(r)=\frac{\rho}{4\varepsilon_0}\begin{cases}R^2-r^2 & r\le R,\\ -2R^2\ln(r/R) & r>R.\end{cases}
$$

Both branches agree at the surface. For positive charge, potential decreases outward even where its chosen value becomes negative.

---

Previous: [9.1 Electric Potential Energy](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-9-1/)

Next: [9.3 Conservation of Electric Energy](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-9-3/)
