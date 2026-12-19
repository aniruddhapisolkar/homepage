---
title: "12.4 Ampère’s Law"
description: "Ampère’s Law in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 12](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-12/)

**Ampère's law**:

$$
\oint \mathbf{B}\cdot d\mathbf{l}=\mu_0 I_{\text{enc}}.
$$

The **Amperian loop** is an imaginary closed curve. To assign the sign of $I_{\text{enc}}$, curl your right-hand fingers in the direction of integration. Current through the loop in the direction of your thumb counts as positive.

It determines $\mathbf B$ when symmetry makes $\mathbf B$ constant and parallel or perpendicular to each loop part, reducing the integral to $B$ times a length.

Long straight wire, circular loop radius $r$:

$$
B(2\pi r)=\mu_0 I,\qquad B=\frac{\mu_0 I}{2\pi r}.
$$

Long solenoid, $n$ turns per unit length, rectangular loop:

$$
B\ell=\mu_0 n\ell I,\qquad B=\mu_0 nI.
$$

Inside an ideal solenoid $\mathbf B$ is uniform and axial; outside it is approximately zero.

Toroid, $N$ turns, mean radius $r$:

$$
B=\frac{\mu_0 NI}{2\pi r}.
$$

Cylindrical conductor radius $R$, uniform $J$, inner loop:

$$
B(2\pi r)=\mu_0 J\pi r^2,\qquad B=\frac{\mu_0 Ir}{2\pi R^2}\qquad(r\lt R);
$$

outside,

$$
B=\frac{\mu_0 I}{2\pi r}\qquad(r\gt R).
$$

For nonuniform $J(r)$, integrate the enclosed current first.

For a wide slab of thickness $t$ carrying uniform current density $J$ parallel to its faces, choose a rectangular loop in a plane perpendicular to the current. Its long sides of length $\ell$ lie at equal distances $x$ on either side of the midplane. The field reverses across the midplane, and so does the traversal direction. Both sides therefore add. The short sides contribute zero. Inside the slab, $2B\ell=\mu_0J(2x\ell)$, giving

$$
B=\mu_0 Jx
$$

at distance $x$ from the midplane inside; outside, $B=\mu_0 Jt/2$.

Ampère–Maxwell is Maxwell's fourth equation:

$$
\oint \mathbf{B}\cdot d\mathbf{l}=\mu_0 I_{\text{enc}}+\mu_0\varepsilon_0\frac{d\Phi_E}{dt};
$$

a changing electric field produces a magnetic field, enabling electromagnetic waves.

Magnetic fields superpose as vectors.

![Amperian loops for a straight wire, a solenoid, and a cylindrical conductor, with the enclosed current highlighted](/homepage/static/images/physics-c/electromagnetism/12.4-amperian-loops.svg)

For any loop, Ampère's law gives circulation; only symmetry gives the field at a point.

Inside a long wire with $J(s)=cs$, a thin annulus carries $dI=cs(2\pi s\,ds)$. Integrating to radius $r$ gives $I_\mathrm{enc}=2\pi cr^3/3$. Divide $\mu_0I_\mathrm{enc}$ by $2\pi r$ to get $B=\mu_0cr^2/3$. Beyond the wire the enclosed current stops growing and the field falls as $1/r$.

## Practice questions

1. Is Ampère’s law valid for all closed paths? Why isn’t it normally useful for calculating a magnetic field?

2. A superconducting wire of diameter 0.25 cm carries a current of 1000 A. What is the magnetic field just outside the wire?

3. A long, solid, cylindrical conductor of radius 3.0 cm carries a current of 50 A distributed uniformly over its cross-section. Plot the magnetic field as a function of the radial distance r from the center of the conductor.

4. Is the magnetic field inside a toroid completely uniform? Almost uniform?

5. Explain why $\vec{B}=0$ inside a long, hollow copper pipe that is carrying an electric current parallel to the axis. Is $\vec{B}=0$ outside the pipe?

6. A solenoid is wound with 2000 turns per meter. When the current is 5.2 A, what is the magnetic field within the solenoid?

7. A solenoid has 12 turns per centimeter. What current will produce a magnetic field of $2.0×10^{-2}T$ within the solenoid?

8. If a current is 2.0 A, how many turns per centimeter must be wound on a solenoid in order to produce a magnetic field of $2.0×10^{-3}T$ within it?

9. Determine the magnetic field on the central axis at the opening of a semi-infinite solenoid. (That is, take the opening to be at x=0 and the other end to be at $x=∞$)

10. By how much is the approximation $B=μ_0nI$ in error at the center of a solenoid that is 15.0 cm long, has a diameter of 4.0 cm, is wrapped with n turns per meter, and carries a current I?

11. A solenoid with 25 turns per centimeter carries a current I. An electron moves within the solenoid in a circle that has a radius of 2.0 cm and is perpendicular to the axis of the solenoid. If the speed of the electron is $2.0×10^5m/s$, what is I?

12. A toroid has 250 turns of wire and carries a current of 20 A. Its inner and outer radii are 8.0 and 9.0 cm. What are the values of its magnetic field at r=8.1, 8.5, and 8.9cm?

**Questions 13–20**  
A long solid wire of radius $R$ carries axial current density $J=cr$ where $r$ is radial distance.

13. Find total current.

14. Justify a circular integration path.

15. Find enclosed current for $r<R$.

16. Derive the interior magnetic field.

17. Derive the exterior field.

18. Check continuity at the surface.

19. Sketch field magnitude against radius.

20. Compare the field at half radius with that for a uniform current density of equal total current.

*Questions 1–12 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 12](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/12%3A_Sources_of_Magnetic_Fields/12.10%3A_Sources_of_Magnetic_Fields_%28Exercise%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [12.3 Magnetic Fields of Current-Carrying Wires](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-12-3/)

Next: [13.1 Magnetic Flux](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-1/)
