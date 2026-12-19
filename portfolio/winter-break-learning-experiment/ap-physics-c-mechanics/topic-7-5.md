---
title: "7.5 Simple and Physical Pendulums"
description: "Simple and Physical Pendulums in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 7](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-7/)

A **simple pendulum** is a point mass on a massless string of length $L$. Its restoring tangential force is

$$
F_t=-mg\sin\theta,
$$

so

$$
mL\frac{d^2\theta}{dt^2}=-mg\sin\theta,\qquad \frac{d^2\theta}{dt^2}=-\frac{g}{L}\sin\theta.
$$

For small $\theta$, $\sin\theta\approx\theta$:

$$
\frac{d^2\theta}{dt^2}=-\frac{g}{L}\theta,\qquad \omega=\sqrt{\frac{g}{L}},\qquad T=2\pi\sqrt{\frac{L}{g}}.
$$

The period depends on length and local $g$, but not on mass. At small amplitudes, it is also approximately independent of amplitude.

The approximation is accurate to about 1 percent below roughly $20^\circ$; at large amplitude motion is periodic but not simple harmonic, and the period increases with amplitude.

$L$ runs from pivot to the bob's center of mass. A finite bob differs slightly from a point mass at the same string length.

A **physical pendulum** pivoted about a horizontal axis not through its center of mass obeys

$$
I\frac{d^2\theta}{dt^2}=-mgd\sin\theta,\qquad T=2\pi\sqrt{\frac{I}{mgd}},
$$

with $I$ about the pivot and $d$ to the center of mass; it reduces to the simple pendulum when $I=mL^2$, $d=L$.

The **center of oscillation** $L_{\mathrm{eq}}=I/(md)$ is the simple-pendulum length with the same period. A rod pivoted at one end has $I=\frac13ML^2$, $d=L/2$, so $L_{\mathrm{eq}}=2L/3$.

A **torsion pendulum** with restoring torque $-\kappa\theta$ has

$$
T=2\pi\sqrt{\frac{I}{\kappa}},
$$

independent of gravity, and measures small torques or rotational inertia.

A pendulum measures $g$:

$$
g=\frac{4\pi^2L}{T^2}
$$

for a simple pendulum, or $g=4\pi^2I/(mdT^2)$ for a physical one, using small amplitude and length to the center of mass.

In an accelerating frame, $T=2\pi\sqrt{L/g_{\mathrm{eff}}}$, where $g_{\mathrm{eff}}$ combines gravity and frame acceleration; in free fall there is no restoring force.

A pendulum clock's period depends on length, so thermal expansion changes its rate.

Measure several pendulum lengths from pivot to bob center. Keep the release angle small, time multiple swings, and plot $T^2$ against $L$. The fitted slope $s$ gives $g=4\pi^2/s$. A fixed length offset changes the intercept. Timing more swings reduces the fractional effect of reaction time.

## Practice questions

1. Find the ratio of the new/old periods of a pendulum if the pendulum were transported from Earth to the Moon, where the acceleration due to gravity is 1.63 m/s$^{2}$.

2. At what rate will a pendulum clock run on the Moon, where the acceleration due to gravity is 1.63 m/s$^{2}$, if it keeps time accurately on Earth? That is, find the time (in hours) it takes the clock’s hour hand to make one revolution on the Moon.

3. If a pendulum-driven clock gains 5.00 s/day, what fractional change in pendulum length must be made for it to keep perfect time?

4. Assume that a pendulum used to drive a grandfather clock has a length L$_{0}$ = 1.00 m and a mass M at temperature T = 20.00°C. It can be modeled as a physical pendulum as a rod oscillating around one end. By what percentage will the period change if the temperature increases by 10°C? Assume the length of the rod changes linearly with temperature, where L = L$_{0}$ (1 + $\alpha \Delta$T) and the rod is made of brass ($\alpha$ = 18 x 10$^{-6}$ °C$^{-1}$).

5. What is the length of a pendulum that has a period of 0.500 s?

6. Some people think a pendulum with a period of 1.00 s can be driven with “mental energy” or psycho kinetically, because its period is the same as an average heartbeat. True or not, what is the length of such a pendulum?

7. What is the period of a 1.00-m-long pendulum?

8. The pendulum on a cuckoo clock is 5.00-cm long. What is its frequency?

9. (a) A pendulum that has a period of 3.00000 s and that is located where the acceleration due to gravity is 9.79 m/s$^{2}$ is moved to a location where the acceleration due to gravity is 9.82 m/s$^{2}$. What is its new period? (b) Explain why so many digits are needed in the value for the period, based on the relation between the period and the acceleration due to gravity.

10. A pendulum with a period of 2.00000 s in one location (g = 9.80m/s$^{2}$) is moved to a new location where the period is now 1.99796 s. What is the acceleration due to gravity at its new location?

11. (a) What is the effect on the period of a pendulum if you double its length? (b) What is the effect on the period of a pendulum if you decrease its length by 5.00%?

**Questions 12–20**  
A uniform rod of length $L$ swings about a horizontal pivot distance $d$ from its center, perpendicular to the rod.

12. Write the exact torque equation.

13. Derive the small-angle period.

14. Find the equivalent simple pendulum length.

15. Evaluate the period for an end pivot.

16. What happens as the pivot approaches the center?

17. Find the offset that minimizes period.

18. Compare periods for equal offsets on opposite sides.

19. How could measured periods determine local gravity?

20. Predict the sign of the error in inferred gravity if large swings lengthen the measured period.

*Questions 1–11 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 15](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/15%3A_Oscillations/15.E%3A_Oscillations_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [7.4 Energy of Simple Harmonic Oscillators](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-7-4/)
