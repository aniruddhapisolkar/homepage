---
title: "11.4 Electric Power"
description: "Electric Power in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 11](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-11/)

Connect two identical fixed resistors in series across an ideal battery. Each gets half the battery voltage and dissipates one quarter of the power it would alone. In parallel each gets the full voltage. The total power in parallel is four times the series value.

**Electric power** is the rate at which a circuit element transfers energy:

$$
P=\frac{dU}{dt}=I\Delta V,\qquad 1\ \mathrm{W}=1\ \mathrm{J/s}.
$$

For a resistor,

$$
P=I^2R=\frac{(\Delta V)^2}{R}.
$$

The forms are equivalent; $I^2R$ suits fixed current, $(\Delta V)^2/R$ fixed potential difference.

A battery of emf $\varepsilon$ supplies

$$
P_{\text{supplied}}=\varepsilon I.
$$

With internal resistance $r$,

$$
P_{\text{external}}=\varepsilon I-I^2r=I\Delta V_{\text{terminal}}.
$$

A resistor turns electric potential energy into thermal energy, reaching a steady temperature when heat loss balances dissipation. Its power is positive for either current direction.

Power does not superpose: compute each element's power from its own current or voltage, then add.

**Bulb brightness** rises with power. Identical bulbs: the one with greater current or potential difference is brighter; for different bulbs compare power directly.

$$
1\ \mathrm{kWh}=3.6\times10^6\ \mathrm{J},\qquad U=Pt.
$$

At fixed $\Delta V$, smaller $R$ dissipates more; at fixed $I$, larger $R$ dissipates more. State which quantity is fixed before comparing. At fixed resistance, doubling current or voltage quadruples power, so the choice of form matters. Energy is power times time, so a low-power device run longer can use more energy.

![Two bulbs in series and in parallel, showing how power and brightness depend on the connection](/homepage/static/images/physics-c/electromagnetism/11.4-bulb-power.svg)

Power adds as a scalar. In series, the largest resistance dissipates most; in parallel, the smallest does, because all share the same $\Delta V$.

---

Previous: [11.3 Resistance, Resistivity, and Ohm’s Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-3/)

Next: [11.5 Compound Direct Current Circuits](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-5/)
