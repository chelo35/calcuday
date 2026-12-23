---
title: Wire Size & Voltage Drop Calculator (NEC/DC) | CalcuDay
description: Calculate copper or aluminum wire size (AWG & mm²) and voltage drop for AC, 3-phase, DC & 12V circuits using NEC ampacity limits. Free & instant.
h1: Wire Size & Voltage Drop Calculator
lead: A wire must do two jobs: carry the current without overheating and deliver enough voltage at the far end. Long runs are usually decided by voltage drop, not ampacity.
---
## how | How to use it
1. Choose AWG or mm² sizes and the circuit type: single phase, three phase or DC for batteries and solar.
2. Enter the voltage, the load in amps or watts and the one-way length of the cable run. Choose copper or aluminum.
3. Set the voltage drop you will accept, typically 3%. The result is the smallest standard size that passes both checks; the table shows the sizes around it.

## formula | The checks behind the answer
The drop is calculated from conductor resistance at its operating temperature:

```
current          I = P ÷ (V × cos φ)          (× √3 for three phase)
voltage drop    ΔV = k × L × I × ρ × cos φ ÷ A
                k = 2 for single phase and DC, √3 for three phase
                ρ = 0.0209 Ω·mm²/m copper, 0.0339 aluminum (~70 °C)
drop %           = ΔV ÷ V × 100
loss in cable    = I² × resistance of all conductors
pick             = smallest size with ampacity ≥ I and drop % ≤ limit
```

AWG ampacities follow the NEC 75 °C column, including the 15/20/30 A limits for 14, 12 and 10 AWG copper.

## example | Example: a 15 A circuit 75 ft away
A shop outlet **75 ft** from the panel draws **15 A** at **120 V**. Ampacity alone would allow 14 AWG, but over that distance the drop is 5.7%.

12 AWG still drops 3.6%. **10 AWG** brings it down to **2.27%**, or 2.7 V, and wastes about 41 W as heat. That is the recommended size.

At **50 ft** the same load passes with 12 AWG at 2.4%. Distance, not current, changes the answer.

### Copper wire size & voltage drop chart (AWG, mm² & ampacity)
Reference drop for a **15 A, 120 V** single-phase copper cable run at ~70 °C (`k = 2`, `ρ = 0.0209 Ω·mm²/m`, NEC 75 °C ampacity):

| Wire gauge (AWG) | Area (mm²) | Max current (NEC 75 °C) | Drop at 50 ft (15.2 m) | Drop at 75 ft (22.9 m) |
| --- | --- | --- | --- | --- |
| 14 AWG | 2.08 mm² | 15 A | 3.83 % | 5.74 % |
| 12 AWG | 3.31 mm² | 20 A | 2.41 % | 3.61 % |
| 10 AWG | 5.26 mm² | 30 A | 1.51 % | 2.27 % |
| 8 AWG | 8.37 mm² | 50 A | 0.95 % | 1.43 % |
| 6 AWG | 13.3 mm² | 65 A | 0.60 % | 0.90 % |

## tips | Tips
- Measure the real cable route, including runs up and down walls, not the straight-line distance.
- Motors and compressors pull several times their running current at start. Size long feeds to them conservatively.
- For aluminum, use connectors and breakers rated AL/CU and the correct torque.
- Need to convert load watts into amps first? Use the [Ohm’s law calculator](/ohms-law-calculator/).
- Sizing rooftop DC array wiring or inverter feeds? Estimate full payback with the [solar panel ROI calculator](/solar-panel-roi-payback-calculator/).
- Checking monthly kWh cost for a heater, EV or workshop tool on this circuit? Try the [appliance electricity cost calculator](/appliance-electricity-cost-calculator/).

## faq | Wire size questions
### What voltage drop is acceptable?
The NEC recommends no more than 3% for a branch circuit and 5% in total from the service. Low-voltage DC systems often aim for 2–3%.

### Why is the length one way?
The formula already counts the return conductor with the factor k. Enter the distance from source to load.

### Can I use this for solar panels?
Yes. Choose DC and enter the array voltage and current. Low voltages need much thicker cable for the same power.

### Does this replace the electrical code?
No. Installation method, ambient temperature and bundling change ampacity. Check local code or an electrician for the final choice.

### How do I size wire for 12V DC circuits?
Select DC, enter 12 V, your load current and the one-way distance from battery to device, and keep voltage drop at 2–3%. Because current is higher at low voltage, 12V runs need thicker AWG gauge than 120V circuits of the same wattage.

### How much heat is lost in the cable?
Cable power loss (turned into heat) equals **I² × R**, where **R** is the total resistance of all conductors in the run. Oversizing the wire reduces both voltage drop and wasted energy.

### What conductor materials can I calculate for?
The cable sizing calculator supports both **copper** and **aluminum** conductors, switching between their real resistivities (`0.0209` vs. `0.0339 Ω·mm²/m` at operating temperature).

### Does the calculator account for conductor temperature?
Yes. Voltage drop is computed from conductor resistance at an operating temperature of roughly **70 °C** rather than cold 20 °C values, giving a more realistic margin under load.
