---
title: "Chapter 26 — Estimate Before You Calculate"
description: "Chapter 26 of The Structure of Mathematical Thought."
---

[Guide contents](/homepage/portfolio/tsmt/) · [Part IV](/homepage/portfolio/tsmt/part-iv/)

## Start here

Chapter 25 built a model and tested it where rivals disagree. This chapter comes one step earlier in practice: before a model can be tested, you often need to know roughly how big the answer is. Estimation gives you that scale, cheaply and honestly.

Try the classic question. How many ping-pong balls fit in a classroom?

Nobody expects an exact count. Instead, get the scale first. Split the question into estimable parts, with units attached to each part. This way of working — decomposing an unanswerable question into answerable ones — is called **Fermi estimation**, after the physicist Enrico Fermi, who was famous for exactly this move.

The discipline is in the splitting. Each sub-question should be something you can bound from everyday knowledge: a room is so many metres long, a ball is so many centimetres wide. Units keep every part honest, because a number without a unit cannot be checked against anything.

## Worked example

Let us estimate the ping-pong balls in a classroom, in two independent ways, and compare. Agreement between two rough routes is worth more than precision in one.

First route: volumes. A classroom is about 8 m by 6 m by 3 m, so its volume is roughly $8\cdot6\cdot3 \approx 144\ \text{m}^3$. Now give each ball a loose grid cube around it, 4 cm per side — a ping-pong ball is about 4 cm across, so the cube is a slightly generous allowance for packing gaps. In metres, that cube is $0.04$ m per side, with volume $0.04^3 = 0.000064\ \text{m}^3$ each.

Divide the room's volume by one ball's allowance: $144 / 0.000064$, a little over two million balls. Units check out — cubic metres divided by cubic metres per ball gives balls — and the arithmetic is just scaling by powers of ten.

Second route: count along each edge. Along the 8 m length, about 200 ball widths fit ($800\ \text{cm} / 4\ \text{cm}$). Across the 6 m width, about 150. Up the 3 m height, about 75. Multiply: $200 \cdot 150 \cdot 75 = 2{,}250{,}000$. Same scale, same answer to within the rough assumptions.

Now the honest caveat, which is the real lesson. Units and arithmetic check out — but both routes share the packing assumption. Both treat balls as if they sit in a neat grid, each owning its full 4 cm cube. Real packing leaves gaps differently, and balls near walls waste space. Two routes that share an assumption are not fully independent checks; they are one check, done twice.

So test the shared assumption directly. Count balls in a small box you can fill yourself — a shoebox, say — and use balls per litre as a fresh estimate. That measurement replaces the packing *assumption* with packing *evidence*, and Chapter 28 will call that evidence part of validating the model. Fermi estimation gets you the scale; a small direct test earns the right to trust it.

## Try it

Practice is a Fermi question with a stated rate but an unstated time span — the assumption you must supply is the point. Stretch asks for a range, and for judging which source of uncertainty dominates it.

- **Practice.** Estimate one-liter bottles a school of 800 students could fill if each uses $\approx$0.6 L of water per day. State your day assumption.
- **Stretch.** With 750–850 students present and 0.4–0.8 L each, give a low–high range. Which range adds more relative uncertainty?

For Practice, the answer is meaningless without its time unit: per day, per week, and per school year differ by factors you choose. State yours in the answer. For Stretch, compare the *ratios* — high divided by low — for each input, rather than the raw widths of the ranges.

## Check your work

**Practice.** In one day, the school uses $800 \cdot 0.6 = 480$ L of water. Since each bottle holds one litre, that is 480 one-litre bottles' worth per day. The number 480 is only the beginning: over a five-day school week it would be about 2,400 bottles' worth, and over a school year, far more. The estimate is a *rate*, and stating "per day" is what makes it a claim rather than a number.

**Stretch.** Low estimate: fewest students, least water each: $750 \cdot 0.4 = 300$ L. High estimate: most students, most water each: $850 \cdot 0.8 = 680$ L. So the range is 300–680 L per day, a total spread by a factor of about $680/300 \approx 2.3$.

Now compare the ingredients. Per-student use varies by a factor of $0.8/0.4 = 2$. Attendance varies by a factor of $850/750 \approx 1.13$. The total spread, about 2.3, is roughly the product of these, and the per-student range dominates it. In practical terms: if you wanted to narrow this estimate, you would learn how much water students actually use long before you counted attendance more carefully. Judging which uncertainty dominates is what tells you where to measure next — the estimation version of Chapter 25's "test where models disagree".

---

Previous: [Chapter 25 — Build a Model and Test It](/homepage/portfolio/tsmt/chapter-25/)

Next: [Chapter 27 — Check Units and Scaling](/homepage/portfolio/tsmt/chapter-27/)
