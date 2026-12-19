---
title: "11.8 Resistor Capacitor (RC) Circuits"
description: "Resistor Capacitor (RC) Circuits in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 11](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-11/)

Capacitor combinations follow the opposite pattern to resistor combinations. In parallel, capacitances add:

$$
C_{\text{eq}}=C_1+\cdots+C_n.
$$

In series, each carries the same $|Q|$ (isolated interior plates), and

$$
\frac{1}{C_{\text{eq}}}=\frac{1}{C_1}+\cdots+\frac{1}{C_n},
$$

smaller than the smallest. Series: smallest $C$ has largest $\Delta V=Q/C$. Parallel: largest $C$ stores most $Q=C\Delta V$.

A **charging RC circuit** (emf $\varepsilon$, resistor $R$, initially uncharged $C$) obeys

$$
\varepsilon-IR-\frac{q}{C}=0,\qquad R\frac{dq}{dt}+\frac{q}{C}=\varepsilon.
$$

With $q(0)=0$,

$$
q(t)=C\varepsilon\left(1-e^{-t/RC}\right),\qquad I(t)=\frac{\varepsilon}{R}e^{-t/RC}.
$$

The capacitor voltage is $\varepsilon(1-e^{-t/RC})$; the resistor voltage is $\varepsilon e^{-t/RC}$; they sum to $\varepsilon$.

$$
\tau=RC.
$$

At $t=\tau$: $63.2$ percent of final $q$ and $\Delta V_C$, $40$ percent of final energy, and $36.8$ percent of initial current.

As $t\gg\tau$, $q\to C\varepsilon$, $\Delta V_C\to\varepsilon$, $I\to0$: the capacitor becomes an open circuit. At $t=0$, $q=0$ and $\Delta V_C=0$, so it acts as a wire with $I_0=\varepsilon/R$.

A **discharging RC circuit** has no battery. With initial $Q_0$,

$$
R\frac{dq}{dt}+\frac{q}{C}=0,\qquad q=Q_0e^{-t/RC},\qquad I=-\frac{Q_0}{RC}e^{-t/RC}.
$$

Charge, voltage, and current decay with the same $\tau$; each reaches $37$ percent at $t=\tau$.

The stored energy

$$
U_C=\frac{q^2}{2C}
$$

decays as $e^{-2t/RC}$ and is dissipated in $R$.

Charging from zero: the battery supplies $C\varepsilon^2$, the capacitor stores $\frac12 C\varepsilon^2$, and $R$ dissipates the other half, independent of $R$; $R$ sets only the rate.

![Capacitor charge and current versus time during charging, with the time constant marked](/homepage/static/images/physics-c/electromagnetism/11.8-rc-curves.svg)

The first-order linear equation makes both transients exponential; initial value and final asymptote fix the curve, $\tau$ fixes its speed.

A capacitor sits across $R_2$ in a voltage divider fed through $R_1$. At steady state $V_f=\varepsilon R_2/(R_1+R_2)$. Replace the ideal voltage source with a wire to find the resistance seen by the capacitor, $R_\mathrm{eq}=R_1R_2/(R_1+R_2)$. Separating $dV/(V-V_f)=-dt/(R_\mathrm{eq}C)$ gives $V(t)=V_f+(V_0-V_f)e^{-t/(R_\mathrm{eq}C)}$. For discharge, plot $\ln(V/V_0)$ against time. The slope is $-1/\tau$.

## Practice questions

1. A battery, switch, capacitor, and lamp are connected in series. Describe what happens to the lamp when the switch is closed.

2. When making an ECG measurement, it is important to measure voltage variations over small time intervals. The time is limited by the RC constant of the circuit—it is not possible to measure time variations shorter than RC. How would you manipulate R and C in the circuit to allow the necessary measurements?

3. Why isn’t a short circuit necessarily a shock hazard?

4. We are often advised to not flick electric switches with wet hands, dry your hand first. We are also advised to never throw water on an electric fire. Why?

5. The timing device in an automobile’s intermittent wiper system is based on an RC time constant and utilizes a 0.500-μF capacitor and a variable resistor. Over what range must R be made to vary to achieve time constants from 2.00 to 15.0 s?

6. A heart pacemaker fires 72 times a minute, each time a 25.0-nF capacitor is charged (by a battery in series with a resistor) to 0.632 of its full voltage. What is the value of the resistance?

7. The duration of a photographic flash is related to an RC time constant, which is 0.100μs for a certain camera. (a) If the resistance of the flash lamp is 0.0400Ω during discharge, what is the size of the capacitor supplying its energy? (b) What is the time constant for charging the capacitor, if the charging resistance is 800kΩ?

8. A 2.00- and a 7.50-μF capacitor can be connected in series or parallel, as can a 25.0- and a 100-kΩ resistor. Calculate the four RC time constants possible from connecting the resulting capacitance and resistance in series.

9. A 500-Ω resistor, an uncharged 1.50-μF capacitor, and a 6.16-V emf are connected in series. (a) What is the initial current? (b) What is the RC time constant? (c) What is the current after one time constant? (d) What is the voltage on the capacitor after one time constant?

10. A heart defibrillator being used on a patient has an RC time constant of 10.0 ms due to the resistance of the patient and the capacitance of the defibrillator. (a) If the defibrillator has a capacitance of 8.00μF, what is the resistance of the path through the patient? (You may neglect the capacitance of the patient and the resistance of the defibrillator.) (b) If the initial voltage is 12.0 kV, how long does it take to decline to $6.00×10^2V$?

11. An ECG monitor must have an RC time constant less than $1.00×10^2μs$ to be able to measure variations in voltage over small time intervals. (a) If the resistance of the circuit (due mostly to that of the patient’s chest) is 1.00kΩ, what is the maximum capacitance of the circuit? (b) Would it be difficult in practice to limit the capacitance to less than the value found in (a)?

12. Using the exact exponential treatment, determine how much time is required to charge an initially uncharged 100-pF capacitor through a 75.0-MΩ resistor to 90.0% of its final voltage.

13. If you wish to take a picture of a bullet traveling at 500 m/s, then a very brief flash of light produced by an RC discharge through a flash tube can limit blurring. Assuming 1.00 mm of motion during one RC constant is acceptable, and given that the flash is driven by a 600-μF capacitor, what is the resistance in the flash tube?

**Questions 14–20**  
A discharged capacitor charges through $R$ from emf $E$. Its voltage reaches 6 V after 2 s and 9 V after 4 s.

14. Determine the source emf.

15. Infer the time constant.

16. Find capacitance if $R=100$ kΩ.

17. Sketch current versus time.

18. What fraction of final energy is stored at 2 s?

19. What plot would linearize the charging data once emf is known?

20. How would finite voltmeter resistance across the capacitor affect the final reading?

*Questions 1–13 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 10](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/10%3A_Direct-Current_Circuits/10.09%3A_Direct-Current_Circuits_%28Exercise%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [11.7 Kirchhoff’s Junction Rule](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-7/)

Next: [12.1 Magnetic Fields](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-12-1/)
