---
title: "13.1 Magnetic Flux"
description: "Magnetic Flux in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 13](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-13/)

**Magnetic flux** adds up the magnetic field component perpendicular to a surface over its area. Its unit is the weber: $1\ \mathrm{Wb}=1\ \mathrm{T\cdot m^2}$:

$$
\Phi_B=\mathbf{B}\cdot\mathbf{A}=BA\cos\theta,
$$

with $\mathbf{A}=A\hat n$ and $\theta$ between $\mathbf{B}$ and $\hat n$.

$\hat n$ is perpendicular to the surface and constant for a flat one, outward for a closed surface; for an open surface either direction is allowed, but must be kept consistent. Reversing $\hat n$ reverses the flux sign.

Flux is positive along $\hat n$, negative opposite, zero when $\mathbf{B}$ lies in the surface.

For nonuniform $\mathbf{B}$ or a curved surface,

$$
\Phi_B=\int_S \mathbf{B}\cdot d\mathbf{A}.
$$

Through a closed surface, entering lines count negative and leaving positive; with no monopoles,

$$
\oint_S \mathbf{B}\cdot d\mathbf{A}=0,
$$

so every entering line exits.

A loop with normal at $\theta$ to $\mathbf{B}$ has flux $BA\cos\theta$; edge-on ($\theta=90^\circ$) it is zero. Flux changes with field, area, or orientation, including rotation in a steady field.

![A loop of area A in a uniform magnetic field, with the area vector at angle θ to the field](/homepage/static/images/physics-c/electromagnetism/13.1-magnetic-flux.svg)

Flux is a signed scalar, additive over separate surfaces, and can be positive, negative, or zero; equal area and orientation give equal flux in a uniform field regardless of shape. For $N$ turns, the linked flux is $N\Phi_B$, and flux through a closed surface is zero even in a nonuniform field.

A rectangular loop of length $\ell$ parallel to a long wire spans radii $a$ to $b$. The field varies across its width. Choose the normal along the field and add narrow strips to get $\Phi_B=\int_a^b[\mu_0 I/(2\pi r)]\ell\,dr=\mu_0 I\ell\ln(b/a)/(2\pi)$.

## Practice questions

1. How would you position a flat loop of wire in a changing magnetic field so that there is no induced emf in the loop?

2. The normal to the plane of a single-turn conducting loop is directed at an angle θ to a spatially uniform magnetic field $vec{B}$. It has a fixed area and orientation relative to the magnetic field. Show that the emf induced in the loop is given by $ε=(dB/dt)(Acosθ)$,where A is the area of the loop.

**Questions 3–11**  
A rectangular loop of sides $a,b$ rotates at constant angular speed $w$ about an in-plane axis perpendicular to uniform field $B$. Initially its positive normal points along the field.

3. Derive signed flux versus time.

4. Sketch two full cycles.

5. When is flux first zero?

6. Find the change in flux over the first half-turn.

7. What is average flux over the first quarter-turn?

8. How would rotation about an axis parallel to the field affect flux instead?

9. What changes when the chosen normal is reversed?

10. Distinguish flux per turn from flux linkage for 50 turns.

11. How does doubling angular speed affect maximum flux?

**Questions 12–20**  
A square loop of side $a$ in the $xy$ plane spans $x=d$ to $d+a$ in field $\vec B=cx\hat z$. Take the positive normal upward.

12. Write the flux through a narrow vertical strip parallel to the y-axis.

13. Integrate for total flux.

14. Determine the mean normal field.

15. Which strip has the mean field?

16. Sketch signed flux versus $d$.

17. Where should the loop be placed for zero flux?

18. What is the flux change for a translation by $a$ along the y-axis?

19. Find the flux through the half with larger $x$.

20. Would a nonzero uniform horizontal field alter any flux calculation? Justify.

*Questions 1–2 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 13](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/13%3A_Electromagnetic_Induction/13.10%3A_Electromagnetic_Induction_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [12.4 Ampère’s Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-12-4/)

Next: [13.2 Electromagnetic Induction](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-2/)
