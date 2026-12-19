---
title: "3.3 Potential Energy"
description: "Potential Energy in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 3](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-3/)

For $U(x)=ax^2-bx$ with $a>0$, the force is $b-2ax$. Just left of $x=b/(2a)$ it pushes right, and just right it pushes left. This sign test explains why the minimum is stable.

A force is **conservative** if its work depends only on the start and end points. Equivalently, it does zero net work around every closed path. Gravity, ideal springs, and electrostatic forces are conservative; friction and drag are not.

For a conservative force,

$$
W_c=-\Delta U=U_i-U_f.
$$

Only changes in $U$ affect motion, so choosing a different zero leaves predictions unchanged. Potential energy belongs to an interacting system, not to one object. For a given configuration of the system and a fixed zero, it has the same scalar value in every inertial frame and no direction.

Near a surface, with $+y$ upward,

$$
U_g=mgy,
$$

taking $U=0$ at $y=0$; then $W_g=-\Delta U_g$.

For two masses at separation $r$,

$$
U_g=-\frac{Gm_1m_2}{r},
$$

with $U\to0$ as $r\to\infty$; required when separation changes comparably to $r$.

For an ideal spring,

$$
U_s=\tfrac12kx^2,
$$

zero at equilibrium, equal for equal stretch and compression.

Force follows from the energy:

$$
F_x=-\frac{dU}{dx},\qquad \mathbf{F}=-\nabla U,
$$

so a conservative force points toward decreasing $U$, and the negative area under $F_x(x)$ gives $\Delta U$.

On a $U(x)$ graph, solve $dU/dx=0$ to find equilibria. Minima are stable and maxima are unstable. To find where motion is possible, draw a horizontal line at the total energy and keep the regions with $U(x)\le E$. At an ordinary turning point, $U=E$ and $K=0$; in bounded motion, the allowed region lies between two turning points. The object has the most kinetic energy where $U$ is lowest within its allowed region.

![Potential energy well with a stable minimum and two turning points where the curve meets the total energy](/homepage/static/images/physics-c/mechanics/3.3-potential-well.svg)

No potential exists for a path-dependent force such as friction. When both conservative and nonconservative forces act, define $U$ for the conservative part and account for nonconservative work separately.

## Practice questions

1. The kinetic energy of a system must always be positive or zero. Explain whether this is true for the potential energy of a system.

2. The force exerted by a diving board is conservative, provided the internal friction is negligible. Assuming friction is negligible, describe changes in the potential energy of a diving board as a swimmer drives from it, starting just before the swimmer steps on the board until just after his feet leave it.

3. Describe the gravitational potential energy transfers and transformations for a javelin, starting from the point at which an athlete picks up the javelin and ending when the javelin is stuck into the ground after being thrown.

4. What is the dominant factor that affects the speed of an object that started from rest down a frictionless incline if the only work done on the object is from gravitational forces?

5. Two people observe a leaf falling from a tree. One person is standing on a ladder and the other is on the ground. If each person were to compare the energy of the leaf observed, would each person find the following to be the same or different for the leaf, from the point where it falls off the tree to when it hits the ground: (a) the kinetic energy of the leaf; (b) the change in gravitational potential energy; (c) the final gravitational potential energy?

6. A camera weighing 10 N falls from a small drone hovering 20 m overhead and enters free fall. What is the gravitational potential energy change of the camera from the drone to the ground if you take a reference point of (a) the ground being zero gravitational potential energy? (b) The drone being zero gravitational potential energy? What is the gravitational potential energy of the camera (c) before it falls from the drone and (d) after the camera lands on the ground if the reference point of zero gravitational potential energy is taken to be a second person looking out of a building 30 m from the ground?

7. Someone drops a 50 − g pebble off of a docked cruise ship, 70.0 m from the water line. A person on a dock 3.0 m from the water line holds out a net to catch the pebble. (a) How much work is done on the pebble by gravity during the drop? (b) What is the change in the gravitational potential energy during the drop? If the gravitational potential energy is zero at the water line, what is the gravitational potential energy (c) when the pebble is dropped? (d) When it reaches the net? What if the gravitational potential energy was 30.0 Joules at water level? (e) Find the answers to the same questions in (c) and (d).

8. A mysterious constant force of 10 N acts horizontally on everything. The direction of the force is found to be always pointed toward a wall in a big hall. Find the potential energy of a particle due to this force when it is at a distance x from the wall, assuming the potential energy at the wall to be zero.

9. A single force F(x) = −4.0x (in newtons) acts on a 1.0-kg body. When x = 3.5 m, the speed of the body is 4.0 m/s. What is its speed at x = 2.0 m?

10. A particle of mass 4.0 kg is constrained to move along the x-axis under a single force F(x) = −cx$^{3}$, where c = 8.0 N/m$^{3}$. The particle’s speed at A, where x$_{A}$ = 1.0 m, is 6.0 m/s. What is its speed at B, where x$_{B}$ = −2.0 m?

11. The force on a particle of mass 2.0 kg varies with position according to F(x) = −3.0x$^{2}$ (x in meters, F(x) in newtons). The particle’s velocity at x = 2.0 m is 5.0 m/s. Calculate the mechanical energy of the particle using (a) the origin as the reference point and (b) x = 4.0 m as the reference point. (c) Find the particle’s velocity at x = 1.0 m. Do this part of the problem for each reference point.

12. What is the physical meaning of a non-conservative force?

13. A bottle rocket is shot straight up in the air with a speed 30 m/s. If the air resistance is ignored, the bottle would go up to a height of approximately 46 m. However, the rocket goes up to only 35 m before returning to the ground. What happened? Explain, giving only a qualitative response.

14. An external force acts on a particle during a trip from one point to another and back to that same point. This particle is only effected by conservative forces. Does this particle’s kinetic energy and potential energy change as a result of this trip?

15. A force F(x) = (3.0/x) N acts on a particle as it moves along the positive x-axis. (a) How much work does the force do on the particle as it moves from x = 2.0 m to x = 5.0 m? (b) Picking a convenient reference point of the potential energy to be zero at x = $\infty$, find the potential energy for this force.

16. A force F(x) = (−5.0x$^{2}$ + 7.0x) N acts on a particle. (a) How much work does the force do on the particle as it moves from x = 2.0 m to x = 5.0 m? (b) Picking a convenient reference point of the potential energy to be zero at x = $\infty$, find the potential energy for this force.

17. Find the force corresponding to the potential energy U(x) = $- \frac{a}{x} + \frac{b}{x^{2}}$.

18. The potential energy function for either one of the two atoms in a diatomic molecule is often approximated by U(x) = $- \frac{a}{x^{12}} - \frac{b}{x^{6}}$ where x is the distance between the atoms. (a) At what distance of separation does the potential energy have a local minimum (not at x = $\infty$)? (b) What is the force on an atom at this separation? (c) How does the force vary with the separation distance?

19. A particle of mass 2.0 kg moves under the influence of the force F(x) = $\left( \dfrac{3}{\sqrt{x}}\right)$ N. If its speed at x = 2.0 m is v = 6.0 m/s, what is its speed at x = 7.0 m?

20. A particle of mass 2.0 kg moves under the influence of the force F(x) = (−5x$^{2}$ + 7x) N. If its speed at x = −4.0 m is v = 20.0 m/s, what is its speed at x = 4.0 m?

*Questions 1–20 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 8](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/08%3A_Potential_Energy_and_Conservation_of_Energy/8.E%3A_Potential_Energy_and_Conservation_of_Energy_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [3.2 Work](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-3-2/)

Next: [3.4 Conservation of Energy](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-3-4/)
