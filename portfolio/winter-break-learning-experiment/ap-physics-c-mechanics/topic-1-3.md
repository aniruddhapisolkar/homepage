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

## Practice questions

1. An object has a position function x(t) = 5t m. (a) What is the velocity as a function of time? (b) Graph the position function and the velocity function.

2. When given the acceleration function, what additional information is needed to find the velocity function and position function?

3. The acceleration of a particle varies with time according to the equation a(t) = pt$^{2}$ − qt$^{3}$. Initially, the velocity and position are zero. (a) What is the velocity as a function of time? (b) What is the position as a function of time?

4. Between t = 0 and t = t$_{0}$, a rocket moves straight upward with an acceleration given by a(t) = A − Bt$^{1/2}$, where A and B are constants. (a) If x is in meters and t is in seconds, what are the units of A and B? (b) If the rocket starts from rest, how does the velocity vary between t = 0 and t = t$_{0}$? (c) If its initial position is zero, what is the rocket’s position as a function of time during this same time interval?

5. The velocity of a particle moving along the x-axis varies with time according to v(t) = A + Bt$^{-1}$, where A = 2 m/s, B = 0.25 m, and 1.0 s ≤ t ≤ 8.0 s. Determine the acceleration and position of the particle at t = 2.0 s and t = 5.0 s. Assume that x(t = 1 s) = 0.

6. A particle at rest leaves the origin with its velocity increasing with time according to v(t) = 3.2t m/s. At 5.0 s, the particle’s velocity starts decreasing according to [16.0 – 1.5(t – 5.0)] m/s. This decrease continues until t = 11.0 s, after which the particle’s velocity remains constant at 7.0 m/s. (a) What is the acceleration of the particle as a function of time? (b) What is the position of the particle at t = 2.0 s, t = 7.0 s, and t = 12.0 s?

**Questions 7–14**  
A cart has $x(t)=2t^3-9t^2+12t$ in SI units for the first four seconds.

7. Sketch position against time, marking horizontal tangents.

8. At what times does the cart reverse direction?

9. Sketch velocity against time and label its vertex.

10. Determine the signed area under the velocity curve.

11. How far does the cart travel?

12. When does the cart move left while speeding up?

13. Find the average acceleration between the two reversals.

14. Draw a motion diagram at half-second intervals.

**Questions 15–20**  
A runner starts at $x=-4$ m. Her velocity increases linearly from $-2$ to $6$ m/s in four seconds, then stays constant for two seconds.

15. Sketch the velocity graph.

16. Draw the corresponding acceleration graph.

17. Find the minimum position.

18. When does she cross the origin?

19. How would a second runner moving at her average velocity appear on the position graph if both start together?

20. Sketch speed against time and interpret the area.

*Questions 1–6 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 3](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/03%3A_Motion_Along_a_Straight_Line/3.E%3A_Motion_Along_a_Straight_Line_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [1.2 Displacement, Velocity, and Acceleration](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-1-2/)

Next: [1.4 Reference Frames and Relative Motion](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-1-4/)
