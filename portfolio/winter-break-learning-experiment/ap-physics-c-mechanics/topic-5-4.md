---
title: "5.4 Rotational Inertia"
description: "Rotational Inertia in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 5](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-5/)

**Rotational inertia** measures resistance to angular acceleration about an axis:

$$
I=\sum_i m_ir_i^2=\int r^2\,dm,
$$

in $\mathrm{kg\cdot m^2}$, where $r$ is perpendicular distance from the axis. It depends on total mass, mass distribution, and the chosen axis; always specify the axis when reporting a value. Moving mass farther from the axis raises $I$ without changing total mass. $I_{\mathrm{cm}}$ denotes the value about a center-of-mass axis.

Common values:

- point mass at $r$: $I=mr^2$;
- rod length $L$ about center: $I=\frac{1}{12}ML^2$;
- rod about one end: $I=\frac13ML^2$;
- hoop radius $R$ about its axis: $I=MR^2$;
- solid disk or cylinder: $I=\frac12MR^2$;
- solid sphere about a diameter: $I=\frac25MR^2$;
- thin spherical shell: $I=\frac23MR^2$.

The **parallel-axis theorem**:

$$
I=I_{\mathrm{cm}}+Md^2,
$$

for a parallel axis distance $d$ from the center of mass; $I_{\mathrm{cm}}$ is the minimum. The added term is positive for any nonzero $d$.

For a composite body, add the parts' values about the same axis; holes subtract.

Examples: a uniform rod about its center, with $\lambda=M/L$,

$$
I=\int_{-L/2}^{L/2}x^2\lambda\,dx=\frac{1}{12}ML^2;
$$

for an axis perpendicular to a rod at $x=a$, replace $x^2$ by $(x-a)^2$. With variable density use $I_a=\int_0^L(x-a)^2\lambda(x)\,dx$.

**Coaxial rings.** Slice a uniform annulus of inner radius $b$ and outer radius $R$ into rings. Each has mass $2\pi\sigma r\,dr$, so

$$
I=2\pi\sigma\int_b^R r^3\,dr=\frac{\pi\sigma}{2}(R^4-b^4)=\frac M2(R^2+b^2).
$$

Here $M=\pi\sigma(R^2-b^2)$. Setting $b=0$ gives the disk. For a thin cylindrical shell every mass element lies at radius $R$, so $I=\int R^2\,dm=MR^2$, matching the thin-ring limit.

Rotational inertia is the rotational analogue of mass but axis-dependent. It can be measured from angular acceleration under known torque, or from a physical pendulum's period.

For a rod with $\lambda=cx$, rotating about its thin end, $I=\int_0^L x^2(cx)\,dx=cL^4/4$. Since $M=cL^2/2$, this becomes $ML^2/2$. More mass sits far from the axis than in a uniform rod, so the larger result makes sense.

---

Previous: [5.3 Torque](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-5-3/)

Next: [5.5 Rotational Equilibrium and Newton’s First Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-5-5/)
