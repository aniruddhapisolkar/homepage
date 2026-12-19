---
title: "2.10 Circular Motion"
description: "Circular Motion in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-2/)

A car rounds a flat bend. Static friction supplies the entire horizontal force, so $mv^2/r\le\mu_s mg$. The largest speed without skidding is $\sqrt{\mu_s gr}$. Doubling speed demands four times the friction at the same radius.

Circular motion requires an inward radial component of the net force:

$$
F_{\mathrm{net,r}}=\frac{mv^2}{r}=m\omega^2r.
$$

Tension, gravity, the normal force, friction, or a combination of these forces supplies the required inward component. Do not draw a separate centripetal force on the free-body diagram.

![Object on a circle with velocity tangent to its path and centripetal acceleration inward](/homepage/static/images/physics-c/mechanics/2.10-circular-motion.svg)

An inertial observer adds no fictitious outward force. An object tends to move straight; the inward force deflects it. A passenger feels pushed outward because the car accelerates inward while the passenger's inertia carries them outward.

A **conical pendulum** with string length $L$ at angle $\theta$ has $r=L\sin\theta$ and

$$
T\cos\theta=mg,\qquad T\sin\theta=\frac{mv^2}{r},
$$

so $v^2=gr\tan\theta$ and $T=mg/\cos\theta$.

A frictionless **banked curve** satisfies

$$
N\cos\theta=mg,\qquad N\sin\theta=\frac{mv^2}{r},\qquad \tan\theta=\frac{v^2}{rg}.
$$

At the design speed no friction is needed; faster motion needs friction down the bank, slower motion up it.

In a vertical circle, at the top

$$
N+mg=\frac{mv^2}{r},
$$

at the bottom

$$
N-mg=\frac{mv^2}{r}.
$$

The minimum speed at the top occurs when the string tension reaches zero or when the inward-pushing track loses contact at $N=0$:

$$
v_{\min}=\sqrt{gr};
$$

below it the object leaves the path.

For nonuniform circular motion, the tangential force changes speed:

$$
F_{\mathrm{net,t}}=m\frac{dv}{dt},
$$

while the radial force changes direction. The components are independent.

Circular motion requires the radial net force to equal $mv^2/r$ exactly; zero tangential net force keeps speed constant. The complete net force points toward the center only when its tangential component is zero. In nonuniform circular motion, the radial component still points toward the center even though the total force does not.

A satellite in circular orbit has gravity as the centripetal force:

$$
\frac{GMm}{r^2}=\frac{mv^2}{r}\ \Rightarrow\ v=\sqrt{\frac{GM}{r}},\qquad T=2\pi\sqrt{\frac{r^3}{GM}},\qquad T^2\propto r^3.
$$

This is Kepler's third law for circular orbits; the constant depends only on the central mass.

Solve by choosing a radial axis toward the center, summing radial force components, and setting the sum equal to $mv^2/r$.

---

Previous: [2.9 Resistive Forces](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-9/)

Next: [3.1 Translational Kinetic Energy](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-3-1/)
