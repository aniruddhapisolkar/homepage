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

---

Previous: [12.3 Magnetic Fields of Current-Carrying Wires](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-12-3/)

Next: [13.1 Magnetic Flux](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-1/)
