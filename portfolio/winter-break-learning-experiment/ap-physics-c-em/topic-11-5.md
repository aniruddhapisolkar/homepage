---
title: "11.5 Compound Direct Current Circuits"
description: "Compound Direct Current Circuits in the AP Physics C: Electricity and Magnetism guide."
---

[Guide contents](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/) · [Unit 11](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/unit-11/)

Elements in **series** lie along a common unbranched path, so they carry the same current. Elements in **parallel** connect to the same two nodes, so they have the same potential difference.

$$
R_{\text{series}}=R_1+\cdots+R_n,
$$

larger than any element.

$$
\frac{1}{R_{\text{parallel}}}=\frac{1}{R_1}+\cdots+\frac{1}{R_n},
$$

smaller than the smallest element; two resistors give $R_1R_2/(R_1+R_2)$.

In series, $\Delta V_i=IR_i$, so the largest resistor has the largest drop. In parallel, $I_i=\Delta V/R_i$, so the smallest resistor carries the largest current.

For a **compound circuit**, replace pure series or parallel groups by equivalents, redraw, and repeat; then work backward from the total current to each branch.

An **ideal battery** has negligible internal resistance and holds emf $\varepsilon$. A **nonideal battery** is an ideal emf in series with $r$:

$$
\Delta V_{\text{terminal}}=\varepsilon-Ir.
$$

Terminal voltage falls below emf while supplying current and rises above it while charging.

Wire resistance is negligible only when other resistances dominate; a wire between different potentials is a short circuit.

Place an **ideal ammeter** in series so the branch current passes through it. Its resistance is zero. Place an **ideal voltmeter** in parallel across the two points whose potential difference you want to measure. Its resistance is infinite. A real ammeter adds series resistance, and a real voltmeter draws some current through its parallel branch; either can alter the circuit.

![A battery and R1 in series with the parallel pair R2 and R3. Reduce R2 and R3 to one equivalent resistance, then add R1.](/homepage/static/images/physics-c/electromagnetism/11.5-compound-circuit.svg)

The method works for any number of nested groups. Equivalent resistance alone does not give branch currents; after reduction, use the total current and the series/parallel rules to reconstruct them.

Vary a load and measure battery terminal voltage and current together. Plot voltage against current. The intercept estimates emf and the slope is $-r$. A drop of 0.30 V for a 0.60 A increase gives $r=0.50\,\Omega$. Keep the battery temperature steady and repeat readings to check drift.

## Practice questions

1. A voltage occurs across an open switch. What is the power dissipated by the open switch?

2. Suppose you are doing a physics lab that asks you to put a resistor into a circuit, but all the resistors supplied have a larger resistance than the requested value. How would you connect the available resistances to attempt to get the smaller value asked for?

3. Some light bulbs have three power settings (not including zero), obtained from multiple filaments that are individually switched and wired in parallel. What is the minimum number of filaments needed for three power settings?

4. (a) What is the resistance of a $1.00×10^2-Ω,$ a $2.50-kΩ,$ and a $4.00-kΩ$ resistor connected in series? (b) In parallel?

5. What are the largest and smallest resistances you can obtain by connecting a 36.0-Ω, a 50.0-Ω, and a 700-Ω resistor together?

6. An 1800-W toaster, a 1400-W speaker, and a 75-W lamp are plugged into the same outlet in a 15-A fuse and 120-V circuit. (The three devices are in parallel when plugged into the same socket.) (a) What current is drawn by each device? (b) Will this combination blow the 15-A fuse?

7. Your car’s 30.0-W headlight and 2.40-kW starter are ordinarily connected in parallel in a 12.0-V system. What power would one headlight and the starter consume if connected in series to a 12.0-V battery? (Neglect any other resistance in the circuit and any change in resistance in the two devices.)

8. (a) Given a 48.0-V battery and 24.0-Ω and 96.0-Ω9 resistors, find the current and power for each when connected in series. (b) Repeat when the resistances are in parallel.

9. Show that if two resistors $R_1$ and $R_2$ are combined and one is much greater than the other ($R_1≫R_2$), (a) their series resistance is very nearly equal to the greater resistance $R_1$ and (b) their parallel resistance is very nearly equal to the smaller resistance $R_2$.

**Questions 10–15**  
A resistor $R$ is in series with a parallel pair $2R$ and $3R$ across an ideal source $V$.

10. Determine equivalent resistance.

11. Find the voltage across the pair.

12. Compare branch currents.

13. Rank all three powers.

14. What happens to source current if the $3R$ branch opens?

15. Does current through $2R$ increase or decrease when that branch opens? Explain.

**Questions 16–20**  
Two series branches connect across a battery. One contains $R$ above $2R$, the other $2R$ above $R$, with positive terminal at the top.

16. Find both midpoint potentials relative to the negative terminal.

17. Which way would current flow through a wire joining the midpoints?

18. Calculate equivalent resistance with that wire installed.

19. Find current in the connecting wire for emf $E$.

20. What resistance should replace the lower right resistor for zero connecting current?

*Questions 1–9 adapted from OpenStax, University Physics, Vol. 2 ([Ch. 10](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/10%3A_Direct-Current_Circuits/10.09%3A_Direct-Current_Circuits_%28Exercise%29) via Physics LibreTexts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Wording and notation edited.*

---

Previous: [11.4 Electric Power](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-4/)

Next: [11.6 Kirchhoff’s Loop Rule](/homepage/portfolio/winter-break-learning-experiment/ap-physics-c-em/topic-11-6/)
