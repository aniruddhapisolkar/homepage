---
title: "10.4 Dielectrics"
description: "Dielectrics in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 10](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-10/)

Fill the gap with a dielectric of $\kappa=3$. Disconnect the battery first and the same charge produces one third the voltage. Leave it connected and the battery supplies enough extra charge to triple the original charge. In both cases the capacitance triples.

A **dielectric** is an insulator in a capacitor. Its molecules polarize, producing bound surface charge and an internal field opposite the applied field. Bound charge remains attached to molecules in the material. It can shift locally as the material polarizes, but it cannot flow through the dielectric as free charge does in a conductor.

The **dielectric constant** is

$$
\kappa=\frac{\varepsilon}{\varepsilon_0},\qquad \varepsilon=\kappa\varepsilon_0.
$$

Vacuum has $\kappa=1$; gases slightly more; many solids and liquids range from about 2 to several hundred. $\kappa\ge1$ and is dimensionless.

For an isolated capacitor with fixed $Q$,

$$
E=\frac{E_0}{\kappa},\qquad V=\frac{V_0}{\kappa},\qquad E_0=\frac{Q}{\varepsilon_0 A},
$$

so

$$
C=\frac{Q}{V}=\kappa C_0=\frac{\kappa\varepsilon_0 A}{d}.
$$

For a capacitor held at fixed $\Delta V$ by a battery, the dielectric draws extra charge until $Q=\kappa Q_0$; $E=V/d$ is unchanged and $U$ increases.

For fixed $Q$, stored energy falls:

$$
U=\frac{Q^2}{2C}=\frac{U_0}{\kappa},
$$

the difference going into mechanical work as the field pulls the dielectric in. At fixed $\Delta V$,

$$
U=\frac12 C(\Delta V)^2=\kappa U_0,
$$

the extra energy coming from the battery.

**Dielectric strength** is the maximum field before breakdown, when the material conducts and sparks discharge the capacitor. At fixed separation, a higher breakdown field permits a higher voltage.

![A polarized dielectric between capacitor plates, with bound surface charges and the opposing internal field](/homepage/static/images/physics-c/electromagnetism/10.4-dielectric-polarization.svg)

Real $\kappa$ can vary with temperature, field strength, and frequency; the ideal model takes $\kappa$ constant and the material nonconducting.

---

Previous: [10.3 Capacitors](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-10-3/)

Next: [11.1 Electric Current](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-1/)
