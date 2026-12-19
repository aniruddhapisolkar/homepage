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

---

Previous: [13.1 Magnetic Flux](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-1/)

Next: [13.3 Induced Currents and Magnetic Forces](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-3/)
