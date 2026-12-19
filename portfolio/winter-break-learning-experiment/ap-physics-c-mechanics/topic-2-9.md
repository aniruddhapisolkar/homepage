---
title: "2.9 Resistive Forces"
description: "Resistive Forces in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-2/)

**Drag** is a force exerted by a fluid. It points opposite the object's velocity relative to the fluid, and its magnitude increases with that relative speed.

For a small object at sufficiently low Reynolds number,

$$
f_{\mathrm{drag}}=bv,
$$

where $b$ depends on shape, size, and viscosity. In the quadratic drag regime,

$$
f_{\mathrm{drag}}=\tfrac12C\rho Av^2,
$$

with drag coefficient $C$, fluid density $\rho$, and cross-sectional area $A$.

Drag is opposite velocity, so it is upward on a falling object and downward on a rising one.

**Terminal speed** occurs when drag balances the other forces and acceleration is zero:

$$
v_t=\frac{mg}{b}\quad\text{(linear)},\qquad v_t=\sqrt{\frac{2mg}{C\rho A}}\quad\text{(quadratic)}.
$$

An object dropped from rest approaches terminal speed asymptotically and never exceeds it.

For linear drag,

$$
v(t)=v_t\left(1-e^{-t/\tau}\right),\qquad \tau=\frac{m}{b};
$$

after one time constant, 63 percent of terminal speed is reached. For quadratic drag,

$$
v(t)=v_t\tanh\left(\frac{gt}{v_t}\right).
$$

At fixed mass, increasing the drag coefficient lowers terminal speed.

Drag makes projectile paths asymmetric: steeper descent, shorter range, lower maximum height, and no longer parabolic. It also lowers the optimal launch angle below $45^\circ$.

Linear drag dominates at very low speeds (dust settling); quadratic drag usually dominates for everyday macroscopic motion. The model is chosen by Reynolds number or speed range.

Drag is nonconservative: its work depends on path, is negative in the rest frame of the fluid, and converts mechanical energy into internal energy.

Take downward as positive. For a falling mass with linear drag, $m\,dv/dt=mg-bv$. Write $v_t=mg/b$ and $\tau=m/b$. Separating variables gives

$$
\int_{v_0}^{v(t)}\frac{du}{v_t-u}=\int_0^t\frac{dt'}{\tau},\qquad v=v_t+(v_0-v_t)e^{-t/\tau}.
$$

Differentiate to get $a=(v_t-v_0)e^{-t/\tau}/\tau$. Integrate from the starting position to get $y=y_0+v_tt+(v_0-v_t)\tau(1-e^{-t/\tau})$. If $v_0>v_t$, the mass slows toward the same limit. If $v_0=v_t$, the original equation gives constant velocity directly.

---

Previous: [2.8 Spring Forces](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-8/)

Next: [2.10 Circular Motion](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-10/)
