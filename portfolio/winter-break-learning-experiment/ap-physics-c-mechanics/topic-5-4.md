---
title: "5.4 Rotational Inertia"
description: "Rotational Inertia in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 5](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-5/)

**Rotational inertia** measures resistance to angular acceleration about an axis:

$$
I=\sum_i m_ir_i^2=\int r^2\,dm,
$$

in $\mathrm{kg\cdot m^2}$, where $r$ is perpendicular distance from the axis. It depends on total mass, mass distribution, and the chosen axis; always specify the axis when reporting a value. Moving mass farther from the axis raises $I$ without changing total mass. $I_{\mathrm{cm}}$ denotes the value about a center-of-mass axis.

Common values:

- point mass at $r$: $I=mr^2$;
- rod length $L$ about center: $I=\frac{1}{12}ML^2$;
- rod about one end: $I=\frac13ML^2$;
- hoop radius $R$ about its axis: $I=MR^2$;
- solid disk or cylinder: $I=\frac12MR^2$;
- solid sphere about a diameter: $I=\frac25MR^2$;
- thin spherical shell: $I=\frac23MR^2$.

The **parallel-axis theorem**:

$$
I=I_{\mathrm{cm}}+Md^2,
$$

for a parallel axis distance $d$ from the center of mass; $I_{\mathrm{cm}}$ is the minimum. The added term is positive for any nonzero $d$.

For a composite body, add the parts' values about the same axis; holes subtract.

Examples: a uniform rod about its center, with $\lambda=M/L$,

$$
I=\int_{-L/2}^{L/2}x^2\lambda\,dx=\frac{1}{12}ML^2;
$$

for an axis perpendicular to a rod at $x=a$, replace $x^2$ by $(x-a)^2$. With variable density use $I_a=\int_0^L(x-a)^2\lambda(x)\,dx$.

**Coaxial rings.** Slice a uniform annulus of inner radius $b$ and outer radius $R$ into rings. Each has mass $2\pi\sigma r\,dr$, so

$$
I=2\pi\sigma\int_b^R r^3\,dr=\frac{\pi\sigma}{2}(R^4-b^4)=\frac M2(R^2+b^2).
$$

Here $M=\pi\sigma(R^2-b^2)$. Setting $b=0$ gives the disk. For a thin cylindrical shell every mass element lies at radius $R$, so $I=\int R^2\,dm=MR^2$, matching the thin-ring limit.

Rotational inertia is the rotational analogue of mass but axis-dependent. It can be measured from angular acceleration under known torque, or from a physical pendulum's period.

For a rod with $\lambda=cx$, rotating about its thin end, $I=\int_0^L x^2(cx)\,dx=cL^4/4$. Since $M=cL^2/2$, this becomes $ML^2/2$. More mass sits far from the axis than in a uniform rod, so the larger result makes sense.

## Practice questions

1. If a child walks toward the center of a merry-go-round, does the moment of inertia increase or decrease?

2. A discus thrower rotates with a discus in his hand before letting it go. (a) How does his moment of inertia change after releasing the discus? (b) What would be a good approximation to use in calculating the moment of inertia of the discus thrower and discus?

3. Does increasing the number of blades on a propeller increase or decrease its moment of inertia, and why?

4. The moment of inertia of a long rod spun around an axis through one end perpendicular to its length is $\frac{mL^{2}}{3}$. Why is this moment of inertia greater than it would be if you spun a point mass m at the location of the center of mass of the rod (at $\frac{L}{2}$) (that would be $\frac{mL^{2}}{4}$)

5. Why is the moment of inertia of a hoop that has a mass M and a radius R greater than the moment of inertia of a disk that has the same mass and radius?

6. While punting a football, a kicker rotates his leg about the hip joint. The moment of inertia of the leg is 3.75 kg • m$^{2}$ and its rotational kinetic energy is 175 J. (a) What is the angular velocity of the leg? (b) What is the velocity of tip of the punter’s shoe if it is 1.05 m from the hip joint?

7. What if another planet the same size as Earth were put into orbit around the Sun along with Earth. Would the moment of inertia of the system increase, decrease, or stay the same?

8. An aircraft is coming in for a landing at 300 meters height when the propeller falls off. The aircraft is flying at 40.0 m/s horizontally. The propeller has a rotation rate of 20 rev/s, a moment of inertia of 70.0 kg • m$^{2}$, and a mass of 200 kg. Neglect air resistance. (a) With what translational velocity does the propeller hit the ground? (b) What is the rotation rate of the propeller at impact?

**Questions 9–14**  
A thin rod of length $L$ has linear density $cx$ from its left end.

9. Express $c$ in terms of total mass $M$.

10. Derive inertia about a transverse axis at the left end.

11. Repeat for the right end.

12. Locate the axis parallel to these with least inertia.

13. Determine that minimum inertia.

14. Compare the left-end result with a uniform rod.

**Questions 15–20**  
Four point masses $m$ occupy the corners of a square of side $a$.

15. Find inertia about the central normal.

16. Find inertia about a diagonal.

17. Find inertia about one edge.

18. Check the edge result with the parallel-axis theorem.

19. How does moving one mass to the center affect inertia about the central normal?

20. Sketch inertia versus offset for axes parallel to the central normal along a line through the center.

*Questions 1–8 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 10](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/10%3A_Fixed-Axis_Rotation__Introduction/10.E%3A_Fixed-Axis_Rotation_Introduction_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [5.3 Torque](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-5-3/)

Next: [5.5 Rotational Equilibrium and Newton’s First Law](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-5-5/)
