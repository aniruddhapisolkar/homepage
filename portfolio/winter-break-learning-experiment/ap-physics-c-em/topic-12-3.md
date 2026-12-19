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

---

Previous: [12.2 Magnetism and Moving Charges](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-12-2/)

Next: [12.4 Ampère’s Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-12-4/)
