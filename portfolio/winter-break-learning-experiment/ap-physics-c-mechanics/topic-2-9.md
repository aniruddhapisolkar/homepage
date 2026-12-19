---
title: "2.9 Resistive Forces"
description: "Resistive Forces in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 2](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-2/)

**Drag** is a force exerted by a fluid. It points opposite the object's velocity relative to the fluid, and its magnitude increases with that relative speed.

For a small object at sufficiently low Reynolds number,

$$
f_{\mathrm{drag}}=bv,
$$

where $b$ depends on shape, size, and viscosity. In the quadratic drag regime,

$$
f_{\mathrm{drag}}=\tfrac12C\rho Av^2,
$$

with drag coefficient $C$, fluid density $\rho$, and cross-sectional area $A$.

Drag is opposite velocity, so it is upward on a falling object and downward on a rising one.

**Terminal speed** occurs when drag balances the other forces and acceleration is zero:

$$
v_t=\frac{mg}{b}\quad\text{(linear)},\qquad v_t=\sqrt{\frac{2mg}{C\rho A}}\quad\text{(quadratic)}.
$$

An object dropped from rest approaches terminal speed asymptotically and never exceeds it.

For linear drag,

$$
v(t)=v_t\left(1-e^{-t/\tau}\right),\qquad \tau=\frac{m}{b};
$$

after one time constant, 63 percent of terminal speed is reached. For quadratic drag,

$$
v(t)=v_t\tanh\left(\frac{gt}{v_t}\right).
$$

At fixed mass, increasing the drag coefficient lowers terminal speed.

Drag makes projectile paths asymmetric: steeper descent, shorter range, lower maximum height, and no longer parabolic. It also lowers the optimal launch angle below $45^\circ$.

Linear drag dominates at very low speeds (dust settling); quadratic drag usually dominates for everyday macroscopic motion. The model is chosen by Reynolds number or speed range.

Drag is nonconservative: its work depends on path, is negative in the rest frame of the fluid, and converts mechanical energy into internal energy.

Take downward as positive. For a falling mass with linear drag, $m\,dv/dt=mg-bv$. Write $v_t=mg/b$ and $\tau=m/b$. Separating variables gives

$$
\int_{v_0}^{v(t)}\frac{du}{v_t-u}=\int_0^t\frac{dt'}{\tau},\qquad v=v_t+(v_0-v_t)e^{-t/\tau}.
$$

Differentiate to get $a=(v_t-v_0)e^{-t/\tau}/\tau$. Integrate from the starting position to get $y=y_0+v_tt+(v_0-v_t)\tau(1-e^{-t/\tau})$. If $v_0>v_t$, the mass slows toward the same limit. If $v_0=v_t$, the original equation gives constant velocity directly.

## Practice questions

1. Athletes such as swimmers and bicyclists wear body suits in competition. Formulate a list of pros and cons of such suits.

2. Two expressions were used for the drag force experienced by a moving object in a liquid. One depended upon the speed, while the other was proportional to the square of the speed. In which types of motion would each of these expressions be more applicable than the other one?

3. As cars travel, oil and gasoline leaks onto the road surface. If a light rain falls, what does this do to the control of the car? Does a heavy rain make any difference?

4. Why can a squirrel jump from a tree branch to the ground and run away undamaged, while a human could break a bone in such a fall?

5. The terminal velocity of a person falling in air depends upon the weight and the area of the person facing the fluid. Find the terminal velocity (in meters per second and kilometers per hour) of an 80.0-kg skydiver falling in a pike (headfirst) position with a surface area of 0.140 m$^{2}$.

6. A 60.0-kg and a 90.0-kg skydiver jump from an airplane at an altitude of 6.00 x 10$^{3 }$m, both falling in the pike position. Make some assumption on their frontal areas and calculate their terminal velocities. How long will it take for each skydiver to reach the ground (assuming the time to reach terminal velocity is small)? Assume all values are accurate to three significant digits.

7. A 560-g squirrel with a surface area of 930 cm$^{2}$ falls from a 5.0-m tree to the ground. Estimate its terminal velocity. (Use a drag coefficient for a horizontal skydiver.) What will be the velocity of a 56-kg person hitting the ground, assuming no drag contribution in such a short distance?

8. To maintain a constant speed, the force provided by a car’s engine must equal the drag force plus the force of friction of the road (the rolling resistance). (a) What are the drag forces at 70 km/h and 100 km/h for a Toyota Camry? (Drag area is 0.70 m$^{2}$) (b) What is the drag force at 70 km/h and 100 km/h for a Hummer H2? (Drag area is 2.44 m$^{2}$) Assume all values are accurate to three significant digits.

9. By what factor does the drag force on a car increase as it goes from 65 to 110 km/h?

10. Calculate the velocity a spherical rain drop would achieve falling from 5.00 km (a) in the absence of air drag (b) with air drag. Take the size across of the drop to be 4 mm, the density to be 1.00 x 10$^{3}$ kg/m$^{3}$, and the surface area to be $\pi$r$^{2}$.

11. Using Stokes’ law, verify that the units for viscosity are kilograms per meter per second.

12. Find the terminal velocity of a spherical bacterium (diameter 2.00 $\mu_{m}$) falling in water. You will first need to note that the drag force is equal to the weight at terminal velocity. Take the density of the bacterium to be 1.10 x 10$^{3}$ kg/m$^{3}$.

13. Stokes’ law describes sedimentation of particles in liquids and can be used to measure viscosity. Particles in liquids achieve terminal velocity quickly. One can measure the time it takes for a particle to fall a certain distance and then use Stokes’ law to calculate the viscosity of the liquid. Suppose a steel ball bearing (density 7.8 x 10$^{3}$ kg/m$^{3}$, diameter 3.0 mm) is dropped in a container of motor oil. It takes 12 s to fall a distance of 0.60 m. Calculate the viscosity of the oil.

14. Suppose that the resistive force of the air on a skydiver can be approximated by f = −bv$^{2}$. If the terminal velocity of a 50.0-kg skydiver is 60.0 m/s, what is the value of b?

15. A small diamond of mass 10.0 g drops from a swimmer’s earring and falls through the water, reaching a terminal velocity of 2.0 m/s. (a) Assuming the frictional force on the diamond obeys f = −bv, what is b? (b) How far does the diamond fall before it reaches 90 percent of its terminal speed?

**Questions 16–20**  
A falling sphere experiences upward drag $bv$ and starts from rest.

16. Derive its velocity as a function of time.

17. When does it reach half terminal speed?

18. Sketch acceleration against speed.

19. How does doubling mass at fixed shape affect terminal speed?

20. Which plot of speed data would give a straight line for this model?

*Questions 1–15 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 6](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/06%3A_Applications_of_Newton%27s_Laws/6.E%3A_Applications_of_Newton%27s_Laws_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [2.8 Spring Forces](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-8/)

Next: [2.10 Circular Motion](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-2-10/)
