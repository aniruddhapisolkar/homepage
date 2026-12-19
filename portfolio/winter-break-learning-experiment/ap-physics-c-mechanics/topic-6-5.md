---
title: "6.5 Rolling"
description: "Rolling in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 6](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-6/)

Mark a tire with chalk and film it side-on. Over one full turn the center should advance $2\pi R$ if the tire rolls without slipping. A smaller advance indicates wheelspin. The contact point can have zero instantaneous velocity while accelerating toward the hub.

A body **rolls without slipping** when the point touching the surface is instantaneously at rest relative to that surface. On a stationary surface,

$$
v_{\mathrm{cm}}=R\omega,\qquad a_{\mathrm{cm}}=R\alpha.
$$

Any point's velocity is the center-of-mass velocity plus its velocity relative to the center: the top moves at $2v_{\mathrm{cm}}$, the bottom at zero, front and back at $\sqrt2v_{\mathrm{cm}}$.

![Wheel rolling without slipping, with its top moving twice as fast as its center and its contact point at rest](/homepage/static/images/physics-c/mechanics/6.5-rolling.svg)

Total kinetic energy is

$$
K=\tfrac12Mv_{\mathrm{cm}}^2+\tfrac12I_{\mathrm{cm}}\omega^2=\tfrac12Mv_{\mathrm{cm}}^2\left(1+\frac{I_{\mathrm{cm}}}{MR^2}\right).
$$

A hoop stores more energy in rotation than a disk at the same translational speed.

Rolling down an incline without slipping, static friction acts up the slope and provides torque:

$$
Mg\sin\theta-f=Ma,\qquad fR=I_{\mathrm{cm}}\alpha,\qquad a=R\alpha,
$$

so

$$
a=\frac{g\sin\theta}{1+I_{\mathrm{cm}}/(MR^2)},
$$

independent of mass and radius. A solid sphere accelerates fastest, then a disk, then a hoop.

The required friction is

$$
f=\frac{I_{\mathrm{cm}}}{MR^2}\frac{Mg\sin\theta}{1+I_{\mathrm{cm}}/(MR^2)},
$$

and rolling is possible only if $f\le\mu_sMg\cos\theta$:

$$
\mu_s\ge\tan\theta\,\frac{I_{\mathrm{cm}}}{MR^2+I_{\mathrm{cm}}}.
$$

With too little friction or too steep a slope, the body slips.

Because the contact point is at rest, static friction does no work and mechanical energy is conserved: potential energy becomes translational plus rotational kinetic energy.

If $v_{\mathrm{cm}}\ne R\omega$ on a stationary surface, the contact point slips. Kinetic friction acts and mechanical energy is dissipated. A spinning body released on a horizontal surface can slip before friction brings it to rolling. Use conservation of angular momentum about a point on the contact plane and the final no-slip condition to find its final speed.

A driven wheel has friction forward; an undriven accelerating wheel has friction backward.

On an accelerating surface, the no-slip condition relates accelerations relative to the surface, where the contact point is at rest.

---

Previous: [6.4 Conservation of Angular Momentum](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-6-4/)

Next: [6.6 Motion of Orbiting Satellites](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-6-6/)
