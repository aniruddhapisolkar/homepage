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

**From sliding to rolling.** Launch a solid disk to the right at $v_0$ with no spin on a rough horizontal floor. Take clockwise spin as positive. The bottom slides right, so kinetic friction acts left. With $I=MR^2/2$, translation and rotation give

$$
v=v_0-\mu_kgt,\qquad R\omega=\frac{\mu_k MgR^2}{I}t=2\mu_kgt.
$$

Slip ends when $v-R\omega=0$, at $t=v_0/(3\mu_kg)$ and $v=2v_0/3$. Stop using kinetic friction there. With no other horizontal force or torque, rolling continues at constant speed.

On an accelerating surface, the no-slip condition relates accelerations relative to the surface, where the contact point is at rest.

## Practice questions

1. Can a round object released from rest at the top of a frictionless incline undergo rolling motion?

2. A cylindrical can of radius R is rolling across a horizontal surface without slipping. (a) After one complete revolution of the can, what is the distance that its center of mass has moved? (b) Would this distance be greater or smaller if slipping occurred?

3. A wheel is released from the top on an incline. Is the wheel most likely to slip if the incline is steep or gently sloped?

4. Which rolls down an inclined plane faster, a hollow cylinder or a solid sphere? Both have the same mass and radius.

5. A hollow sphere and a hollow cylinder of the same radius and mass roll up an incline without slipping and have the same initial center of mass velocity. Which object reaches a greater height before stopping?

6. What is the angular velocity of a 75.0-cm-diameter tire on an automobile traveling at 90.0 km/h?

7. A boy rides his bicycle 2.00 km. The wheels have radius 30.0 cm. What is the total angle the tires rotate through during his trip?

8. Formula One race cars have 66-cm-diameter tires. If a Formula One averages a speed of 300 km/h during a race, what is the angular displacement in revolutions of the wheels if the race car maintains this speed for 1.5 hours?

9. A marble rolls down an incline at 30° from rest. (a) What is its acceleration? (b) How far does it go in 3.0 s?

10. A solid cylinder of radius 10.0 cm rolls down an incline with slipping. The angle of the incline is 30°. The coefficient of kinetic friction on the surface is 0.400. What is the angular acceleration of the solid cylinder? What is the linear acceleration?

11. A bowling ball rolls up a ramp 0.5 m high without slipping to storage. It has an initial velocity of its center of mass of 3.0 m/s. (a) What is its velocity at the top of the ramp? (b) If the ramp is 1 m high does it make it to the top?

12. A 40.0-kg solid cylinder is rolling across a horizontal surface at a speed of 6.0 m/s. How much work is required to stop it?

13. A solid cylinder rolls up an incline at an angle of 20°. If it starts at the bottom with a speed of 10 m/s, how far up the incline does it travel?

14. A hollow cylinder that is rolling without slipping is given a velocity of 5.0 m/s and rolls up an incline to a vertical height of 1.0 m. If a hollow sphere of the same mass and radius is given the same initial velocity, how high vertically does it roll up the incline?

**Questions 15–20**  
A sphere with $I=2mR^2/5$ rolls without slipping from rest down a slope of angle $\theta$.

15. Derive center-of-mass acceleration.

16. Find the direction and magnitude of friction.

17. Determine minimum static friction coefficient.

18. Compare final speed with a sliding frictionless block after the same descent.

19. What fraction of kinetic energy is rotational?

20. Sketch the velocity vectors at the top, center and contact point.

*Questions 1–14 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 11](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/11%3A__Angular_Momentum/11.E%3A_Angular_Momentum_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [6.4 Conservation of Angular Momentum](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-6-4/)

Next: [6.6 Motion of Orbiting Satellites](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-6-6/)
