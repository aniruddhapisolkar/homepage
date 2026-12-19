---
title: "8.6 Gauss’s Law"
description: "Gauss’s Law in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 8](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-8/)

Before choosing a surface, ask which motions leave the source unchanged. Rotating a spherical distribution about its center changes nothing, so the field must be radial and equally strong at equal radii. A cube around that source encloses the same charge as a suitable sphere, but the normal component varies across each face.

**Gauss's law** relates outward electric flux through a closed surface to the net charge it encloses:

$$
\oint_S \mathbf{E}\cdot d\mathbf{A}=\frac{Q_{\text{enc}}}{\varepsilon_0}.
$$

$S$ is a **Gaussian surface**, an imaginary closed surface. Outside charge contributes zero net flux but can contribute to the field at individual points.

$$
Q_{\text{enc}}=\int_V \rho\,dV,
$$

or over a line or area for lower-dimensional distributions.

Gauss's law determines $\mathbf E$ when symmetry makes it constant and parallel or perpendicular to each surface part; the integral then reduces to $E$ times an area.

For **spherical symmetry**, a concentric sphere gives

$$
E(4\pi r^2)=\frac{Q_{\text{enc}}}{\varepsilon_0}.
$$

Outside any spherically symmetric total charge $Q$, $E=kQ/r^2$, as for a point charge at the center. Inside a thin shell, $Q_{\text{enc}}=0$, so $E=0$.

Inside a uniform solid sphere of radius $R$,

$$
Q_{\text{enc}}=Q\frac{r^3}{R^3},\qquad E(r)=k\frac{Qr}{R^3}\qquad(r\lt R),
$$

rising linearly from the center and joining $kQ/r^2$ at $r=R$.

For nonuniform $\rho(r)=\rho_0 r/R$,

$$
Q_{\text{enc}}(r)=\int_0^r \rho_0\frac{r'}{R}\,4\pi r'^2\,dr'=\frac{\pi\rho_0 r^4}{R},\qquad E(r)=\frac{\rho_0 r^2}{4\varepsilon_0 R}\qquad(r\lt R).
$$

For **cylindrical symmetry**, a coaxial cylinder of radius $r$, length $\ell$, gives

$$
E(2\pi r\ell)=\frac{Q_{\text{enc}}}{\varepsilon_0}.
$$

An infinite line charge $\lambda$ gives

$$
E=\frac{\lambda}{2\pi\varepsilon_0 r}.
$$

A uniform infinite cylinder of radius $R$, density $\rho$, gives, inside,

$$
Q_{\text{enc}}=\rho\pi r^2\ell,\qquad E(r)=\frac{\rho r}{2\varepsilon_0}\qquad(r\lt R).
$$

For a **planar** distribution, a pillbox straddling the sheet gives

$$
2EA=\frac{Q_{\text{enc}}}{\varepsilon_0}.
$$

An infinite sheet of density $\sigma$ gives

$$
E=\frac{\sigma}{2\varepsilon_0}
$$

on both sides, away from a positive sheet, independent of distance.

Two opposite sheets give

$$
E_{\text{between}}=\frac{\sigma}{\varepsilon_0},\qquad E_{\text{outside}}=0.
$$

At a conductor surface, a pillbox with one face inside ($E=0$) gives

$$
E=\frac{\sigma}{\varepsilon_0},
$$

perpendicular to the surface.

**When density varies**, integrate over the enclosed material first. For a long cylinder of radius $R$ with $\rho(s)=cs$, a coaxial surface at $r<R$ encloses $2\pi\ell\int_0^r cs^2\,ds$. Dividing by $2\pi r\ell\varepsilon_0$ gives $E_r=cr^2/(3\varepsilon_0)$. Outside, stop the charge integral at $R$, giving $E_r=cR^3/(3\varepsilon_0r)$.

For an infinite slab spanning $-a<x<a$ with $\rho(x)=c|x|$, a centered pillbox extending to $\pm x$ for $0<x<a$ encloses $2A\int_0^x cs\,ds=cAx^2$. Both faces contribute, so $E_x=cx^2/(2\varepsilon_0)$ on the positive side. Outside, replace $x$ by $a$. The opposite side has reversed field direction.

For an arbitrary distribution, Gauss's law gives net flux but not the field at a point. Flux is unchanged by enlarging or deforming the surface if $Q_{\text{enc}}$ is unchanged.

Gauss's law is Maxwell's first equation: field lines begin on positive charge and end on negative charge.

![A spherical Gaussian surface inside and outside a charged shell, with radial field lines](/homepage/static/images/physics-c/electromagnetism/8.6-gaussian-sphere.svg)

---

Previous: [8.5 Electric Flux](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-5/)

Next: [9.1 Electric Potential Energy](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-9-1/)
