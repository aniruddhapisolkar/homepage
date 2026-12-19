---
title: "1.3 Representing Motion"
description: "Representing Motion in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-1/)

Draw a straight velocity graph from $(0,4)$ to $(3,-2)$ in SI units. It crosses zero at 2 s. The two triangles give $+4$ m and $-1$ m, so the cart travels 5 m and finishes 3 m ahead. Its position graph bends downward throughout, even while position increases.

Motion is represented by position, velocity, and acceleration graphs, motion diagrams, and equations; translating between them is a calculation.

On a position–time graph, secant slope is average velocity and tangent slope is

$$
v=\frac{dx}{dt}.
$$

Zero slope means zero velocity; sign gives direction. On a velocity–time graph, tangent slope is

$$
a=\frac{dv}{dt},
$$

and signed area is displacement,

$$
\Delta x=\int_{t_i}^{t_f}v\,dt.
$$

Count area above the axis as positive and area below it as negative. To find path length instead of displacement, use $\int|v|\,dt$: add the magnitudes of the regions on both sides of the axis.

![Velocity versus time, with the signed area between two times shaded to represent displacement](/homepage/static/images/physics-c/mechanics/1.3-velocity-graph.svg)

On an acceleration–time graph, signed area is $\Delta v=\int a\,dt$. Its slope is the rate of change of acceleration, called jerk.

Position–time curvature gives the sign of acceleration. A zero-curvature point has zero acceleration, not necessarily zero velocity. A velocity–time zero crossing is a direction reversal: the object is momentarily at rest, position is extremal, acceleration generally is not zero.

Constant acceleration gives a parabolic $x(t)$, straight $v(t)$, and horizontal $a(t)$; constant velocity gives straight $x(t)$, horizontal $v(t)$, and $a=0$.

From rest under constant acceleration, successive equal-time position increments are in ratio $1:3:5:7:\dots$; constant speed gives equally spaced dots.

Graphs plot data, not arbitrary smooth curves: a fitted curve asserts a model, whose slope and area carry the interpretation. A position–time graph shows how one position coordinate changes in time, not the object's spatial path. Even for vertical motion, the horizontal axis of the graph represents time rather than horizontal position.

Video frames or a spark timer give successive positions; average velocities over shrinking intervals approach the tangent velocity. Fitting and differentiating $x(t)$ gives $v(t)$ and $a(t)$.

---

Previous: [1.2 Displacement, Velocity, and Acceleration](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-1-2/)

Next: [1.4 Reference Frames and Relative Motion](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-1-4/)
