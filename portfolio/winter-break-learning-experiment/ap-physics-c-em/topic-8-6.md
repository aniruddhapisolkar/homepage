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

## Practice questions

1. Would Gauss’s law be helpful for determining the electric field of two equal but opposite charges a fixed distance apart?

2. Discuss the role that symmetry plays in the application of Gauss’s law. Give examples of continuous charge distributions in which Gauss’s law is useful and not useful in determining the electric field.

3. Recall that in the example of a uniform charged sphere, $ρ_0=Q/(\frac{4}{3}πR^3)$. Rewrite the answers in terms of the total charge Q on the sphere.

4. A very long, thin wire has a uniform linear charge density of $50μC/m$. What is the electric field at a distance 2.0 cm from the wire?

5. A charge of $-30μC$ is distributed uniformly throughout a spherical volume of radius 10.0 cm. Determine the electric field due to this charge at a distance of (a) 2.0 cm, (b) 5.0 cm, and (c) 20.0 cm from the center of the sphere.

6. A total charge Q is distributed uniformly throughout a spherical shell of inner and outer radii $r_1$ and $r_2$, respectively. Show that the electric field due to the charge is $\vec{E} =\vec{0}$ $(r≤r_1)$; $\vec{E} =\frac{Q}{4πε_0r^2}(\frac{r^3-r_1^3}{r_2^3-r_1^3})\hat{r}$ $(r_1≤r≤r_2)$; $\vec{E} =\frac{Q}{4πε_0r^2}\hat{r}$ $(r≥r_2)$.

7. When a charge is placed on a metal sphere, it ends up in equilibrium at the outer surface. Use this information to determine the electric field of $+3.0μC$ charge put on a 5.0-cm aluminum spherical ball at the following two points in space: (a) a point 1.0 cm from the center of the ball (an inside point) and (b) a point 10 cm from the center of the ball (an outside point).

8. A large sheet of charge has a uniform charge density of $10μC/m^2$. What is the electric field due to this charge at a point just above the surface of the sheet?

9. A long silver rod of radius 3 cm has a charge of $-5μC/cm$ on its surface. (a) Find the electric field at a point 5 cm from the center of the rod (an outside point). (b) Find the electric field at a point 2 cm from the center of the rod (an inside point).

10. The electric field at 2 cm from the center of long copper rod of radius 1 cm has a magnitude 3 N/C and directed outward from the axis of the rod. (a) How much charge per unit length exists on the copper rod? (b) What would be the electric flux through a cube of side 5 cm situated such that the rod passes through opposite sides of the cube perpendicularly?

11. A long copper cylindrical shell of inner radius 2 cm and outer radius 3 cm surrounds concentrically a charged long aluminum rod of radius 1 cm with a charge density of 4 pC/m. All charges on the aluminum rod reside at its surface. The inner surface of the copper shell has exactly opposite charge to that of the aluminum rod while the outer surface of the copper shell has the same charge as the aluminum rod. Find the magnitude and direction of the electric field at points that are at the following distances from the center of the aluminum rod: (a) 0.5 cm, (b) 1.5 cm, (c) 2.5 cm, (d) 3.5 cm, and (e) 7 cm.

12. Charge is distributed throughout a very long cylindrical volume of radius R such that the charge density increases with the distance r from the central axis of the cylinder according to $ρ=αr$, where $α$ is a constant. Show that the field of this charge distribution is directed radially with respect to the cylinder and that $E=\frac{αr^2}{3ε_0}$ $(r≤R)$; $E=\frac{αR^3}{3ε_0r}$ $(r≥R)$.

13. The electric field 10.0 cm from the surface of a copper ball of radius 5.0 cm is directed toward the ball’s center and has magnitude $4.0×10^2N/C$. How much charge is on the surface of the ball?

14. Charge is distributed throughout a spherical shell of inner radius $r_1$ and outer radius $r_2$ with a volume density given by $ρ=ρ_0r_1/r$, where $ρ_0$ is a constant. Determine the electric field due to this charge as a function of r, the distance from the center of the shell.

15. Charge is distributed throughout a spherical volume of radius R with a density $ρ=αr^2$, where αα is a constant. Determine the electric field due to the charge at points both inside and outside the sphere.

16. Consider a uranium nucleus to be sphere of radius $R=7.4×10^{-15}m$ with a charge of 92e distributed uniformly throughout its volume. (a) What is the electric force exerted on an electron when it is $3.0×10^{-15}m$ from the center of the nucleus? (b) What is the acceleration of the electron at this point?

17. The volume charge density of a spherical charge distribution is given by $ρ(r)=ρ_0e^{-αr}$, where $ρ_0$ and $α$ are constants. What is the electric field produced by this charge distribution?

18. Two concentric spherical surfaces enclose a point charge q. The radius of the outer sphere is twice that of the inner one. Compare the electric fluxes crossing the two surfaces.

19. Compare the electric flux through the surface of a cube of side length a that has a charge q at its center to the flux through a spherical surface of radius a with a charge q at its center.

20. (a) If the electric flux through a closed surface is zero, is the electric field necessarily zero at all points on the surface? (b) What is the net charge inside the surface?

*Questions 1–20 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 6](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/06%3A_Gauss%27s_Law/6.07%3A_Gauss%27s_Law_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [8.5 Electric Flux](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-5/)

Next: [9.1 Electric Potential Energy](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-9-1/)
