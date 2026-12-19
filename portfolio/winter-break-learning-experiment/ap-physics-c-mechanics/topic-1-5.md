---
title: "1.5 Motion in Two or Three Dimensions"
description: "Motion in Two or Three Dimensions in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-1/)

A ball leaves a table horizontally at speed $u$. A second ball drops from rest beside it. Both fall through $h=gt^2/2$, so both land at $t=\sqrt{2h/g}$. The first travels $u\sqrt{2h/g}$ horizontally. Doubling the table height multiplies its range by $\sqrt2$.

In two or three dimensions,

$$
\mathbf{r}=x\hat{x}+y\hat{y}+z\hat{z},\qquad \mathbf{v}=\frac{d\mathbf{r}}{dt},\qquad \mathbf{a}=\frac{d\mathbf{v}}{dt},
$$

with each component evolving independently under its own acceleration. Velocity is tangent to the path; acceleration need not be.

Along the path,

$$
a_t=\frac{dv}{dt},\qquad a_n=\frac{v^2}{\rho},
$$

where $\rho$ is the radius of curvature. The tangential component changes speed, the normal component changes direction. Straight motion has $a_n=0$; uniform circular motion has $a_t=0$.

In the ideal **projectile motion** model, acceleration is constant at $\mathbf{a}=-g\hat{y}$ and has no horizontal component. Take the launch point as the origin and measure $\theta$ from the positive horizontal axis. For launch speed $v_0$,

$$
x=v_0\cos\theta\,t,\qquad y=v_0\sin\theta\,t-\tfrac12gt^2,
$$

$$
v_x=v_0\cos\theta,\qquad v_y=v_0\sin\theta-gt.
$$

Horizontal velocity is constant; vertical motion is free fall. The time of flight is set by the vertical motion alone.

Eliminating $t$,

$$
y=x\tan\theta-\frac{gx^2}{2v_0^2\cos^2\theta},
$$

a parabola while $g$ is constant and drag is negligible.

![Parabolic projectile path showing maximum height and the horizontal and vertical velocity components](/homepage/static/images/physics-c/mechanics/1.5-projectile.svg)

For equal launch and landing heights,

$$
T=\frac{2v_0\sin\theta}{g},\qquad H=\frac{v_0^2\sin^2\theta}{2g},\qquad R=\frac{v_0^2\sin2\theta}{g}.
$$

Range is maximal at $45^\circ$ and equal for $\theta$ and $90^\circ-\theta$; unequal heights require solving $y(t)=y_{\mathrm{land}}$. At the top $v_y=0$ but $\mathbf{a}=-g\hat{y}$; speed there is $v_0\cos\theta$.

**Uniform circular motion** has constant speed and centripetal acceleration

$$
a_c=\frac{v^2}{r}=\omega^2r,\qquad \omega=\frac{v}{r},\qquad T=\frac{2\pi}{\omega}.
$$

Nonuniform circular motion has both $a_t=dv/dt$ and $a_n=v^2/r$, with total $a=\sqrt{a_t^2+a_n^2}$.

Relative motion in two dimensions adds velocities componentwise. Any constant-acceleration problem separates into one-dimensional problems sharing one time.

## Practice questions

1. Answer the following questions for projectile motion on level ground assuming negligible air resistance, with the initial angle being neither 0° nor 90° : (a) Is the velocity ever zero? (b) When is the velocity a minimum? A maximum? (c) Can the velocity ever be the same as the initial velocity at a time other than at t = 0? (d) Can the speed ever be the same as the initial speed at a time other than at t = 0?

2. Answer the following questions for projectile motion on level ground assuming negligible air resistance, with the initial angle being neither 0° nor 90° : (a) Is the acceleration ever zero? (b) Is the vector $\vec{v}$ ever parallel or antiparallel to the vector $\vec{a}$? (c) Is the vector $\vec{v}$ ever perpendicular to the vector $\vec{a}$? If so, where is this located?

3. A dime is placed at the edge of a table so it hangs over slightly. A quarter is slid horizontally on the table surface perpendicular to the edge and hits the dime head on. Which coin hits the ground first?

4. A bullet is shot horizontally from shoulder height (1.5 m) with and initial speed 200 m/s. (a) How much time elapses before the bullet hits the ground? (b) How far does the bullet travel horizontally?

