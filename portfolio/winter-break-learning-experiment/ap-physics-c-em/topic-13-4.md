---
title: "13.4 Inductance"
description: "Inductance in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 13](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-13/)

**Inductance** is the ratio of magnetic flux linkage to the current that produces it:

$$
L=\frac{N\Phi_B}{I},\qquad 1\ \mathrm{H}=1\ \mathrm{V\cdot s/A}=1\ \mathrm{Wb/A}.
$$

When the current changes, the induced emf is

$$
\varepsilon_L=-L\frac{dI}{dt},
$$

opposing the change: opposite the current when rising, along it when falling.

Short connecting wires are often modeled with negligible inductance; an **inductor**, usually a solenoid, has significant $L$. A ferromagnetic core raises $\mu$ and therefore $L$.

For a long solenoid with $N$ turns, length $\ell$, area $A$, permeability $\mu$,

$$
L=\frac{\mu N^2A}{\ell}=\mu n^2A\ell,\qquad n=\frac{N}{\ell}.
$$

$L$ grows with $N^2$ and $\mu$. A rapidly changing current produces a large back emf.

Stored magnetic energy:

$$
U_L=\frac12 LI^2.
$$

It is supplied as current builds and returned as current falls; it can be dissipated in a resistor or transferred to a capacitor. Real inductors also have resistance.

Magnetic energy density:

$$
u_B=\frac{B^2}{2\mu}.
$$

For a solenoid, $u_B\ell A=\frac12LI^2$. This is the magnetic analogue of $\frac12\varepsilon_0E^2$; total stored energy is the volume integral of $u_B$.

An ideal inductor opposes change, not steady current; after a long time at constant current it acts as a zero-resistance wire.

![A solenoid with current, showing the magnetic field along its axis and the inductance geometry](/homepage/static/images/physics-c/electromagnetism/13.4-solenoid.svg)

$L$ is geometric and material-dependent. With constant $\mu$ it is current-independent; a ferromagnetic core makes $L$ current-dependent because $\mu$ varies with field.

For a long coil, $B=\mu NI/\ell$. Each turn links flux $BA$, so the full linkage is $\mu N^2IA/\ell$. One factor of $N$ comes from making the field and the other from linking it. Doubling turns at fixed geometry and current quadruples stored energy.

## Practice questions

1. Does self-inductance depend on the value of the magnetic flux? Does it depend on the current through the wire? Correlate your answers with the equation $NΦ_m=LI$.

2. Would the self-inductance of a 1.0 m long, tightly wound solenoid differ from the self-inductance per meter of an infinite, but otherwise identical, solenoid?

3. Discuss how you might determine the self-inductance per unit length of a long, straight wire.

4. The self-inductance of a coil is zero if there is no current passing through the windings. True or false?

5. How does the self-inductance per unit length near the center of a solenoid (away from the ends) compare with its value near the end of the solenoid?

6. An emf of 0.40 V is induced across a coil when the current through it changes uniformly from 0.10 to 0.60 A in 0.30 s. What is the self-inductance of the coil?

7. What is the rate at which the current though a 0.30-H coil is changing if an emf of 0.12 V is induced across the coil?

8. When a camera uses a flash, a fully charged capacitor discharges through an inductor. In what time must the 0.100-A current through a 2.00-mH inductor be switched on or off to induce a 500-V emf?

9. A coil with a self-inductance of 2.0 H carries a current that varies with time according to $I(t)=(2.0A)sin120πt$. Find an expression for the emf induced in the coil.

10. A solenoid 50 cm long is wound with 500 turns of wire. The cross-sectional area of the coil is $2.0cm^2$ What is the self-inductance of the solenoid?

11. A coil with a self-inductance of 3.0 H carries a current that decreases at a uniform rate $dI/dt=-0.050A/s$. What is the emf induced in the coil? Describe the polarity of the induced emf.

12. A long, cylindrical solenoid with 100 turns per centimeter has a radius of 1.5 cm. (a) Neglecting end effects, what is the self-inductance per unit length of the solenoid? (b) If the current through the solenoid changes at the rate 5.0 A/s, what is the emf induced per unit length?

13. What is the self-inductance per meter of a coaxial cable whose inner radius is 0.50 mm and whose outer radius is 4.00 mm?

14. Show that $LI^2/2$ has units of energy.

15. At the instant a current of 0.20 A is flowing through a coil of wire, the energy stored in its magnetic field is $6.0×10^{-3}J$. What is the self-inductance of the coil?

16. Suppose that a rectangular toroid has 2000 windings and a self-inductance of 0.040 H. If $h=0.10m$, what is the current flowing through a rectangular toroid when the energy in its magnetic field is $2.0×10^{-6}J$?

17. Solenoid A is tightly wound while solenoid B has windings that are evenly spaced with a gap equal to the diameter of the wire. The solenoids are otherwise identical. Determine the ratio of the energies stored per unit length of these solenoids when the same current flows through each.

18. A 10-H inductor carries a current of 20 A. How much ice at 0°C could be melted by the energy stored in the magnetic field of the inductor? (Hint: Use the value $L_f=334J/g$ for ice.)

19. A coil with a self-inductance of 3.0 H and a resistance of 100Ω carries a steady current of 2.0 A. (a) What is the energy stored in the magnetic field of the coil? (b) What is the energy per second dissipated in the resistance of the coil?

20. A current of 1.2 A is flowing in a coaxial cable whose outer radius is five times its inner radius. What is the magnetic field energy stored in a 3.0-m length of the cable?

*Questions 1–20 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 14](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/14%3A_Inductance/14.09%3A_Inductance_%28Exercise%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [13.3 Induced Currents and Magnetic Forces](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-3/)

Next: [13.5 Circuits with Resistors and Inductors (LR Circuits)](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-5/)
