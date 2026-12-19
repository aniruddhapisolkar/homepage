---
title: "1.2 Displacement, Velocity, and Acceleration"
description: "Displacement, Velocity, and Acceleration in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-1/)

A cart has $x(t)=t^3-3t$ in SI units. At $t=1$ s, $v=3t^2-3=0$ while $a=6t=6$ m/s². Just before that instant the cart moves left, and just afterward it moves right. A moment of rest can mark a reversal.

**Position** $\mathbf{r}$ is location relative to an origin. **Displacement** is

$$
\Delta\mathbf{r}=\mathbf{r}_f-\mathbf{r}_i,
$$

which depends only on the endpoints, not on the path. In one dimension it has a sign. **Path length** satisfies $s\ge|\Delta\mathbf{r}|$; the two are equal only for straight motion without reversal.

**Average velocity** is

$$
\mathbf{v}_{\mathrm{avg}}=\frac{\Delta\mathbf{r}}{\Delta t};
$$

average speed is $s/\Delta t$ and generally differs from $|\mathbf{v}_{\mathrm{avg}}|$.

**Instantaneous velocity** is

$$
\mathbf{v}=\frac{d\mathbf{r}}{dt},
$$

tangent to the path, with magnitude equal to speed. **Acceleration** is

$$
\mathbf{a}=\frac{d\mathbf{v}}{dt}=\frac{d^2\mathbf{r}}{dt^2}.
$$

Average acceleration points along $\Delta\mathbf{v}$ over the chosen interval; instantaneous acceleration is the limit of this average as the interval shrinks. Acceleration need not point along $\mathbf{v}$. Where velocity is nonzero, *deceleration* means that speed is decreasing, so $\mathbf{a}\cdot\mathbf{v}\lt0$.

For constant acceleration, with $v_0$ at $t=0$,

$$
v=v_0+at,\qquad \Delta x=v_0t+\tfrac12at^2,\qquad v^2=v_0^2+2a\Delta x,\qquad \Delta x=\tfrac12(v_0+v)t.
$$

Choose the equation that leaves out the quantity you do not know and do not need. Apply these forms one component at a time, using the same $t$ for all components. The first, second, and fourth equations also hold in vector form; the squared-speed equation is written here for one component.

For nonconstant acceleration,

$$
v(t)=v_0+\int_0^t a(t')\,dt',\qquad x(t)=x_0+\int_0^t v(t')\,dt',
$$

and, eliminating time,

$$
a=v\frac{dv}{dx},\qquad \int_{x_i}^{x_f}a\,dx=\tfrac12v_f^2-\tfrac12v_i^2.
$$

Free fall near a surface is constant $a_y=-g$ with $g=9.8\ \mathrm{m/s^2}$ when $+y$ is upward; air resistance makes acceleration nonconstant. A sign convention must be fixed before writing signed quantities; mixing conventions reverses results.

## Practice questions

1. Give an example in which there are clear distinctions among distance traveled, displacement, and magnitude of displacement. Identify each quantity in your example specifically.

2. Under what circumstances does distance traveled equal magnitude of displacement? What is the only case in which magnitude of displacement and displacement are exactly the same?

3. Bacteria move back and forth using their flagella (structures that look like little tails). Speeds of up to 50 $\mu$m/s (50 x 10$^{-6}$ m/s) have been observed. The total distance traveled by a bacterium is large for its size, whereas its displacement is small. Why is this?

4. Give an example of a device used to measure time and identify what change in that device indicates a change in time.

5. Does a car’s odometer measure distance traveled or displacement?

6. During a given time interval the average velocity of an object is zero. What can you say conclude about its displacement over the time interval?

7. A car is 2.0 km west of a traffic light at t = 0 and 5.0 km east of the light at t = 6.0 min. Assume the origin of the coordinate system is the light and the positive x direction is eastward. (a) What are the car’s position vectors at these two times? (b) What is the car’s displacement between 0 min and 6.0 min?

8. The Shanghai maglev train connects Longyang Road to Pudong International Airport, a distance of 30 km. The journey takes 8 minutes on average. What is the maglev train’s average velocity?

9. The position of a particle moving along the x-axis is given by x(t) = 4.0 − 2.0t m. (a) At what time does the particle cross the origin? (b) What is the displacement of the particle between t = 3.0 s and t = 6.0 s?

10. A cyclist rides 8.0 km east for 20 minutes, then he turns and heads west for 8 minutes and 3.2 km. Finally, he rides east for 16 km, which takes 40 minutes. (a) What is the final displacement of the cyclist? (b) What is his average velocity?

11. On February 15, 2013, a superbolide meteor (brighter than the Sun) entered Earth’s atmosphere over Chelyabinsk, Russia, and exploded at an altitude of 23.5 km. Eyewitnesses could feel the intense heat from the fireball, and the blast wave from the explosion blew out windows in buildings. The blast wave took approximately 2 minutes 30 seconds to reach ground level. (a) What was the average velocity of the blast wave? b) Compare this with the speed of sound, which is 343 m/s at sea level.

12. Does the speedometer of a car measure speed or velocity?

13. If you divide the total distance traveled on a car trip (as determined by the odometer) by the elapsed time of the trip, are you calculating average speed or magnitude of average velocity? Under what circumstances are these two quantities the same?

14. How are instantaneous velocity and instantaneous speed related to one another? How do they differ?

15. A woodchuck runs 20 m to the right in 5 s, then turns and runs 10 m to the left in 3 s. (a) What is the average velocity of the woodchuck? (b) What is its average speed?

16. Unreasonable results. A particle moves along the x-axis according to x(t) = 3t$^{3}$ + 5t . At what time is the velocity of the particle equal to zero? Is this reasonable?

17. Is it possible for speed to be constant while acceleration is not zero?

18. Is it possible for velocity to be constant while acceleration is not zero? Explain.

19. Give an example in which velocity is zero yet acceleration is not.

20. If a subway train is moving to the left (has a negative velocity) and then comes to a stop, what is the direction of its acceleration? Is the acceleration positive or negative?

*Questions 1–20 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 3](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/03%3A_Motion_Along_a_Straight_Line/3.E%3A_Motion_Along_a_Straight_Line_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [1.1 Scalars and Vectors](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-1-1/)

Next: [1.3 Representing Motion](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-1-3/)
