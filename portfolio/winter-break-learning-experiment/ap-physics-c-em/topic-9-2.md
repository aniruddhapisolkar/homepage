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

## Practice questions

1. Discuss how potential difference and electric field strength are related. Give an example.

2. What is the strength of the electric field in a region where the electric potential is constant?

3. If a proton is released from rest in an electric field, will it move in the direction of increasing or decreasing potential? Also answer this question for an electron and a neutron. Explain why.

4. Voltage is the common word for potential difference. Which term is more descriptive, voltage or potential difference?

5. If the voltage between two points is zero, can a test charge be moved between them with zero net work being done? Can this necessarily be done without exerting a force? Explain.

6. What is the relationship between voltage and energy? More precisely, what is the relationship between potential difference and electric potential energy?

7. Voltages are always measured between two points. Why?

8. How are units of volts and electron-volts related? How do they differ?

9. Show that units of V/m and N/C for electric field strength are indeed equivalent.

10. What is the strength of the electric field between two parallel conducting plates separated by 1.00 cm and having a potential difference (voltage) between them of $1.50×10^4V$?

11. The electric field strength between two parallel conducting plates separated by 4.00 cm is $7.50×10^4V$. (a) What is the potential difference between the plates? (b) The plate with the lowest potential is taken to be zero volts. What is the potential 1.00 cm from that plate and 3.00 cm from the other?

12. The voltage across a membrane forming a cell wall is 80.0 mV and the membrane is 9.00 nm thick. What is the electric field strength? (The value is surprisingly large, but correct.) You may assume a uniform electric field.

13. Two parallel conducting plates are separated by 10.0 cm, and one of them is taken to be at zero volts. (a) What is the electric field strength between them, if the potential 8.00 cm from the zero volt plate (and 2.00 cm from the other) is 450 V? (b) What is the voltage between the plates?

14. Find the maximum potential difference between two parallel conducting plates separated by 0.500 cm of air, given the maximum sustainable electric field strength in air to be $3.0×10^6V/m$.

15. Use the definition of potential difference in terms of electric field to deduce the formula for potential difference between $r=r_a$ and $r=r_b$ for a point charge located at the origin. Here r is the spherical radial coordinate.

16. Compare the electric dipole moments of charges $±Q$ separated by a distance d and charges $±Q/2$ separated by a distance d/2.

17. Would Gauss’s law be helpful for determining the electric field of a dipole? Why?

18. In what region of space is the potential due to a uniformly charged sphere the same as that of a point charge? In what region does it differ from that of a point charge?

19. Can the potential of a nonuniformly charged sphere be the same as that of a point charge? Explain.

20. A 0.500-cm-diameter plastic sphere, used in a static electricity demonstration, has a uniformly distributed 40.0-pC charge on its surface. What is the potential near its surface?

*Questions 1–20 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 7](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/07%3A_Electric_Potential/7.09%3A_Electric_Potential_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [9.1 Electric Potential Energy](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-9-1/)

Next: [9.3 Conservation of Electric Energy](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-9-3/)
