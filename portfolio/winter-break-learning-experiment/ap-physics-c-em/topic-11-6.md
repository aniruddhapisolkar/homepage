---
title: "11.6 Kirchhoff’s Loop Rule"
description: "Kirchhoff’s Loop Rule in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 11](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-11/)

Two opposing batteries of 12 V and 4 V share a loop with resistances 2 Ω and 6 Ω. Traverse from minus to plus across the larger battery. The loop equation $12-2I-4-6I=0$ gives 1 A. A potential graph starting at zero visits 12, 10, 6 and 0 V.

When no changing magnetic flux threads the circuit loop, choose either direction around it and add the signed potential changes:

$$
\sum_{\text{loop}}\Delta V=0,
$$

because a charge returning to its start has the same potential energy; the electrostatic field is conservative, $\oint\mathbf{E}\cdot d\mathbf{s}=0$.

Choose a traversal direction and keep signs consistent:

- Battery, negative to positive: $+\varepsilon$; positive to negative: $-\varepsilon$.
- Resistor, along assumed current: $-IR$; opposite: $+IR$.

If the calculated current is negative, its actual direction is opposite the direction you chose. Any point can be the zero of potential because the loop sum uses only differences. Choose any sequence of branches that returns to its starting point; it does not need to follow the outer boundary.

A battery branch with internal resistance contributes $\varepsilon-Ir$ when traversed from negative to positive along the current.

One independent equation per independent loop; with $b$ branches and $n$ nodes, $b-n+1$ loop equations plus junction equations solve all currents.

A plot of $V$ versus position rises across a battery and falls across resistors along the current, returning to its starting value after one loop.

![Potential versus position around a two-resistor series loop, showing rises at the battery and drops across resistors](/homepage/static/images/physics-c/electromagnetism/11.6-loop-potential-graph.svg)

The rule is the circuit form of $\Delta V=-\int\mathbf{E}\cdot d\mathbf{s}$. It is independent of loop shape or path, because the static field is conservative, and with $V=IR$ it determines the currents. With changing magnetic flux the field is nonconservative, and the loop rule must include the induced emf.

## Practice questions

1. Do batteries in a circuit always supply power to a circuit, or can they absorb power in a circuit? Give an example.

2. What are the advantages and disadvantages of connecting batteries in series? In parallel?

3. Semi-tractor trucks use four large 12-V batteries. The starter system requires 24 V, while normal operation of the truck’s other electrical components utilizes 12 V. How could the four batteries be connected to produce 24 V? To produce 12 V? Why is 24 V better than 12 V for starting the truck’s engine (a very heavy load)?

4. A child’s electronic toy is supplied by three 1.58-V alkaline cells having internal resistances of 0.0200Ω in series with a 1.53-V carbon-zinc dry cell having a 0.100-Ω internal resistance. The load resistance is 10.0Ω. (a) Draw a circuit diagram of the toy and its batteries. (b) What current flows? (c) How much power is supplied to the load? (d) What is the internal resistance of the dry cell if it goes bad, resulting in only 0.500 W being supplied to the load?

**Questions 5–12**  
A 12 V ideal cell drives a loop with a 2 Ω resistor, a 4 Ω resistor and an opposing ideal 3 V cell.

5. Write the loop equation in the direction driven by the larger cell.

6. Obtain current.

7. Sketch potential against distance around the loop, starting at the negative terminal of the larger cell.

8. Repeat the equation traversing backward.

9. Which source absorbs energy?

10. What happens when the smaller cell is reversed?

11. What opposing emf stops the current?

12. How does a 1 Ω internal resistance in each cell alter the loop equation?

**Questions 13–20**  
Two clockwise mesh currents $i$ and $j$ share a central 3 Ω resistor between adjacent loops. The left and right outer paths contain 2 Ω and 5 Ω respectively, with clockwise emf rises of 10 V and 4 V.

13. Express downward current through the common resistor.

14. Write the left loop equation.

15. Write the right loop equation.

16. Eliminate the shared voltage to obtain the perimeter equation.

17. Determine both mesh currents.

18. Which end of the shared resistor is at higher potential?

19. What right emf would make the shared current vanish?

20. Explain why the perimeter equation adds no independent constraint.

*Questions 1–4 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 10](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/10%3A_Direct-Current_Circuits/10.09%3A_Direct-Current_Circuits_%28Exercise%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [11.5 Compound Direct Current Circuits](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-5/)

Next: [11.7 Kirchhoff’s Junction Rule](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-7/)
