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

---

Previous: [10.4 Dielectrics](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-10-4/)

Next: [11.2 Simple Circuits](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-2/)
