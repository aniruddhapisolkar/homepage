---
title: "Experimental Physics"
---

How can you measure gravity with a string, a small weight, a ruler and a stopwatch?

## Design the measurement

For a pendulum swinging through a small angle, $T=2\pi\sqrt{L/g}$. Vary the length $L$ and measure the period $T$. Keep the bob, pivot and release angle fixed. Release without pushing.

Measure from the pivot to the bob’s center. Choose at least five well-spaced lengths. At each length, start timing as the bob passes the lowest point. Stop after ten complete cycles, counting crossings in the same direction. Repeat three times. Record $L$ in meters, each elapsed time in seconds, and the mean time divided by ten.

## Find the slope

Rearrange the model into a straight line before plotting.

$$
T^2=\frac{4\pi^2}{g}L
$$

Plot $T^2$ in s² vertically against $L$ in m horizontally. Use evenly spaced ticks and a scale that spreads out the data. Draw a best-fit line through the trend, allowing a nonzero intercept. Pick two widely separated points on the line to calculate its slope.

If the line passes through $(0.20,0.82)$ and $(0.80,3.22)$, then

$$
s=\frac{3.22-0.82}{0.80-0.20}=4.00\ \mathrm{s^2/m},\qquad
g=\frac{4\pi^2}{s}=9.87\ \mathrm{m/s^2}.
$$

## Test the conclusion

Repeated trials reveal random scatter. Timing ten cycles reduces the effect of reaction time on each period. Measuring every length to the bottom of the bob introduces a systematic offset that repetition cannot remove. Check the length reference if the intercept differs appreciably from zero.

Estimate the steepest and shallowest slopes consistent with the measurement uncertainties. If plausible slopes span 3.9 to 4.1 s²/m, then $g$ spans about 9.6 to 10.1 m/s². The larger slope gives the smaller value of $g$. This range includes 9.8 m/s², so the measurements agree with that value within their uncertainty.

Check the residuals, the measured values minus the fitted values. A curve in the residuals suggests the model or procedure needs another look.

The same method works for a discharging capacitor. Plot $\ln(V/V_0)$ against time. The slope is $-1/(RC)$, so a known resistance lets you measure capacitance.
