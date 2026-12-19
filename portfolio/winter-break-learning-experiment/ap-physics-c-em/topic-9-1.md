---
title: "9.1 Electric Potential Energy"
description: "Electric Potential Energy in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 9](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-9/)

Build a line of three identical charges at positions $0,a,2a$. The first costs no work to place. The second adds $kq^2/a$, and the third adds $kq^2/a+kq^2/(2a)$. The total is $5kq^2/(2a)$. Each pair enters once.

**Electric potential energy** is the work an external agent does to bring two charges from infinity to separation $r$ without changing kinetic energy:

$$
U_E=k\frac{q_1q_2}{r}.
$$

Potential energy belongs to the pair, not to either charge alone. The sign follows $q_1q_2$: like charges have $U_E\gt 0$, opposite charges $U_E\lt 0$. Positive $U_E$ means the field does positive work as like charges separate toward infinity. Negative $U_E$ means an external agent must do positive work to separate opposite charges to infinity without changing their kinetic energy.

The field's work is

$$
W_{\text{field}}=-\Delta U_E=U_{E,i}-U_{E,f};
$$

an external agent moving the charges slowly does $+\Delta U_E$.

For several charges, sum each distinct pair once:

$$
U_{\text{total}}=k\sum_{i\lt j}\frac{q_iq_j}{r_{ij}}.
$$

Adding charge $q$ to an existing collection takes work $qV$, where $V$ is the potential at that point from the existing charges; summing these reproduces the pairwise formula.

$U=0$ at infinity is the standard reference for localized distributions. Changing the reference adds a constant and changes no energy difference or force.

The force is the negative gradient:

$$
F_r=-\frac{dU}{dr}=k\frac{q_1q_2}{r^2},
$$

recovering Coulomb's law with its sign.

![Potential energy of two like charges versus separation, positive and decreasing as 1/r](/homepage/static/images/physics-c/electromagnetism/9.1-potential-energy-graph.svg)

Decreasing positive $U_E$ with increasing $r$ means repulsion; increasing (less negative) $U_E$ means attraction.

A bound pair has $K+U_E\lt 0$. Escape to infinity requires $K+U_E\ge0$; for an attracting pair starting at rest at separation $r$, the minimum kinetic energy that must be supplied for escape is $k|q_1q_2|/r$.

## Practice questions

1. Would electric potential energy be meaningful if the electric field were not conservative?

2. Why do we need to be careful about work done on the system versus work done by the system in calculations?

3. Does the order in which we assemble a system of point charges affect the total work done?

4. Consider a charge $Q_1(+5.0μC)$ fixed at a site with another charge $Q_2$ (charge $+3.0μC$, mass $6.0μg$) moving in the neighboring space. (a) Evaluate the potential energy of $Q_2$ when it is 4.0 cm from $Q_1$. (b) If $Q_2$ starts from rest from a point 4.0 cm from $Q_1$, what will be its speed when it is 8.0 cm from $Q_1$? (Note: $Q_1$ is held fixed in its place.)

5. Two charges $Q_1(+2.00μC)$ and $Q_2(+2.00μC)$ are placed symmetrically along the x-axis at $x=±3.00cm$. Consider a charge $Q_3$ of charge $+4.00μC$ and mass 10.0 mg moving along the y-axis. If $Q_3$ starts from rest at $y=2.00cm$, what is its speed when it reaches $y=4.00cm$?

6. To form a hydrogen atom, a proton is fixed at a point and an electron is brought from far away to a distance of $0.529×10^{-10}m$, the average distance between proton and electron in a hydrogen atom. How much work is done?

**Questions 7–13**  
Three charges $+q,+q,-q$ occupy an equilateral triangle of side $a$.

7. Find the work to assemble the two positive charges from infinity.

8. Calculate the work to bring in the negative charge quasistatically.

9. Find the total interaction energy.

10. How does doubling every side affect the energy?

11. Determine the external work to remove one positive charge slowly to infinity.

12. Compare the energy after reversing all signs.

13. What third charge would make total interaction energy zero?

**Questions 14–20**  
A fixed charge $+Q$ lies at the origin. A charge $-q$ moves from radius $R$ to $3R$.

14. Sketch potential energy against radius with zero at infinity.

15. Find the change in potential energy.

16. Determine electric work.

17. Compare work along radial and spiral paths.

18. Recover the radial force by differentiation.

19. How would choosing zero energy at $R$ change the graph?

20. Find the minimum work to separate the charges from rest at $R$ to rest at infinity.

*Questions 1–6 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 7](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/07%3A_Electric_Potential/7.09%3A_Electric_Potential_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [8.6 Gauss’s Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-8-6/)

Next: [9.2 Electric Potential](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-9-2/)