5. A marble rolls off a tabletop 1.0 m high and hits the floor at a point 3.0 m away from the table’s edge in the horizontal direction. (a) How long is the marble in the air? (b) What is the speed of the marble when it leaves the table’s edge? (c) What is its speed when it hits the floor?

6. A fastball pitcher can throw a baseball at a speed of 40 m/s (90 mi/h). (a) Assuming the pitcher can release the ball 16.7 m from home plate so the ball is moving horizontally, how long does it take the ball to reach home plate? (b) How far does the ball drop between the pitcher’s hand and home plate?

7. A projectile is launched at an angle of 30° and lands 20 s later at the same height as it was launched. (a) What is the initial speed of the projectile? (b) What is the maximum altitude? (c) What is the range? (d) Calculate the displacement from the point of launch to the position on its trajectory at 15 s.

8. A basketball player shoots toward a basket 6.1 m away and 3.0 m above the floor. If the ball is released 1.8 m above the floor at an angle of 60° above the horizontal, what must the initial speed be if it were to go through the basket?

9. At a particular instant, a hot air balloon is 100 m in the air and descending at a constant speed of 2.0 m/s. At this exact instant, a girl throws a ball horizontally, relative to herself, with an initial speed of 20 m/s. When she lands, where will she find the ball? Ignore air resistance.

10. A man on a motorcycle traveling at a uniform speed of 10 m/s throws an empty can straight upward relative to himself with an initial speed of 3.0 m/s. Find the equation of the trajectory as seen by a police officer on the side of the road. Assume the initial position of the can is the point where it is thrown. Ignore air resistance.

11. An athlete can jump a distance of 8.0 m in the broad jump. What is the maximum distance the athlete can jump on the Moon, where the gravitational acceleration is onesixth that of Earth?

12. The maximum horizontal distance a boy can throw a ball is 50 m. Assume he can throw with the same initial speed at all angles. How high does he throw the ball when he throws it straight upward?

13. A rock is thrown off a cliff at an angle of 53° with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. (a) How high above the edge of the cliff does the rock rise? (b) How far has it moved horizontally when it is at maximum altitude? (c) How long after the release does it hit the ground? (d) What is the range of the rock? (e) What are the horizontal and vertical positions of the rock relative to the edge of the cliff at t = 2.0 s, t = 4.0 s, and t = 6.0 s?

14. An astronaut on Mars kicks a soccer ball at an angle of 45° with an initial velocity of 15 m/s. If the acceleration of gravity on Mars is 3.7 m/s, (a) what is the range of the soccer kick on a flat surface? (b) What would be the range of the same kick on the Moon, where gravity is one-sixth that of Earth?

15. Mike Powell holds the record for the long jump of 8.95 m, established in 1991. If he left the ground at an angle of 15°, what was his initial speed?

16. MIT’s robot cheetah can jump over obstacles 46 cm high and has speed of 12.0 km/h. (a) If the robot launches itself at an angle of 60° at this speed, what is its maximum height? (b) What would the launch angle have to be to reach a height of 46 cm?

17. Drew Brees of the New Orleans Saints can throw a football 23.0 m/s (50 mph). If he angles the throw at 10° from the horizontal, what distance does it go if it is to be caught at the same elevation as it was thrown?

18. The Lunar Roving Vehicle used in NASA’s late Apollo missions reached an unofficial lunar land speed of 5.0 m/s by astronaut Eugene Cernan. If the rover was moving at this speed on a flat lunar surface and hit a small bump that projected it off the surface at an angle of 20°, how long would it be “airborne” on the Moon?

19. A soccer goal is 2.44 m high. A player kicks the ball at a distance 10 m from the goal at an angle of 25°. What is the initial speed of the soccer ball?

20. Olympus Mons on Mars is the largest volcano in the solar system, at a height of 25 km and with a radius of 312 km. If you are standing on the summit, with what initial velocity would you have to fire a projectile from a cannon horizontally to clear the volcano and land on the surface of Mars? Note that Mars has an acceleration of gravity of 3.7 m/s$^{2}$.

*Questions 1–20 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 4](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/04%3A_Motion_in_Two_and_Three_Dimensions/4.E%3A_Motion_in_Two_and_Three_Dimensions_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [1.4 Reference Frames and Relative Motion](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-1-4/)

Next: [2.1 Systems and Center of Mass](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-1/)
