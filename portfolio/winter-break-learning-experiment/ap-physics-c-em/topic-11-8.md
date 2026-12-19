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

---

Previous: [11.7 Kirchhoff’s Junction Rule](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-7/)

Next: [12.1 Magnetic Fields](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-12-1/)
