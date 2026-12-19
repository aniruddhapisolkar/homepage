---
title: "13.3 Induced Currents and Magnetic Forces"
description: "Induced Currents and Magnetic Forces in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 13](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-13/)

As a rectangular loop crosses a finite field region wider than the loop, sketch flux against time. At constant speed it rises linearly, stays flat, then falls linearly. The induced current reverses on exit. The edge in the field also switches, so the magnetic force opposes motion during both crossings.

An induced current in a magnetic field feels

$$
\mathbf{F}=I\mathbf{L}\times\mathbf{B},
$$

perpendicular to both the current and the field. Only loop segments in a nonzero field feel this force, and a force whose line of action misses the rotation axis can also exert a torque about that axis.

A rod of length $L$ at speed $v$ on rails in perpendicular $B$ has

$$
I=\frac{BLv}{R},\qquad F_B=ILB=\frac{B^2L^2v}{R},
$$

opposite the velocity—Lenz's law opposing the flux change.

Newton's second law:

$$
m\frac{dv}{dt}=-\frac{B^2L^2}{R}v,
$$

so speed decays exponentially with no applied force.

With constant applied force $F_{\text{ext}}$, terminal speed occurs when forces balance:

$$
\frac{B^2L^2v_t}{R}=F_{\text{ext}},\qquad v_t=\frac{F_{\text{ext}}R}{B^2L^2}.
$$

At $v_t$, flux still changes and current flows, but net force is zero. Mechanical power in equals Joule heating:

$$
F_{\text{ext}}v_t=I^2R.
$$

A loop entering or leaving a field feels a force opposing its motion. For rigid translation entirely inside a steady uniform field, flux is constant, no current flows, and opposite-side forces cancel even with current.

**Eddy currents** are bulk induced currents in a moving conductor; they dissipate energy and retard motion, producing electromagnetic braking.

A changing current in one coil induces emf in a nearby coil (mutual induction); the secondary field opposes the primary change.

![A loop moves right into a magnetic field directed out of the page. The induced current is clockwise and the net magnetic force points left, opposing entry.](/homepage/static/images/physics-c/electromagnetism/13.3-loop-entering-field.svg)

Every induced current follows Lenz's law, and its magnetic force opposes the motion or flux change; otherwise energy would be created.

---

Previous: [13.2 Electromagnetic Induction](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-2/)

Next: [13.4 Inductance](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-4/)
