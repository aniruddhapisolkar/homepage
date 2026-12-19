---
title: "1.1 Scalars and Vectors"
description: "Scalars and Vectors in the AP Physics C: Mechanics guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/) · [Unit 1](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/unit-1/)

Walk 3 m east and 4 m north. Your displacement is $(3,4)$ m, so its magnitude is 5 m. Walk the two legs in reverse order and the endpoint stays put. That is why vector addition works component by component.

A **scalar** is fully specified by one number and a unit: mass, time, speed, energy. A **vector** has magnitude and direction and combines by the parallelogram rule: displacement, velocity, acceleration, force, momentum.

Bold $\mathbf{v}$ denotes a vector; $v=|\mathbf{v}|\ge0$. Vectors are equal when their magnitudes and directions match, wherever drawn. $-\mathbf{v}$ has equal magnitude and opposite direction.

Measure $\theta$ counterclockwise from $+x$ (the positive horizontal axis) to the vector. Then

$$
v_x=v\cos\theta,\qquad v_y=v\sin\theta,
$$

$$
v=\sqrt{v_x^2+v_y^2},\qquad \theta=\mathrm{atan2}(v_y,v_x).
$$

The unit vectors $\hat{x},\hat{y},\hat{z}$ give $\mathbf{v}=v_x\hat{x}+v_y\hat{y}+v_z\hat{z}$.

![Vector from the origin resolved into horizontal and vertical components, with its angle measured from the positive horizontal axis](/homepage/static/images/physics-c/mechanics/1.1-vector-components.svg)

Addition and scalar multiplication are componentwise:

$$
\mathbf{A}+\mathbf{B}=(A_x+B_x)\hat{x}+(A_y+B_y)\hat{y}+(A_z+B_z)\hat{z},\qquad c\mathbf{v}=cv_x\hat{x}+cv_y\hat{y}+cv_z\hat{z}.
$$

To draw $\mathbf{A}+\mathbf{B}$, start both vectors at the same point and draw the parallelogram diagonal, or place the second vector's tail at the first vector's tip and draw from start to finish. To subtract, add the negative vector. If the original tails coincide, the difference points from the tip of $\mathbf{B}$ to the tip of $\mathbf{A}$.

$$
|\,|\mathbf{A}|-|\mathbf{B}|\,|\le|\mathbf{A}+\mathbf{B}|\le|\mathbf{A}|+|\mathbf{B}|,
$$

with equality only for parallel or antiparallel vectors; only perpendicular vectors satisfy $|\mathbf{A}+\mathbf{B}|=\sqrt{A^2+B^2}$.

The **dot product** is the scalar

$$
\mathbf{A}\cdot\mathbf{B}=AB\cos\theta=A_xB_x+A_yB_y+A_zB_z.
$$

It equals one magnitude times the projection of the other, and is zero for perpendicular vectors. The projection of $\mathbf{A}$ on $\hat{n}$ is $\mathbf{A}\cdot\hat{n}$.

The **cross product** is

$$
\mathbf{A}\times\mathbf{B}=(A_yB_z-A_zB_y)\hat{x}+(A_zB_x-A_xB_z)\hat{y}+(A_xB_y-A_yB_x)\hat{z},
$$

with magnitude $AB\sin\theta$ and direction from the right-hand rule curling $\mathbf{A}$ into $\mathbf{B}$. It is anticommutative, zero for parallel vectors, and its magnitude is the spanned parallelogram's area. In the $xy$-plane its signed $z$-component is $A_xB_y-A_yB_x$.

Axes are arbitrary and change only components, never a physical result; choose them to align with as many vectors as possible. Components are independent scalars.

## Practice questions

1. A weather forecast states the temperature is predicted to be −5 °C the following day. Is this temperature a vector or a scalar quantity? Explain.

2. Which of the following is a vector: a person’s height, the altitude on Mt. Everest, the velocity of a fly, the age of Earth, the boiling point of water, the cost of a book, Earth’s population, or the acceleration of gravity?

3. Give a specific example of a vector, stating its magnitude, units, and direction.

4. What do vectors and scalars have in common? How do they differ?

5. Suppose you add two vectors $\vec{A}$ and $\vec{B}$. What relative direction between them produces the resultant with the greatest magnitude? What is the maximum magnitude? What relative direction between them produces the resultant with the smallest magnitude? What is the minimum magnitude?

6. Is it possible to add a scalar quantity to a vector quantity?

7. Is it possible for two vectors of different magnitudes to add to zero? Is it possible for three vectors of different magnitudes to add to zero? Explain.

8. Does the odometer in an automobile indicate a scalar or a vector quantity?

9. When a 10,000-m runner competing on a 400-m track crosses the finish line, what is the runner’s net displacement? Can this displacement be zero? Explain.

10. A vector has zero magnitude. Is it necessary to specify its direction? Explain.

11. Can a magnitude of a vector be negative?

12. Can the magnitude of a particle’s displacement be greater that the distance traveled?

13. If two vectors are equal, what can you say about their components? What can you say about their magnitudes? What can you say about their directions?

14. If three vectors sum up to zero, what geometric condition do they satisfy?

15. In a tug-of-war game on one campus, 15 students pull on a rope at both ends in an effort to displace the central knot to one side or the other. Two students pull with force 196 N each to the right, four students pull with force 98 N each to the left, five students pull with force 62 N each to the left, three students pull with force 150 N each to the right, and one student pulls with force 250 N to the left. Assuming the positive direction to the right, express the net pull on the knot in terms of the unit vector. How big is the net pull on the knot? In what direction?

16. Suppose you walk 18.0 m straight west and then 25.0 m straight north. How far are you from your starting point and what is the compass direction of a line connecting your starting point to your final position? Use a graphical method.

17. A delivery man starts at the post office, drives 40 km north, then 20 km west, then 60 km northeast, and finally 50 km north to stop for lunch. Use a graphical method to find his net displacement vector.

18. An adventurous dog strays from home, runs three blocks east, two blocks north, one block east, one block north, and two blocks west. Assuming that each block is about 100 m, how far from home and in what direction is the dog? Use a graphical method.

19. In an attempt to escape a desert island, a castaway builds a raft and sets out to sea. The wind shifts a great deal during the day and he is blown along the following directions: 2.50 km and 45.0° north of west, then 4.70 km and 60.0° south of east, then 1.30 km and 25.0° south of west, then 5.10 km straight east, then 1.70 km and 5.00° east of north, then 7.20 km and 55.0° south of west, and finally 2.80 km and 10.0° north of east. Use a graphical method to find the castaway’s final position relative to the island.

20. A small plane flies 40.0 km in a direction 60° north of east and then flies 30.0 km in a direction 15° north of east. Use a graphical method to find the total distance the plane covers from the starting point and the direction of the path to the final position.

*Questions 1–20 adapted from OpenStax, University Physics, Vol. 1 ([Ch. 2](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/02%3A_Vectors/2.E%3A_Vectors_%28Exercises%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Next: [1.2 Displacement, Velocity, and Acceleration](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-mechanics/topic-1-2/)
