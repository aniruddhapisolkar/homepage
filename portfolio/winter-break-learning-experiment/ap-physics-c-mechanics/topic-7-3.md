---
title: "7.3 Representing and Analyzing SHM"
description: "Representing and Analyzing SHM in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 7](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-7/)

Start at $x=A$ and follow one quarter cycle. Position falls to zero, velocity becomes most negative, and acceleration rises from $-\omega^2A$ to zero. Use the slope of each graph to check the next one.

For $x=A\cos(\omega t+\varphi)$,

$$
v=-A\omega\sin(\omega t+\varphi),\qquad a=-A\omega^2\cos(\omega t+\varphi).
$$

Velocity leads displacement by $90^\circ$; acceleration is opposite displacement ($180^\circ$). At maximum displacement, velocity is zero and acceleration is maximal opposite it.

The three graphs share period $T$; amplitudes are in ratio $A:A\omega:A\omega^2$. Shifting the velocity graph right by $T/4$ delays it to match the phase of displacement. Shifting the acceleration graph by $T/2$ aligns its phase with displacement.

![Aligned harmonic motion graphs showing velocity zero and acceleration opposite displacement at the displacement extremes](/homepage/static/images/physics-c/mechanics/7.3-shm-graphs.svg)

The **reference circle** represents SHM as the projection of uniform circular motion of radius $A$ and angular speed $\omega$.

Given $x_0,v_0$,

$$
A=\sqrt{x_0^2+\frac{v_0^2}{\omega^2}},\qquad \tan\varphi=-\frac{v_0}{\omega x_0},
$$

with the quadrant chosen to satisfy both $x_0=A\cos\varphi$ and $v_0=-A\omega\sin\varphi$.

Released from rest at $x_0$: $A=|x_0|$, $\varphi=0$ or $\pi$. Passing equilibrium at $v_0$: $A=|v_0|/\omega$.

Period is read as time between corresponding points, or twice the time between successive zero crossings.

**Damping** decreases amplitude. With light damping, motion remains nearly sinusoidal as the amplitude slowly decays, and the period stays near its undamped value. **Critical damping** is the smallest amount of damping that returns a displaced oscillator released from rest to equilibrium without overshooting. Greater damping is overdamped; smaller damping is underdamped.

A periodic driving force can produce a large response near the natural frequency. Damping limits the amplitude.

## Practice questions

1. The motion of a mass on a spring hung vertically, where the mass oscillates up and down, can also be modeled using the rotating disk. Instead of the lights being placed horizontally along the top and pointing down, place the lights vertically and have the lights shine on the side of the rotating disk. A shadow will be produced on a nearby wall, and will move up and down. Write the equations of motion for the shadow taking the position at t = 0.0 s to be y = 0.0 m with the mass moving in the positive y-direction.

2. A student stands on the edge of a merry-go-round which rotates five times a minute and has a radius of two meters one evening as the sun is setting. The student produces a shadow on the nearby building. (a) Write an equation for the position of the shadow. (b) Write an equation for the velocity of the shadow.

**Questions 3–11**  
A cart follows $x=0.12\cos(4t+\pi/3)$ in SI units.

3. Find initial position.

4. Determine initial velocity.

5. Sketch displacement for two cycles.

6. Mark the first positive time at equilibrium.

7. Derive acceleration versus time.

8. When is velocity most negative for the first time after timing begins?

9. Sketch velocity against position with arrows.

10. How does shifting the time origin forward by a quarter period affect phase?

11. Find the fraction of a cycle spent beyond $x=0.06$ m.

**Questions 12–20**  
A mass in SHM crosses equilibrium moving left at 0.8 m/s and reaches its first turning point 0.25 s later. Take right as positive.

12. Determine the period.

13. Find amplitude.

14. Write a sine model starting at the crossing.

15. Sketch acceleration against time.

16. When does the mass first return to its starting position?

17. What is its velocity halfway to the first turning point in time?

18. Find acceleration at half the positive amplitude.

19. How far does it travel in 1.5 s?

20. Explain how a rotating point could reproduce this motion in projection.

*Questions 1–2 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 15](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/15%3A_Oscillations/15.E%3A_Oscillations_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [7.2 Frequency and Period of SHM](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-7-2/)

Next: [7.4 Energy of Simple Harmonic Oscillators](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-7-4/)
