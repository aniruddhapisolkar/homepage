---
title: "13.6 Circuits with Capacitors and Inductors (LC Circuits)"
description: "Circuits with Capacitors and Inductors (LC Circuits) in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 13](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-13/)

An ideal **LC circuit** contains a charged capacitor and an inductor with no resistance. The charge obeys

$$
\frac{q}{C}+L\frac{dI}{dt}=0,\qquad I=\frac{dq}{dt},
$$

so

$$
\frac{d^2q}{dt^2}=-\frac{1}{LC}q.
$$

This is simple harmonic motion:

$$
q=Q_{\max}\cos(\omega t+\phi),\qquad \omega=\frac{1}{\sqrt{LC}},
$$

$$
T=2\pi\sqrt{LC},\qquad f=\frac{1}{2\pi\sqrt{LC}}.
$$

$$
I=-Q_{\max}\omega\sin(\omega t+\phi).
$$

$I=0$ at maximum charge, maximum at zero charge; they are a quarter-cycle apart.

Energy oscillates:

$$
U=\frac{q^2}{2C}+\frac12LI^2=\frac{Q_{\max}^2}{2C}=\text{constant}.
$$

At maximum charge all energy is electric; at zero charge all is magnetic and the current is maximum, with

$$
I_{\max}=Q_{\max}\omega=\frac{Q_{\max}}{\sqrt{LC}},
$$

from $\frac12LI_{\max}^2=Q_{\max}^2/(2C)$.

The analogue of a mass-spring system: $q\leftrightarrow x$, $I\leftrightarrow v$, $1/C\leftrightarrow k$, $L\leftrightarrow m$.

Energy returns to the capacitor each half-cycle. Small resistance damps the oscillation and lowers its frequency slightly; charge decays as $e^{-Rt/(2L)}\cos(\omega't+\phi)$ and approaches zero.

![Charge and current versus time in an LC circuit, a quarter-cycle out of phase, with constant total energy](/homepage/static/images/physics-c/electromagnetism/13.6-lc-oscillation.svg)

An ideal LC circuit oscillates indefinitely at a frequency independent of amplitude: initial charge and $C$ fix the energy; $L$ and $C$ fix the frequency.

Start with charge $Q$ and zero current. After a quarter period the capacitor is empty and the current magnitude peaks. After half a period the capacitor holds $-Q$. Plotting $q^2/(2C)$ shows why energy completes two cycles for each charge cycle.

## Practice questions

1. Do Kirchhoff’s rules apply to circuits that contain inductors and capacitors?

2. Can a circuit element have both capacitance and inductance?

3. In an LC circuit, what determines the frequency and the amplitude of the energy oscillations in either the inductor or capacitor?

4. A 5000-pF capacitor is charged to 100 V and then quickly connected to an 80-mH inductor. Determine (a) the maximum energy stored in the magnetic field of the inductor, (b) the peak value of the current, and (c) the frequency of oscillation of the circuit.

5. The self-inductance and capacitance of an LC circuit are 0.20 mH and 5.0 pF. What is the angular frequency at which the circuit oscillates?

6. What is the self-inductance of an LC circuit that oscillates at 60 Hz when the capacitance is $10μF$?

7. In an oscillating LC circuit, the maximum charge on the capacitor is $2.0×10^{-6}C$ and the maximum current through the inductor is 8.0 mA. (a) What is the period of the oscillations? (b) How much time elapses between an instant when the capacitor is uncharged and the next instant when it is fully charged?

8. The self-inductance and capacitance of an oscillating LC circuit are $L=20mH$ and $C=1.0μF$, respectively. (a) What is the frequency of the oscillations? (b) If the maximum potential difference between the plates of the capacitor is 50 V, what is the maximum current in the circuit?

9. In an oscillating LC circuit, the maximum charge on the capacitor is $q_m$. Determine the charge on the capacitor and the current through the inductor when energy is shared equally between the electric and magnetic fields. Express your answer in terms of $q_m, L,$ and $C$.

10. An LC circuit in an AM tuner (in a car stereo) uses a coil with an inductance of 2.5 mH and a variable capacitor. If the natural frequency of the circuit is to be adjustable over the range 540 to 1600 kHz (the AM broadcast band), what range of capacitance is required?

**Questions 11–20**  
An ideal LC circuit starts with capacitor charge $Q$ and zero current.

11. Derive the differential equation for charge.

12. Obtain the charge function.

13. Find peak current.

14. When is magnetic energy first greatest?

15. At what charge magnitudes are the two stored energies equal?

16. Sketch both energies over one full cycle.

17. How often does capacitor polarity reverse?

18. Determine the effect of doubling capacitance at fixed initial charge on peak current.

19. Find the fraction of energy stored magnetically one eighth of a period after release.

20. How would a small series resistance change the energy graph?

*Questions 1–10 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 14](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/14%3A_Inductance/14.09%3A_Inductance_%28Exercise%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [13.5 Circuits with Resistors and Inductors (LR Circuits)](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-5/)
