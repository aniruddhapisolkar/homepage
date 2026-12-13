---
title: "Chapter 27 — Check Units and Scaling"
description: "Chapter 27 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part IV](/homepage/portfolio/tsmt/part-iv/)

## Start here

Chapter 26 estimated scales by splitting questions into parts with units. This chapter turns units into a checking tool: they can tell you whether a formula is even the right *kind* of statement, before any numbers are trusted.

Here is the check in miniature. At 60 km/h, a 90 km trip takes $90/60 = 1.5$ hours.

Notice that the units themselves dictated the operation. Dividing distance by speed gives kilometres divided by kilometres-per-hour, and the kilometres cancel, leaving hours: exactly the unit a travel time should have. Had we multiplied instead, the units would give km²/h — a quantity that is not a time, and not useful for answering the question.

That is dimensional analysis in one line: units say which operations are legal. Whenever a calculation produces the wrong unit, the formula is wrong however tidy the arithmetic looks, and no amount of precision downstream can repair it.

## Worked example

Units also govern *scaling* — how a quantity changes when a size changes — and scaling surprises people constantly, because lengths, areas, and volumes scale at different rates.

Double every edge of a cube. Each face is now twice as long and twice as wide, so its area grows by a factor of $2\cdot2 = 4$: faces grow ×4. The volume grows by three factors of 2, one per dimension: ×8. In general, scaling lengths by $k$ scales area by $k^2$ and volume by $k^3$. This is the **square–cube law**.

Now follow the consequences, because they are where the law earns its keep. If the cube is made of uniform material, its mass grows with its volume. A coating, though, covers surface area, so the amount of coating grows with area, not volume. So at $k=2$, with the same material density and the same coating thickness per unit area: material ×8, coating ×4.

Notice the subtle point. The shape is identical — the same cube, enlarged — yet the *ratios* between quantities change. Coating per unit of material halves. Ratios change even when the shape stays identical, because the numerator and denominator scale at different powers of $k$. Many scaling mistakes come from assuming a ratio survives enlargement untouched. It survives only if both parts scale the same way.

So two checks belong on every applied formula. First, the units: does the result come out in the unit the question asked for? Second, the scaling: if an input doubles, does the output change by the power that its dimension demands?

## Try it

Practice applies the square–cube law to a tripling, and asks what happens to a ratio. Stretch reverses the direction: given only the units of a formula's shape, deduce the exponents themselves.

- **Practice.** A cube's edge triples. What happens to surface area, volume, and area/volume ratio?
- **Stretch.** Distance modeled as $Cv^a t^b$ ($v$ speed, $t$ time, $C$ a pure number). Use units to find $a,b$. What about $C$?

For Practice, apply $k=3$ to each dimension separately, then recompute the ratio. For Stretch, write the units of every piece: distance is length, speed is length per time, and $C$ as stated is a pure number with no units of its own.

## Check your work

**Practice.** Tripling every edge multiplies lengths by 3. Surface area, built from products of two lengths, multiplies by $3^2 = 9$. Volume, built from three lengths, multiplies by $3^3 = 27$. The ratio area/volume therefore multiplies by $9/27 = 1/3$.

So the enlarged cube has nine times the surface area and twenty-seven times the volume, but only a third as much surface per unit volume. For a coated solid cube this means proportionally less coating per amount of material; for a living creature of the same shape it is the beginning of why large animals need different proportions. The ratio did not survive scaling, because area and volume scaled at different powers.

**Stretch.** Distance has units of length. On the right-hand side, $v^a$ has units $(\text{length}/\text{time})^a$, and $t^b$ has units $\text{time}^b$. Multiplying, with $C$ a pure number contributing no units, gives $\text{length}^a \cdot \text{time}^{b-a}$.

For this to equal a pure length, both exponents must cooperate: length appears with power $a$, so $a = 1$; time appears with power $b-a$, and must vanish, so $b = a = 1$. The formula is forced into the form $Cvt$.

Units alone cannot fix $C$, because a pure number is invisible to dimensional analysis. That last step needs meaning, not units: if $v$ is constant over the whole time $t$, then the definition of speed — distance equals speed times time — gives $C = 1$. If $v$ varies, $Cvt$ with $C \ne 1$ could still describe particular situations, but the exponents are settled by units regardless. Checking which questions units can and cannot answer is part of using them well.

---

Previous: [Chapter 26 — Estimate Before You Calculate](/homepage/portfolio/tsmt/chapter-26/)

Next: [Chapter 28 — Compute, Simulate, and Check](/homepage/portfolio/tsmt/chapter-28/)
