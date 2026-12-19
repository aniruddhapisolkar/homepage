---
title: "10.3 Capacitors"
description: "Capacitors in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 10](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-10/)

A **capacitor** stores equal and opposite charge $Q$ on two conductors; its **capacitance** is

$$
C=\frac{Q}{\Delta V}.
$$

The unit is the farad, $1\ \mathrm{F}=1\ \mathrm{C/V}$; $C$ depends only on the geometry and the intervening material, not on how much charge is stored.

For a **parallel-plate capacitor** of area $A$ and separation $d$ much smaller than the plate size, the field is uniform except at the edges:

$$
E=\frac{\sigma}{\varepsilon_0}=\frac{Q}{\varepsilon_0 A},\qquad V=Ed,
$$

so

$$
C=\frac{\varepsilon_0 A}{d}.
$$

$C$ grows with area and shrinks with separation; edge fringing is neglected.

A charge between oppositely charged plates has constant $q\mathbf{E}$ and constant acceleration—projectile motion with the electric force replacing gravity.

Stored energy equals the work to assemble the charge:

$$
U_C=\frac12 Q\Delta V=\frac{Q^2}{2C}=\frac12 C(\Delta V)^2.
$$

The $\frac12$ comes from the average potential, which rises from zero to its final value.

The field energy density in vacuum is

$$
u_E=\frac12\varepsilon_0 E^2;
$$

multiplying by $Ad$ recovers $\frac12 CV^2$.

For concentric spheres $a\lt b$,

$$
C=\frac{4\pi\varepsilon_0 ab}{b-a},
$$

which becomes $4\pi\varepsilon_0 a$ as $b\to\infty$.

For coaxial cylinders of radii $a\lt b$ and length $L\gg b$, give the inner cylinder charge $+Q$ and the outer one $-Q$. Neglect end effects. Between them Gauss’s law gives $E(2\pi rL)=Q/\varepsilon_0$. Thus $V_a-V_b=\int_a^b E\,dr=Q\ln(b/a)/(2\pi\varepsilon_0 L)$. Dividing $Q$ by this difference gives

$$
C=\frac{2\pi\varepsilon_0 L}{\ln(b/a)}.
$$

For fixed geometry, $Q\propto E\propto\Delta V$ at constant $C$.

![A parallel-plate capacitor showing opposite surface charges, uniform field lines, plate separation, and plate area](/homepage/static/images/physics-c/electromagnetism/10.3-parallel-plate.svg)

A battery fixes $\Delta V$; an isolated capacitor fixes $Q$. Geometry or dielectric changes therefore produce different responses.

To find capacitance from geometry, assign charges $\pm Q$, find the field, then integrate for the voltage magnitude. Between concentric spherical conductors, $\Delta V=\int_a^b kQ\,dr/r^2=kQ(1/a-1/b)$. Dividing $Q$ by this voltage cancels the arbitrary test charge.

## Practice questions

1. Does the capacitance of a device depend on the applied voltage? Does the capacitance of a device depend on the charge residing on it?

2. Would you place the plates of a parallel-plate capacitor closer together or farther apart to increase their capacitance?

3. The value of the capacitance is zero if the plates are not charged. True or false?

4. If the plates of a capacitor have different areas, will they acquire the same charge when the capacitor is connected across a battery?

5. Does the capacitance of a spherical capacitor depend on which sphere is charged positively or negatively?

6. What charge is stored in a 180.0-μF capacitor when 120.0 V is applied to it?

7. Find the charge stored when 5.50 V is applied to an 8.00-pF capacitor.

8. Calculate the voltage applied to a 2.00-μF capacitor when it holds 3.10μC of charge.

9. What voltage must be applied to an 8.00-nF capacitor to store 0.160 mC of charge?

10. What capacitance is needed to store 3.00μC of charge at a voltage of 120 V?

11. What is the capacitance of a large Van de Graaff generator’s terminal, given that it stores 8.00 mC of charge at a voltage of 12.0 MV?

12. The plates of an empty parallel-plate capacitor of capacitance 5.0 pF are 2.0 mm apart. What is the area of each plate?

13. A 60.0-pF vacuum capacitor has a plate area of $0.010m^2$. What is the separation between its plates?

14. A set of parallel plates has a capacitance of 5.0µF. How much charge must be added to the plates to increase the potential difference between them by 100 V?

15. Consider Earth to be a spherical conductor of radius 6400 km and calculate its capacitance.

16. If the capacitance per unit length of a cylindrical capacitor is 20 pF/m, what is the ratio of the radii of the two cylinders?

17. An empty parallel-plate capacitor has a capacitance of 20µF. How much charge must leak off its plates before the voltage across them is reduced by 100 V?

18. If you wish to store a large amount of charge in a capacitor bank, would you connect capacitors in series or in parallel? Explain.

19. What is the maximum capacitance you can get by connecting three 1.0-μF capacitors? What is the minimum capacitance?

20. A 4.00-pF is connected in series with an 8.00-pF capacitor and a 400-V potential difference is applied across the pair. (a) What is the charge on each capacitor? (b) What is the voltage across each capacitor?

*Questions 1–20 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 8](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/08%3A_Capacitance/8.08%3A_Capacitance_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [10.2 Redistribution of Charge between Conductors](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-10-2/)

Next: [10.4 Dielectrics](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-10-4/)
