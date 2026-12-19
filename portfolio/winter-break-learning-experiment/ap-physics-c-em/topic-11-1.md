---
title: "11.1 Electric Current"
description: "Electric Current in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 11](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-11/)

A wire narrows to half its diameter. In steady state the same charge crosses each section per second. The area falls to one quarter, so current density quadruples. With unchanged carrier density the drift speed also quadruples.

**Electric current** is charge flow rate:

$$
I=\frac{dq}{dt},\qquad 1\ \mathrm{A}=1\ \mathrm{C/s}.
$$

Treat current as a scalar with a sign relative to a chosen positive direction along the wire. Combine currents algebraically, not by vector addition.

**Conventional current** points the way positive charge would move; in metals electrons drift opposite it. Circuit diagrams and right-hand rules use the conventional direction.

For $n$ carriers per volume, signed charge $q$, signed drift velocity component $v_d$, area $A$,

$$
I=nqAv_d.
$$

Drift velocity is the average carrier velocity; random thermal speed is much larger and averages to zero.

**Current density** is

$$
J=\frac{I}{A},\qquad \mathbf{J}=nq\mathbf{v}_d,
$$

a vector along positive-charge drift, opposite electron drift.

For nonuniform $\mathbf{J}$,

$$
I=\int_A \mathbf{J}\cdot d\mathbf{A}.
$$

**Emf** is the work per unit charge a source does moving charge from lower to higher potential, in volts; it is not a force. A battery's emf equals its terminal potential difference at zero current.

A potential difference creates an internal field; for an ohmic conductor,

$$
\mathbf{E}=\rho\mathbf{J},\qquad \mathbf{J}=\sigma\mathbf{E},\qquad \sigma=1/\rho.
$$

Zero current means zero net drift, not zero carrier speed: carriers still move randomly.

Current values add as scalars at a junction, not as vectors.

The driving field is established almost at light speed while carriers drift slowly; a lamp lights immediately because the field reaches the filament, not because electrons travel from the switch.

![A wire segment of length L and cross section A, with drift velocity, current density, and conventional current direction](/homepage/static/images/physics-c/electromagnetism/11.1-current-density.svg)

In steady current, charge does not accumulate; every cross section of a series conductor carries the same $I$, while $J$ and $v_d$ change with area.

## Practice questions

1. Can a wire carry a current and still be neutral—that is, have a total charge of zero? Explain.

2. Car batteries are rated in ampere-hours (A⋅h). To what physical quantity do ampere-hours correspond (voltage, current, charge, energy, power,…)?

3. When working with high-power electric circuits, it is advised that whenever possible, you work “one-handed” or “keep one hand in your pocket.” Why is this a sensible suggestion?

4. A Van de Graaff generator is one of the original particle accelerators and can be used to accelerate charged particles like protons or electrons. You may have seen it used to make human hair stand on end or produce large sparks. One application of the Van de Graaff generator is to create X-rays by bombarding a hard metal target with the beam. Consider a beam of protons at 1.00 keV and a current of 5.00 mA produced by the generator. (a) What is the speed of the protons? (b) How many protons are produced each second?

5. How many electrons flow through a point in a wire in 3.00 s if there is a constant current of I=4.00A?

6. A conductor carries a current that is decreasing exponentially with time. The current is modeled as $I=I_0e^{-t/τ}$, where $I_0=3.00A$ is the current at time t=0.00s and τ=0.50s is the time constant. How much charge flows through the conductor between t=0.00s and t=3τ?

7. The quantity of charge through a conductor is modeled as $Q=4.00\frac{C}{s^4}t^4-1.00\frac{C}{s}t+6.00mC$. What is the current at time t=3.00s?

8. The current through a conductor is modeled as $I(t)=I_msin(2π[60Hz]t)$. Write an equation for the charge as a function of time.

9. The charge on a capacitor in a circuit is modeled as $Q(t)=Q_{max}cos(ωt+ϕ)$. What is the current through the circuit as a function of time?

10. Incandescent light bulbs are being replaced with more efficient LED and CFL light bulbs. Is there any obvious evidence that incandescent light bulbs might not be that energy efficient? Is energy converted into anything but visible light?

11. It was stated that the motion of an electron appears nearly random when an electrical field is applied to the conductor. What makes the motion nearly random and differentiates it from the random motion of molecules in a gas?

12. Electric circuits are sometimes explained using a conceptual model of water flowing through a pipe. In this conceptual model, the voltage source is represented as a pump that pumps water through pipes and the pipes connect components in the circuit. Is a conceptual model of water flowing through a pipe an adequate representation of the circuit? How are electrons and wires similar to water molecules and pipes? How are they different?

13. An incandescent light bulb is partially evacuated. Why do you suppose that is?

14. An aluminum wire 1.628 mm in diameter (14-gauge) carries a current of 3.00 amps. (a) What is the absolute value of the charge density in the wire? (b) What is the drift velocity of the electrons? (c) What would be the drift velocity if the same gauge copper were used instead of aluminum? The density of copper is $8.96g/cm^3$ and the density of aluminum is $2.70g/cm^3$. The molar mass of aluminum is 26.98 g/mol and the molar mass of copper is 63.5 g/mol. Assume each atom of metal contributes one free electron.

15. The current of an electron beam has a measured current of I=50.00μA with a radius of $1.00$ mm. What is the magnitude of the current density of the beam?

16. A high-energy proton accelerator produces a proton beam with a radius of r=0.90mm. The beam current is I=9.00μA and is constant. The charge density of the beam is $n=6.00×10^{11}$ protons per cubic meter. (a) What is the current density of the beam? (b) What is the drift velocity of the beam? (c) How much time does it take for $1.00×10^{10}$ protons to be emitted by the accelerator?

17. The current supplied to an air conditioner unit is 4.00 amps. The air conditioner is wired using a 10-gauge (diameter 2.588 mm) wire. The charge density is $n=8.48×10^{28}\frac{electrons}{m^3}$. Find the magnitude of (a) current density and (b) the drift velocity.

**Questions 18–20**  
A current $I(t)=I_0 e^{-t/T}$ flows through a wire of area $A$.

18. Find the charge passing in the first time constant.

19. When has half the eventual charge passed?

20. Derive drift speed versus time for carrier density $n$ and charge magnitude $e$.

*Questions 1–17 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 9](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/09%3A_Current_and_Resistance/9.09%3A_Current_and_Resistance_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [10.4 Dielectrics](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-10-4/)

Next: [11.2 Simple Circuits](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-2/)
