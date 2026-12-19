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

## Practice questions

1. Your electric bill gives your consumption in units of kilowatt-hour (kW ⋅ h). Does this unit represent the amount of charge, current, voltage, power, or energy you buy?

2. Resistors are commonly rated at $\frac{1}{8}W, \frac{1}{4}W, \frac{1}{2}W$, 1 W and 2 W for use in electrical circuits. If a current of $I = 2.00\,\mathrm{A}$ is accidentally passed through a $R=1.00\, Ω$ resistor rated at 1 W, what would be the most probable outcome? Is there anything that can be done to prevent such an accident?

3. An immersion heater is a small appliance used to heat a cup of water for tea by passing current through a resistor. If the voltage applied to the appliance is doubled, will the time required to heat the water change? By how much? Is this a good idea?

4. A 20.00-V battery is used to supply current to a 10-kΩ resistor. Assume the voltage drop across any wires used for connections is negligible. (a) What is the current through the resistor? (b) What is the power dissipated by the resistor? (c) What is the power input from the battery, assuming all the electrical power is dissipated by the resistor? (d) What happens to the energy dissipated by the resistor?

5. What is the maximum voltage that can be applied to a 20-kΩ resistor rated at $\frac{1}{4}W$?

6. A heater is being designed that uses a coil of 14-gauge nichrome wire to generate 300 W using a voltage of V=110V. How long should the engineer make the wire?

7. The power dissipated by a resistor with a resistance of R=100Ω is P=2.0W. What are the current through and the voltage drop across the resistor?

8. Running late to catch a plane, a driver accidentally leaves the headlights on after parking the car in the airport parking lot. During takeoff, the driver realizes the mistake. Having just replaced the battery, the driver knows that the battery is a 12-V automobile battery, rated at 100 A⋅h. The driver, knowing there is nothing that can be done, estimates how long the lights will shine, assuming there are two 12-V headlights, each rated at 40 W. What did the driver conclude?

9. A 0.50-W, 220-Ω resistor carries the maximum current possible without damaging the resistor. If the current were reduced to half the value, what would be the power consumed?

**Questions 10–15**  
A battery with emf $E$ and internal resistance $r$ drives a load $R$.

10. Derive load power.

11. Find the load that maximizes it.

12. Sketch load power against resistance.

13. Find efficiency at maximum power.

14. Compare power in loads $2r$ and $r/2$.

15. How much thermal energy accumulates inside the cell in time $t$?

**Questions 16–20**  
Two ohmic heaters rated 60 W and 120 W at the same voltage are connected to an ideal supply at that voltage.

16. Compare their resistances.

17. Find total power in parallel.

18. Determine total power in series.

19. Which heater dissipates more power in series?

20. How long would the parallel pair take to transfer 54 kJ with 75% efficiency?

*Questions 1–9 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 9](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/09%3A_Current_and_Resistance/9.09%3A_Current_and_Resistance_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [11.3 Resistance, Resistivity, and Ohm’s Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-3/)

Next: [11.5 Compound Direct Current Circuits](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-5/)
