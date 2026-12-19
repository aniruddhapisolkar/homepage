---
title: "11.7 Kirchhoff’s Junction Rule"
description: "Kirchhoff’s Junction Rule in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 11](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-11/)

A 6 A current divides between 3 Ω and 6 Ω branches. The junction gives $I_1+I_2=6$ in amperes. The loop gives $3I_1=6I_2$ because the branches share endpoints. Together these give 4 A and 2 A. Check that both drops are 12 V.

At a junction,

$$
\sum I_{\text{in}}=\sum I_{\text{out}},\qquad\text{or}\qquad \sum I=0
$$

taking currents entering the junction as positive and currents leaving it as negative.

This is charge conservation: in steady state charge does not accumulate.

A junction is any point where three or more branches meet; it need not be a physical connector.

With $n$ junctions, only $n-1$ junction equations are independent. A single-loop circuit gains nothing from the junction rule.

Assign a direction to each unknown current; a negative result reverses it.

For two currents entering and one leaving,

$$
I_3=I_1+I_2.
$$

A current splitting into parallel resistors divides inversely with their resistances, so the smaller branch carries more current. Junction equations are essential when currents split among parallel branches.

![A junction with two currents entering and two leaving, with arrows showing the sign convention](/homepage/static/images/physics-c/electromagnetism/11.7-junction.svg)

The rule concerns charge flow, not energy, and holds at every instant for branches containing batteries, capacitors, or inductors. With a consistent sign convention, the currents at a node sum to zero.

For a capacitor plate, $I=dq/dt$; the junction rule relates the charging current to the surrounding branches. A continuous unbranched wire carries the same current throughout. Together with the loop rule, the junction rule gives enough equations for all branch currents. It is exact for steady currents and remains valid instant by instant because charge does not accumulate at a node.

---

Previous: [11.6 Kirchhoff’s Loop Rule](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-6/)

Next: [11.8 Resistor Capacitor (RC) Circuits](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-8/)
