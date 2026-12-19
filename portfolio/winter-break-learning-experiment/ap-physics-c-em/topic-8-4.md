---
title: "8.4 Electric Fields of Charge Distributions"
description: "Electric Fields of Charge Distributions in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 8](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-8/)

For a continuous charge distribution, sum the field contributions of infinitesimal charge elements:

$$
d\mathbf{E}=k\frac{dq}{r^2}\,\hat r,\qquad \mathbf{E}=\int k\frac{dq}{r^2}\,\hat r,
$$

with $\mathbf r$ from $dq$ to the field point.

$$
dq=\lambda\,ds,\qquad dq=\sigma\,dA,\qquad dq=\rho\,dV,
$$

with $\lambda$ in C/m, $\sigma$ in C/m², $\rho$ in C/m³; for uniform distributions $Q=\lambda L=\sigma A=\rho V$.

**Symmetry** removes components: a reflection or rotation that reverses a component of $d\mathbf{E}$ makes that component integrate to zero. Choose coordinates for the surviving component.

For a **thin ring** of radius $R$, charge $Q$, on its axis,

$$
E_x=\frac{kQx}{(x^2+R^2)^{3/2}},
$$

zero at the center, maximum at $x=R/\sqrt2$, and $kQ/x^2$ far away.

**Project before integrating.** Center a uniform wire on the $x$-axis from $-a$ to $a$ and observe it at $(0,y)$ with $y>0$. Opposite elements cancel horizontally. Multiply each field by $y/\sqrt{x^2+y^2}$ to retain its vertical component.

$$
E_y=k\lambda\int_{-a}^a\frac{y\,dx}{(x^2+y^2)^{3/2}}=\frac{k\lambda}{y}\left[\frac{x}{\sqrt{x^2+y^2}}\right]_{-a}^a=\frac{2k\lambda a}{y\sqrt{a^2+y^2}}.
$$

For a circular **arc** of radius $R$, linear density $\lambda$, at its center,

$$
E=\frac{2k\lambda}{R}\sin\frac{\theta_0}{2},
$$

along the bisector, away from a positive arc. Measure $\phi$ from the midpoint radius. Since $dq=\lambda R\,d\phi$, the surviving component along the direction away from the midpoint is $(k\lambda/R)\int_{-\theta_0/2}^{\theta_0/2}\cos\phi\,d\phi$. A semicircle gives $2k\lambda/R$ and a full circle gives zero.

For an **infinite wire**,

$$
E=\frac{2k\lambda}{r}=\frac{\lambda}{2\pi\varepsilon_0 r},
$$

radially outward for $\lambda\gt 0$.

For a **finite wire** at distance $r$ on its perpendicular bisector,

$$
E_\perp=\frac{k\lambda}{r}\left(\sin\theta_1+\sin\theta_2\right),
$$

with $\theta_1,\theta_2$ measured from the perpendicular; the parallel component vanishes, and $\theta_1=\theta_2$ on the bisector. As $L\to\infty$, the result becomes the infinite-wire field.

For a point collinear with a uniform wire from $x=0$ to $x=L$, at $x\gt L$,

$$
E=k\lambda\left(\frac{1}{x-L}-\frac{1}{x}\right).
$$

Treat each infinitesimal charge element as a point source; an extended distribution requires the integral. Replacing it by its total charge is a far-field approximation in general and exact outside a spherically symmetric distribution.

![Geometry for the field of a charged ring on its axis, showing a charge element and its field components](/homepage/static/images/physics-c/electromagnetism/8.4-ring-axis.svg)

Pair opposite elements of a uniformly charged ring. Their sideways fields cancel and their axial components add. Each element lies at distance $s=\sqrt{x^2+R^2}$ and contributes $dE_x=(k\,dq/s^2)(x/s)$. Since $s$ is constant around the ring, integrating leaves $kxQ/s^3$. For a wire along $0\le u\le L$ observed at $x>L$, distance varies instead. Integrate $k\lambda\int_0^L (x-u)^{-2}du$ before substituting the endpoints.

## Practice questions

1. Give a plausible argument as to why the electric field outside an infinite charged sheet is constant.

2. Compare the electric fields of an infinite sheet of charge, an infinite, charged conducting plate, and infinite, oppositely charged parallel plates.

3. Describe the electric fields of an infinite charged plate and of two infinite, charged parallel plates in terms of the electric field of an infinite sheet of charge.

4. A negative charge is placed at the center of a ring of uniform positive charge. What is the motion (if any) of the charge? What if the charge were placed at a point on the axis of the ring other than the center?

5. A thin conducting plate 1.0 m on the side is given a charge of $-2.0×10^{-6}C$. An electron is placed 1.0 cm above the center of the plate. What is the acceleration of the electron?

6. Calculate the magnitude and direction of the electric field 2.0 m from a long wire that is charged uniformly at $λ=4.0×10^{-6}C/m$.

7. Two thin conducting plates, each 25.0 cm on a side, are situated parallel to one another and 5.0 mm apart. If $10^{11}$ electrons are moved from one plate to the other, what is the electric field between the plates?

8. Two thin parallel conducting plates are placed 2.0 cm apart. Each plate is 2.0 cm on a side; one plate carries a net charge of 8.0μC, and the other plate carries a net charge of −8.0μC. What is the charge density on the inside surface of each plate? What is the electric field between the plates?

9. A thin conducting plate 2.0 m on a side is given a total charge of −10.0μC. (a) What is the electric field 1.0cm above the plate? (b) What is the force on an electron at this point? (c) Repeat these calculations for a point 2.0 cm above the plate. (d) When the electron moves from 1.0 to 2.0 cm above the plate, how much work is done on it by the electric field?

10. Charge is distributed along the entire x-axis with uniform density λ. How much work does the electric field of this charge distribution do on an electron that moves along the y-axis from $y=a$ to $y=b$?

11. Charge is distributed along the entire x-axis with uniform density $λ_x$ and along the entire y-axis with uniform density $λ_y$. Calculate the resulting electric field at (a) $\vec{r} = a\hat{i}+b\hat{j}$ and (b) $\vec{r} =c\hat{k}$.

12. A proton moves in the electric field $\vec{E} = 200\hat{i}N/C$. (a) What are the force on and the acceleration of the proton? (b) Do the same calculation for an electron moving in this field.

13. An electron and a proton, each starting from rest, are accelerated by the same uniform electric field of 200 N/C. Determine the distance and time for each particle to acquire a kinetic energy of $3.2×10^{-16}J$.

14. A spherical water droplet of radius 25μm carries an excess 250 electrons. What vertical electric field is needed to balance the gravitational force on the droplet at the surface of the earth?

15. A particle of mass m and charge $-q$ moves along a straight line away from a fixed particle of charge Q. When the distance between the two particles is $r_0,-q$ is moving with a speed $v_0$. (a) Use the work-energy theorem to calculate the maximum separation of the charges. (b) What do you have to assume about $v_0$ to make this calculation? (c) What is the minimum value of $v_0$ such that $-q$ escapes from Q?

**Questions 16–20**  
A thin rod runs from $x=0$ to $x=L$ with linear charge density $ax$.

16. Find total charge.

17. Set up the field integral at $x=-d$ for positive $d$.

18. Evaluate that integral.

19. Check the far-field limit.

20. Set up both field components at $(0,d)$.

*Questions 1–15 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 5](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/05%3A_Electric_Charges_and_Fields/5.10%3A_Electric_Charges_and_Fields_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [8.3 Electric Fields](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-3/)

Next: [8.5 Electric Flux](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-5/)
