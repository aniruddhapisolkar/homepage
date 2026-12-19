---
title: "12.3 Magnetic Fields of Current-Carrying Wires"
description: "Magnetic Fields of Current-Carrying Wires in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 12](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-12/)

The **Biot–Savart law**:

$$
d\mathbf{B}=\frac{\mu_0}{4\pi}\frac{I\,d\mathbf{l}\times\hat r}{r^2},\qquad \mathbf{B}=\frac{\mu_0}{4\pi}\int\frac{I\,d\mathbf{l}\times\hat r}{r^2},
$$

with $\mathbf r$ pointing from the current element to the point where you want the field. $d\mathbf{B}$ circles the element: perpendicular to the current and to $\mathbf r$, with no component along the wire.

Around a straight wire, field lines are concentric circles; the right-hand grip rule gives direction: thumb along conventional current, fingers curl with $\mathbf{B}$.

For an **infinite wire**,

$$
B=\frac{\mu_0 I}{2\pi r}.
$$

For a **finite wire** at perpendicular distance $r$,

$$
B=\frac{\mu_0 I}{4\pi r}\left(\sin\theta_1+\sin\theta_2\right),
$$

with $\theta_1,\theta_2$ the end angles; on the perpendicular bisector they are equal. As the wire becomes infinite, both approach $\pi/2$, recovering $\mu_0I/(2\pi r)$.

For a straight wire extending from $-a$ to $a$, observe the field on the perpendicular bisector at distance $r$. The cross product supplies a factor $r/\sqrt{x^2+r^2}$. All contributions point the same way, so

$$
B=\frac{\mu_0 I}{4\pi}\int_{-a}^a\frac{r\,dx}{(x^2+r^2)^{3/2}}=\frac{\mu_0 I}{4\pi r}\left[\frac{x}{\sqrt{x^2+r^2}}\right]_{-a}^a.
$$

The endpoint ratios are the signed sines of the angles measured from the perpendicular.

At the center of a loop of radius $R$,

$$
B=\frac{\mu_0 I}{2R};
$$

for $N$ turns,

$$
B=\frac{\mu_0 NI}{2R}.
$$

On the loop axis at distance $x$, each element lies at distance $s=\sqrt{x^2+R^2}$ and is perpendicular to the line joining it to the observation point. Opposite elements cancel transversely. The axial projection contributes a factor $R/s$, so $B=(\mu_0 I/4\pi s^2)(R/s)\oint d\ell$. Using $\oint d\ell=2\pi R$ gives

$$
B=\frac{\mu_0 IR^2}{2\left(x^2+R^2\right)^{3/2}},
$$

maximum at the center and $\propto1/x^3$ far away, directed along the axis by the current's right-hand rule.

A magnetic field exerts

$$
\mathbf{F}=I\mathbf{L}\times\mathbf{B},\qquad F=ILB\sin\theta,
$$

with $\mathbf L$ along the current. For a curved wire, integrate $d\mathbf{F}=I\,d\mathbf{l}\times\mathbf{B}$; in a uniform field the net force equals that on the straight chord from start to end.

Parallel wires separated by $d$ have

$$
\frac{F}{L}=\frac{\mu_0 I_1I_2}{2\pi d};
$$

same-direction currents attract, opposite repel.

![Biot–Savart geometry for a current element, showing the current direction, position vector, and field direction perpendicular to both](/homepage/static/images/physics-c/electromagnetism/12.3-biot-savart.svg)

Biot–Savart is the magnetic analogue of Coulomb's law: an infinitesimal source plus superposition.

At the center of a circular arc, each current element is perpendicular to the radius and contributes in the same direction. With $d\ell=R\,d\phi$, integrate $dB=\mu_0 I\,d\phi/(4\pi R)$ from 0 to $\theta$. A semicircle gives $\mu_0I/(4R)$. Straight radial leads contribute zero because their cross products vanish.

## Practice questions

1. For calculating magnetic fields, what are the advantages and disadvantages of the Biot-Savart law?

2. Describe the magnetic field due to the current in two wires connected to the two terminals of a source of emf and twisted tightly around each other.

3. How can you decide if a wire is infinite?

4. Identical currents are carried in two circular loops; however, one loop has twice the diameter as the other loop. Compare the magnetic fields created by the loops at the center of each loop.

5. How would you orient two long, straight, current-carrying wires so that there is no net magnetic force between them? (Hint: What orientation would lead to one wire not experiencing a magnetic field from the other?)

6. A typical current in a lightning bolt is $10^4$ A. Estimate the magnetic field 1 m from the bolt.

7. The magnitude of the magnetic field 50 cm from a long, thin, straight wire is 8.0μT. What is the current through the long wire?

8. Compare and contrast the electric field of an infinite line of charge and the magnetic field of an infinite line of current.

9. Is $\vec{B}$ constant in magnitude for points that lie on a magnetic field line?

10. Two long, straight wires are parallel and 25 cm apart. (a) If each wire carries a current of 50 A in the same direction, what is the magnetic force per meter exerted on each wire? (b) Does the force pull the wires together or push them apart? (c) What happens if the currents flow in opposite directions?

11. Two long, straight wires are parallel and 10 cm apart. One carries a current of 2.0 A, the other a current of 5.0 A. (a) If the two currents flow in opposite directions, what is the magnitude and direction of the force per unit length of one wire on the other? (b) What is the magnitude and direction of the force per unit length if the currents flow in the same direction?

12. Is the magnetic field of a current loop uniform?

13. What happens to the length of a suspended spring when a current passes through it?

14. Two concentric circular wires with different diameters carry currents in the same direction. Describe the force on the inner wire.

15. When the current through a circular loop is 6.0 A, the magnetic field at its center is $2.0×10^{-4}T$. What is the radius of the loop?

16. How many turns must be wound on a flat, circular coil of radius 20 cm in order to produce a magnetic field of magnitude $4.0×10^{-5}T$ at the center of the coil when the current through it is 0.85 A?

17. A flat, circular loop has 20 turns. The radius of the loop is 10.0 cm and the current through the wire is 0.50 A. Determine the magnitude of the magnetic field at the center of the loop.

18. A circular loop of radius R carries a current I. At what distance along the axis of the loop is the magnetic field one-half its value at the center of the loop?

19. Two flat, circular coils, each with a radius R and wound with N turns, are mounted along the same axis so that they are parallel a distance d apart. What is the magnetic field at the midpoint of the common axis if a current I flows in the same direction through each coil?

20. Describe the error that results from accidently using your left rather than your right hand when determining the direction of a magnetic force.

*Questions 1–20 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 12](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/12%3A_Sources_of_Magnetic_Fields/12.10%3A_Sources_of_Magnetic_Fields_%28Exercise%29), [Ch. 11](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/11%3A_Magnetic_Forces_and_Fields/11.10%3A_Magnetic_Forces_and_Fields_%28Exercise%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [12.2 Magnetism and Moving Charges](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-12-2/)

Next: [12.4 Ampère’s Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-12-4/)
