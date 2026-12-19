---
title: "13.5 Circuits with Resistors and Inductors (LR Circuits)"
description: "Circuits with Resistors and Inductors (LR Circuits) in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 13](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-13/)

A series **LR circuit** with emf $\varepsilon$, resistor $R$, inductor $L$ obeys

$$
\varepsilon-IR-L\frac{dI}{dt}=0.
$$

If the current starts at zero, $I(0)=0$, the solution is

$$
I(t)=\frac{\varepsilon}{R}\left(1-e^{-Rt/L}\right),
$$

rising from zero toward $\varepsilon/R$.

$$
\tau=\frac{L}{R}.
$$

At $t=\tau$, $I$ is $63.2$ percent of final; after several $\tau$ it is effectively steady.

The inductor voltage is

$$
\Delta V_L=L\frac{dI}{dt}=\varepsilon e^{-Rt/L}.
$$

At $t=0$, the inductor takes all the emf and $I=0$: it acts as an open circuit. As $t\gg\tau$, $dI/dt\to0$, $\Delta V_L\to0$, and it acts as an ideal wire; the resistor alone sets the steady current.

With the battery removed and the inductor across $R$,

$$
I=I_0e^{-Rt/L},
$$

falling to $37$ percent at $t=\tau$. The inductor drives current in the original direction, dissipating $\frac12LI_0^2$ in $R$.

Opening the switch makes $dI/dt$ large, so $L\,dI/dt$ can be very large and spark; this is the ignition-coil principle. The discharge path determines the voltage immediately after switching.

Inductor current cannot jump: a discontinuity would make $dI/dt$ and the emf infinite. Current is continuous; inductor voltage is not.

![Current versus time in an LR circuit after the switch closes, rising exponentially toward ε/R with the time constant marked](/homepage/static/images/physics-c/electromagnetism/13.5-lr-curve.svg)

The first-order linear equation gives the exponential; initial current, final current, and $\tau$ fix the response.

After switching, find the resistance seen by the inductor with ideal voltage sources replaced by wires. For a single inductor, $I(t)=I_f+(I_0-I_f)e^{-R_\mathrm{eq}t/L}$. The initial slope is $(I_f-I_0)/\tau$, so the tangent at zero meets the final horizontal level at $t=\tau$. A different discharge path can change this time.

## Practice questions

1. Does the time required for the current in an RL circuit to reach any fraction of its steady-state value depend on the emf of the battery?

2. An inductor is connected across the terminals of a battery. Does the current that eventually flows through the inductor depend on the internal resistance of the battery? Does the time required for the current to reach its final value depend on this resistance?

3. A steady current flows through a circuit with a large inductive time constant. When a switch in the circuit is opened, a large spark occurs across the terminals of the switch. Explain.

4. Discuss possible practical applications of RL circuits.

**Questions 5–12**  
An ideal battery of emf $E$ is connected at time zero to an initially unenergized inductor $L$ and resistor $R$ in series.

5. Write the differential equation for current.

6. Find the initial current slope.

7. Determine steady current.

8. Solve for current versus time.

9. Sketch voltage across each element.

10. When does current reach 90% of its final value?

11. Find stored energy after one time constant.

12. Predict the effect of doubling resistance on initial slope and final current.

**Questions 13–20**  
A coil carrying current $I_0$ discharges through a resistor $R$ in a closed loop. The coil has inductance $L$ and winding resistance $r$.

13. Derive the decay law.

14. Find the current half-life.

15. Determine initial power in the external resistor.

16. Find the total heat released in that resistor.

17. Sketch the logarithm of normalized current versus time.

18. How can two decay trials with different resistors determine both coil parameters?

19. How does neglecting winding resistance bias the inductance inferred from one decay time?

20. Explain why abruptly breaking the loop can produce a large voltage.

*Questions 1–4 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 14](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/14%3A_Inductance/14.09%3A_Inductance_%28Exercise%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [13.4 Inductance](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-4/)

Next: [13.6 Circuits with Capacitors and Inductors (LC Circuits)](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-6/)
