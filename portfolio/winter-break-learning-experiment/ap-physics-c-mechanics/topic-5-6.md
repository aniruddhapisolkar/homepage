---
title: "5.6 Newton’s Second Law in Rotational Form"
description: "Newton’s Second Law in Rotational Form in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 5](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-5/)

For a rigid body about a fixed axis,

$$
\tau_{\mathrm{net}}=I\alpha,
$$

the rotational analogue of $F=ma$. It holds for an axis fixed in an inertial frame, or through the center of mass with fixed direction; other moving axes need the general angular-momentum equation.

Signs follow the chosen positive rotation: net torque and angular acceleration share a sign. Since $I$ is axis-dependent, the same torque gives different $\alpha$ about different axes.

Only torques about the chosen axis enter; forces through the axis or parallel to $\mathbf{r}$ contribute none.

A **massive pulley** couples rotation and translation. For an Atwood machine with pulley inertia $I$ and radius $R$,

$$
m_2g-T_2=m_2a,\qquad T_1-m_1g=m_1a,\qquad (T_2-T_1)R=I\alpha,\qquad a=R\alpha,
$$

so

$$
a=\frac{(m_2-m_1)g}{m_1+m_2+I/R^2}.
$$

The pulley acts like an added mass of $I/R^2$ in the denominator. Setting its inertia to zero gives the massless-pulley result.

A body rolling without slipping down an incline has static friction providing the torque, giving

$$
a=\frac{g\sin\theta}{1+I/(MR^2)};
$$

larger rotational inertia accelerates more slowly.

The general law is

$$
\mathbf{\tau}_{\mathrm{net}}=\frac{d\mathbf{L}}{dt},
$$

reducing to $\tau=I\alpha$ for constant $I$ about a fixed axis.

Solve by choosing body and axis, drawing forces, computing torques, applying $\tau=I\alpha$, and using constraints between $\alpha$ and linear acceleration. The equation gives instantaneous $\alpha$; rotational kinematics apply only while $\alpha$ is constant.

Rotational inertia is measured by applying known torque through a string on a pulley and measuring $\alpha$; then $I=\tau/\alpha$.

Wind a string around an axle of radius $r$ and hang a mass $m$. Measure its downward acceleration $a$. Since $T=m(g-a)$, plotting $m(g-a)r$ against $a/r$ gives slope $I$ and a positive intercept for constant opposing axle friction. Using $mgr$ would overestimate the driving torque.

## Practice questions

1. If you were to stop a spinning wheel with a constant force, where on the wheel would you apply the force to produce the maximum negative acceleration?

2. A rod is pivoted about one end. Two forces $\vec{F}$ and $- \vec{F}$ are applied to it. Under what circumstances will the rod not rotate?

3. You have a grindstone (a disk) that is 90.0 kg, has a 0.340-m radius, and is turning at 90.0 rpm, and you press a steel axe against it with a radial force of 20.0 N. (a) Assuming the kinetic coefficient of friction between steel and stone is 0.20, calculate the angular acceleration of the grindstone. (b) How many turns will the stone make before coming to rest?

4. Suppose you exert a force of 180 N tangential to a 0.280-m-radius, 75.0-kg grindstone (a solid disk). (a)What torque is exerted? (b) What is the angular acceleration assuming negligible opposing friction? (c) What is the angular acceleration if there is an opposing frictional force of 20.0 N exerted 1.50 cm from the axis?

5. A flywheel (I = 50 kg • m$^{2}$) starting from rest acquires an angular velocity of 200.0 rad/s while subject to a constant torque from a motor for 5 s. (a) What is the angular acceleration of the flywheel? (b) What is the magnitude of the torque?

6. A constant torque is applied to a rigid body whose moment of inertia is 4.0 kg • m$^{2}$ around the axis of rotation. If the wheel starts from rest and attains an angular velocity of 20.0 rad/s in 10.0 s, what is the applied torque?

7. A torque of 50.0 N • m is applied to a grinding wheel (I = 20.0 kg • m$^{2}$) for 20 s. (a) If it starts from rest, what is the angular velocity of the grinding wheel after the torque is removed? (b) Through what angle does the wheel move through while the torque is applied?

8. A flywheel (I = 100.0 kg • m$^{2}$) rotating at 500.0 rev/ min is brought to rest by friction in 2.0 min. What is the frictional torque on the flywheel?

9. A uniform cylindrical grinding wheel of mass 50.0 kg and diameter 1.0 m is turned on by an electric motor. The friction in the bearings is negligible. (a) What torque must be applied to the wheel to bring it from rest to 120 rev/min in 20 revolutions? (b) A tool whose coefficient of kinetic friction with the wheel is 0.60 is pressed perpendicularly against the wheel with a force of 40.0 N. What torque must be supplied by the motor to keep the wheel rotating at a constant angular velocity?

10. Suppose when Earth was created, it was not rotating. However, after the application of a uniform torque after 6 days, it was rotating at 1 rev/day. (a) What was the angular acceleration during the 6 days? (b) What torque was applied to Earth during this period? (c) What force tangent to Earth at its equator would produce this torque?

**Questions 11–20**  
A hanging block of mass $m$ unwinds a light string from a fixed pulley of radius $R$ and inertia $I$ without slipping.

11. Write the rotational equation for the pulley.

12. Write the translational equation for the block.

13. Derive the downward acceleration.

14. Find string tension.

15. Check the limit as inertia approaches zero.

16. How does doubling radius at fixed inertia change acceleration?

17. Include a constant opposing bearing torque and derive the revised acceleration.

18. Determine the threshold mass for descent given a maximum static bearing torque.

19. Design a linear plot to measure inertia with several masses and negligible friction.

20. Predict how unaccounted friction biases the inertia inferred from one drop.

*Questions 1–10 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 10](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/10%3A_Fixed-Axis_Rotation__Introduction/10.E%3A_Fixed-Axis_Rotation_Introduction_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [5.5 Rotational Equilibrium and Newton’s First Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-5-5/)

Next: [6.1 Rotational Kinetic Energy](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-6-1/)
