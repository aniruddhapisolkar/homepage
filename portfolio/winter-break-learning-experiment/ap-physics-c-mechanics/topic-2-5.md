---
title: "2.5 Newton’s Second Law"
description: "Newton’s Second Law in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-2/)

Pull two carts of masses $m$ and $2m$ along a frictionless track with force $F$ on the heavier cart. The pair accelerates at $F/(3m)$. Isolate the lighter cart to get $T=ma=F/3$. Changing the system boundary reveals the tension that canceled in the first equation.

The net force equals the momentum derivative:

$$
\mathbf{F}_{\mathrm{net}}=\frac{d\mathbf{p}}{dt};
$$

for constant mass,

$$
\mathbf{F}_{\mathrm{net}}=m\mathbf{a},
$$

with components $F_{\mathrm{net},x}=ma_x$, $F_{\mathrm{net},y}=ma_y$, $F_{\mathrm{net},z}=ma_z$. Acceleration is along the net force, inversely proportional to mass, and not generally along velocity.

The law applies in an inertial frame, or in a translating, nonrotating frame with $-m\mathbf{a}_{\mathrm{frame}}$ included.

To solve a force problem, choose the object or system and draw every external force. Choose axes (preferably with one along the acceleration), write a force equation for each component, and add any constraints. After solving, check units, signs, and limiting cases.

Connected objects each obey their own equation plus a kinematic constraint. An inextensible string gives equal acceleration magnitudes along it; a movable pulley changes the displacement relation. Tension comes from the equations, not from a weight.

In an elevator accelerating upward, a scale reads $N=m(g+a)$; downward, $N=m(g-a)$; in free fall, $N=0$.

Summing over a system cancels internal forces:

$$
\mathbf{F}_{\mathrm{ext,net}}=M\mathbf{a}_{\mathrm{cm}},
$$

which gives center-of-mass motion without internal forces.

Integrating over time gives the impulse form

$$
\int_{t_i}^{t_f}\mathbf{F}_{\mathrm{net}}\,dt=\Delta\mathbf{p},
$$

valid for variable force and used in collisions.

Given $\mathbf{F}(\mathbf{r},\dot{\mathbf{r}},t)$ and initial conditions, $m\ddot{\mathbf{r}}=\mathbf{F}$ fixes the motion. The law is tested by measuring $a$ at fixed mass for several $F$, and at fixed $F$ for several $m$; plots of $a$ versus $F$ and $a$ versus $1/m$ are linear through the origin.

---

Previous: [2.4 Newton’s First Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-4/)

Next: [2.6 Gravitational Force](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-6/)
