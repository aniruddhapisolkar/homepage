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

---

Previous: [7.2 Frequency and Period of SHM](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-7-2/)

Next: [7.4 Energy of Simple Harmonic Oscillators](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-7-4/)
