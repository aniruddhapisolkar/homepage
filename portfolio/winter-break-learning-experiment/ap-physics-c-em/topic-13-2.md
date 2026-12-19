---
title: "13.2 Electromagnetic Induction"
description: "Electromagnetic Induction in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 13](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-13/)

**Faraday's law** gives the induced emf from the time rate of change of magnetic flux:

$$
\varepsilon=-\frac{d\Phi_B}{dt};
$$

for $N$ turns,

$$
\varepsilon=-N\frac{d\Phi_B}{dt};
$$

a larger $N$ multiplies the emf.

The minus sign expresses **Lenz's law**: the induced current creates a field that opposes the change in flux, not necessarily the original field. If flux in a direction is growing, the induced field points the other way. If flux in that direction is shrinking, the induced field points along the original field. Once you know the induced field direction, use the right-hand rule to find the corresponding current direction.

At constant area,

$$
\varepsilon=-A\frac{dB_\perp}{dt};
$$

at constant field,

$$
\varepsilon=-B\frac{dA_\perp}{dt}.
$$

A rod of length $L$ moving at $v$ perpendicular to $B$ sweeps area at $Lv$, so

$$
\varepsilon=BLv.
$$

The same result comes from $q\mathbf{v}\times\mathbf{B}$ separating charge in the rod.

Emf exists even in an open circuit; current flows only when closed.

Maxwell's third equation:

$$
\oint \mathbf{E}\cdot d\mathbf{s}=-\frac{d\Phi_B}{dt}.
$$

For a stationary loop, a changing magnetic flux produces a nonconservative $\mathbf{E}$: nonzero work around a closed path, so no global scalar potential.

Maxwell's equations predict self-sustaining electromagnetic waves in vacuum at

$$
c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}=3.00\times10^8\ \mathrm{m/s}.
$$

![A rod slides right along rails, increasing the enclosed area in a uniform magnetic field directed into the page. The induced current goes counterclockwise, up the rod.](/homepage/static/images/physics-c/electromagnetism/13.2-motional-emf.svg)

Emf depends on the rate of flux change, not on flux: steady flux gives none, and a small flux changing fast can give a large emf.

Rotate a coil so its normal makes angle $\omega t$ with a uniform field. Flux per turn is $BA\cos(\omega t)$, so the emf is $NBA\omega\sin(\omega t)$. At maximum flux the graph is flat and the emf vanishes. At zero flux the graph is steepest.

## Practice questions

1. A stationary coil is in a magnetic field that is changing with time. Does the emf induced in the coil depend on the actual values of the magnetic field?

2. In Faraday’s experiments, what would be the advantage of using coils with many turns?

3. A copper ring and a wooden ring of the same dimensions are placed in magnetic fields so that there is the same change in magnetic flux through them. Compare the induced electric fields and currents in the rings.

4. Discuss the factors determining the induced emf in a closed loop of wire.

5. (a) Does the induced emf in a circuit depend on the resistance of the circuit? (b) Does the induced current depend on the resistance of the circuit?

6. Can there be an induced emf in a circuit at an instant when the magnetic flux through the circuit is zero?

7. Does the induced emf always act to decrease the magnetic flux through a circuit?

8. A 50-turn coil has a diameter of 15 cm. The coil is placed in a spatially uniform magnetic field of magnitude 0.50 T so that the face of the coil and the magnetic field are perpendicular. Find the magnitude of the emf induced in the coil if the magnetic field is reduced to zero uniformly in (a) 0.10 s, (b) 1.0 s, and (c) 60 s.

9. A square loop whose sides are 6.0-cm long is made with copper wire of radius 1.0 mm. If a magnetic field perpendicular to the loop is changing at a rate of 5.0 mT/s, what is the current in the loop?

10. A long solenoid with n=10 turns per centimeter has a cross-sectional area of $5.0cm^2$ and carries a current of 0.25 A. A coil with five turns encircles the solenoid. When the current through the solenoid is turned off, it decreases to zero in 0.050 s. What is the average emf induced in the coil?

11. The magnetic field perpendicular to a single wire loop of diameter 10.0 cm decreases from 0.50 T to zero. The wire is made of copper and has a diameter of 2.0 mm and length 1.0 cm. How much charge moves through the wire while the field is changing?

12. Is the work required to accelerate a rod from rest to a speed v in a magnetic field greater than the final kinetic energy of the rod? Why?

13. Calculate the induced electric field in a 50-turn coil with a diameter of 15 cm that is placed in a spatially uniform magnetic field of magnitude 0.50 T so that the face of the coil and the magnetic field are perpendicular. This magnetic field is reduced to zero in 0.10 seconds. Assume that the magnetic field is cylindrically symmetric with respect to the central axis of the coil.

14. The current I through a long solenoid with n turns per meter and radius R is changing with time as given by dI/dt. Calculate the induced electric field as a function of distance r from the central axis of the solenoid.

15. The current in a long solenoid of radius 3 cm is varied with time at a rate of 2 A/s. A circular loop of wire of radius 5 cm and resistance 2Ω surrounds the solenoid. Find the electrical current induced in the loop.

16. The current in a long solenoid of radius 3 cm and 20 turns/cm is varied with time at a rate of 2 A/s. Find the electric field at a distance of 4 cm from the center of the solenoid.

**Questions 17–20**  
A coil of $N$ turns and area $A$ lies normal to $B(t)=bt^2$ with the field along its positive normal.

17. Derive the induced emf.

18. Sketch emf versus time for positive time.

19. Find the average emf from zero to $T$.

20. How could a plot of measured emf determine $b$?

*Questions 1–16 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 13](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/13%3A_Electromagnetic_Induction/13.10%3A_Electromagnetic_Induction_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [13.1 Magnetic Flux](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-1/)

Next: [13.3 Induced Currents and Magnetic Forces](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-3/)
