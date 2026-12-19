---
title: "5.1 Rotational Kinematics"
description: "Rotational Kinematics in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 5](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-5/)

A wheel has $\omega(t)=6-2t$ in SI units. From 0 to 4 s the signed area is $9-1=8$ rad. The wheel turns through 10 rad in total because it reverses at 3 s. The slope stays at $-2$ rad/s² throughout.

**Angular position** $\theta$ specifies orientation about an axis in radians; one revolution is $2\pi$. Choose a zero orientation and a positive rotation direction. Counterclockwise is the usual positive direction.

**Angular velocity** and **angular acceleration** are

$$
\omega=\frac{d\theta}{dt},\qquad \alpha=\frac{d\omega}{dt}=\frac{d^2\theta}{dt^2},
$$

in $\mathrm{rad/s}$ and $\mathrm{rad/s^2}$. Average angular velocity is $\omega_{\mathrm{avg}}=\Delta\theta/\Delta t$.

For constant $\alpha$,

$$
\omega=\omega_0+\alpha t,\qquad \Delta\theta=\omega_0t+\tfrac12\alpha t^2,
$$

$$
\omega^2=\omega_0^2+2\alpha\Delta\theta,\qquad \Delta\theta=\tfrac12(\omega_0+\omega)t.
$$

Angular displacement is $\Delta\theta=\theta_f-\theta_i$, signed like $\omega$. For constant $\alpha$, these equations are the rotational analogues of the linear kinematic equations, and each is selected by which quantity it omits.

For nonconstant $\alpha$,

$$
\omega(t)=\omega_0+\int_0^t\alpha(t')\,dt',\qquad \theta(t)=\theta_0+\int_0^t\omega(t')\,dt'.
$$

The sign of $\omega$ gives rotation sense; $\alpha$ has the same sign as $\omega$ when angular speed increases and the opposite sign when it decreases. Positive $\alpha$ with negative $\omega$ means slowing.

A rigid body has one $\omega$ and one $\alpha$ about a common axis; every point sweeps the same angle in the same time, while linear quantities differ by point.

For a fixed axis, $\mathbf{\omega}$ lies along it by the right-hand rule, so only the signed component matters.

Finite rotations about different axes do not commute and are not vectors; infinitesimal rotations and angular velocities are.

The radian is dimensionless. For $\alpha=0$, $\omega$ is constant and $\Delta\theta=\omega t$.

## Practice questions

1. A clock is mounted on the wall. As you look at it, what is the direction of the angular velocity vector of the second hand?

2. What is the value of the angular acceleration of the second hand of the clock on the wall?

3. A baseball bat is swung. Do all points on the bat have the same angular velocity? The same tangential speed?

4. The blades of a blender on a counter are rotating clockwise as you look into it from the top. If the blender is put to a greater speed what direction is the angular acceleration of the blades?

5. Calculate the angular velocity of Earth.

6. A track star runs a 400-m race on a 400-m circular track in 45 s. What is his angular velocity assuming a constant speed?

7. A particle moves 3.0 m along a circle of radius 1.5 m. (a) Through what angle does it rotate? (b) If the particle makes this trip in 1.0 s at a constant speed, what is its angular velocity? (c) What is its acceleration?

8. A compact disc rotates at 500 rev/min. If the diameter of the disc is 120 mm, (a) what is the tangential speed of a point at the edge of the disc? (b) At a point halfway to the center of the disc?

9. Unreasonable results. The propeller of an aircraft is spinning at 10 rev/s when the pilot shuts off the engine. The propeller reduces its angular velocity at a constant 2.0 rad/s$^{2}$ for a time period of 40 s. What is the rotation rate of the propeller in 40 s? Is this a reasonable situation?

10. A gyroscope slows from an initial rate of 32.0 rad/s at a rate of 0.700 rad/s$^{2}$. How long does it take to come to rest?

11. On takeoff, the propellers on a UAV (unmanned aerial vehicle) increase their angular velocity for 3.0 s from rest at a rate of $\omega$ = (25.0t) rad/s where t is measured in seconds. (a) What is the instantaneous angular velocity of the propellers at t = 2.0 s? (b) What is the angular acceleration?

12. If a rigid body has a constant angular acceleration, what is the functional form of the angular velocity in terms of the time variable?

13. If a rigid body has a constant angular acceleration, what is the functional form of the angular position?

14. If the angular acceleration of a rigid body is zero, what is the functional form of the angular velocity?

15. A massless tether with a masses tied to both ends rotates about a fixed axis through the center. Can the total acceleration of the tether/mass combination be zero if the angular velocity is constant?

16. A wheel has a constant angular acceleration of 5.0 rad/s$^{2}$. Starting from rest, it turns through 300 rad. (a) What is its final angular velocity? (b) How much time elapses while it turns through the 300 radians?

17. During a 6.0-s time interval, a flywheel with a constant angular acceleration turns through 500 radians that acquire an angular velocity of 100 rad/s. (a) What is the angular velocity at the beginning of the 6.0 s? (b) What is the angular acceleration of the flywheel?

18. The angular velocity of a rotating rigid body increases from 500 to 1500 rev/min in 120 s. (a) What is the angular acceleration of the body? (b) Through what angle does it turn in this 120 s?

19. A flywheel slows from 600 to 400 rev/min while rotating through 40 revolutions. (a) What is the angular acceleration of the flywheel? (b) How much time elapses during the 40 revolutions?

20. A wheel 1.0 m in radius rotates with an angular acceleration of 4.0 rad/s$^{2}$. (a) If the wheel’s initial angular velocity is 2.0 rad/s, what is its angular velocity after 10 s? (b) Through what angle does it rotate in the 10-s interval? (c) What are the tangential speed and acceleration of a point on the rim of the wheel at the end of the 10-s interval?

*Questions 1–20 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 10](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/10%3A_Fixed-Axis_Rotation__Introduction/10.E%3A_Fixed-Axis_Rotation_Introduction_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [4.4 Elastic and Inelastic Collisions](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-4-4/)

Next: [5.2 Connecting Linear and Rotational Motion](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-5-2/)
