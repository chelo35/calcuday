---
title: Ohm’s Law Calculator: Volts, Amps, Watts & Ohms | CalcuDay
description: Calculate voltage, current (amps), resistance (ohms) and power (watts) from any two values. Free Ohm’s law tool with circuit sketch, examples and formulas.
h1: Ohm’s Law, Power & Resistance Calculator
lead: Four quantities, two equations. Give the calculator any two values and it finds the rest, then shows how much current the same power would need at other voltages.
---
## how | How to use it
1. Fill in exactly two fields, for example voltage and resistance. Leave the other two empty.
2. Read the four result cards. Values you entered say "your value", and calculated ones show the formula used.
3. Check the circuit sketch and the voltage chart, then use the formula table below if you want to work it by hand.

## formula | The two laws
Everything follows from two relationships:

```
Ohm’s law      V = I × R
power          P = V × I
combined       P = I² × R = V² ÷ R
               I = √(P ÷ R)     V = √(P × R)
```

Units: volts (V), amperes (A), ohms (Ω) and watts (W). The results switch to milli-, kilo- or mega- prefixes when that is easier to read, so 0.02 A shows as 20 mA.

## example | Example: a 12 V circuit and a 6 Ω load
A **12 V** battery is connected to a **6 Ω** heating element. The current is 12 ÷ 6 = **2 A**, and the power is 12² ÷ 6 = **24 W**, all of it turned into heat.

The same 24 W at **5 V** would need 4.8 A, at **120 V** only 0.2 A. That is why higher voltages let you use thinner wire for the same power.

A second check: a **2,000 W** kettle on a **230 V** supply draws **8.7 A**, and its element has about **26.5 Ω** when hot.

### Quick Ohm’s law reference table (V, A, Ω and W)
Common DC and resistive AC loads calculated online with **I = P ÷ V** and **R = V ÷ I**:

| Typical load | Voltage (V) | Power (W) | Current (A) | Resistance (Ω) |
| --- | --- | --- | --- | --- |
| USB charger | 5 V | 10 W | 2.0 A | 2.5 Ω |
| Car heater element | 12 V | 24 W | 2.0 A | 6.0 Ω |
| Space heater (US) | 120 V | 1,200 W | 10.0 A | 12.0 Ω |
| Electric kettle (EU) | 230 V | 2,000 W | 8.7 A | 26.5 Ω |

## tips | Tips
- Use the resistance at operating temperature. A cold bulb filament measures far lower than when lit.
- Power ratings on resistors are limits, not what they draw. Pick a resistor rated at least twice the calculated power.
- For an LED, subtract its forward voltage first and calculate the series resistor from the remaining voltage.
- Once you know the current in amps, size the conductor safely using the [wire size and voltage drop calculator](/wire-size-voltage-drop-calculator/).
- Want to estimate monthly kWh cost from watts and daily run time? Try the [appliance electricity cost calculator](/appliance-electricity-cost-calculator/).
- Planning rooftop DC/AC panels and inverters? Estimate payback in the [solar panel ROI calculator](/solar-panel-roi-payback-calculator/).

## faq | Questions
### Does Ohm’s law work for AC?
For purely resistive loads such as heaters and incandescent lamps, yes. Motors and electronics add reactance, so use impedance and the power factor.

### Why do I have to leave two fields empty?
Two values define the circuit completely. A third would either repeat information or contradict it.

### What is a typical resistance of the human body?
Roughly 1,000 Ω hand to hand with wet skin. At 230 V that would mean a dangerous 230 mA, which is why residual-current devices trip at 30 mA.

### How do you calculate amps from watts and volts?
Divide power in watts by voltage in volts: **I = P ÷ V**. For example, a **1,200 W** heater on a **120 V** circuit draws **10 A** (1,200 ÷ 120 = 10). On a **230 V** supply, the same 1,200 W draws about **5.2 A**.

### How does Ohm’s law work in a parallel circuit?
In a parallel circuit, every branch sees the **same voltage (V)**, while currents add up (**I total = I₁ + I₂ + …**). Apply **I = V ÷ R** to each resistor separately, or compute equivalent resistance first with **1 ÷ R eq = 1 ÷ R₁ + 1 ÷ R₂**.

### Does this Ohm’s law calculator cover 3-phase power?
No — standard Ohm’s law covers single-phase resistive and DC circuits. For balanced 3-phase AC loads, real power uses **P = √3 × V × I × power factor** (about 1.732 × line voltage × line current × cos φ).

### How do you calculate a voltage divider using Ohm’s law?
For two series resistors **R₁** and **R₂** across input voltage **V in**, total current is **I = V in ÷ (R₁ + R₂)**, and output voltage across **R₂** is **V out = V in × R₂ ÷ (R₁ + R₂)**.
