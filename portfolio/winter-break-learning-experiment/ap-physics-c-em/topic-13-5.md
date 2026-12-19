---
title: "13.5 Circuits with Resistors and Inductors (LR Circuits)"
description: "Circuits with Resistors and Inductors (LR Circuits) in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 13](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-13/)

A series **LR circuit** with emf $\varepsilon$, resistor $R$, inductor $L$ obeys

$$
\varepsilon-IR-L\frac{dI}{dt}=0.
$$

If the current starts at zero, $I(0)=0$, the solution is

$$
I(t)=\frac{\varepsilon}{R}\left(1-e^{-Rt/L}\right),
$$

rising from zero toward $\varepsilon/R$.

$$
\tau=\frac{L}{R}.
$$

At $t=\tau$, $I$ is $63.2$ percent of final; after several $\tau$ it is effectively steady.

The inductor voltage is

$$
\Delta V_L=L\frac{dI}{dt}=\varepsilon e^{-Rt/L}.
$$

At $t=0$, the inductor takes all the emf and $I=0$: it acts as an open circuit. As $t\gg\tau$, $dI/dt\to0$, $\Delta V_L\to0$, and it acts as an ideal wire; the resistor alone sets the steady current.

With the battery removed and the inductor across $R$,

$$
I=I_0e^{-Rt/L},
$$

falling to $37$ percent at $t=\tau$. The inductor drives current in the original direction, dissipating $\frac12LI_0^2$ in $R$.

Opening the switch makes $dI/dt$ large, so $L\,dI/dt$ can be very large and spark; this is the ignition-coil principle. The discharge path determines the voltage immediately after switching.

Inductor current cannot jump: a discontinuity would make $dI/dt$ and the emf infinite. Current is continuous; inductor voltage is not.

![Current versus time in an LR circuit after the switch closes, rising exponentially toward ε/R with the time constant marked](/homepage/static/images/physics-c/electromagnetism/13.5-lr-curve.svg)

The first-order linear equation gives the exponential; initial current, final current, and $\tau$ fix the response.

After switching, find the resistance seen by the inductor with ideal voltage sources replaced by wires. For a single inductor, $I(t)=I_f+(I_0-I_f)e^{-R_\mathrm{eq}t/L}$. The initial slope is $(I_f-I_0)/\tau$, so the tangent at zero meets the final horizontal level at $t=\tau$. A different discharge path can change this time.

---

Previous: [13.4 Inductance](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-4/)

Next: [13.6 Circuits with Capacitors and Inductors (LC Circuits)](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-13-6/)
