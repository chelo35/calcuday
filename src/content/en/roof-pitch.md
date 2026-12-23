---
title: Roof Pitch & Area Calculator (Degrees & x/12) | CalcuDay
description: Calculate roof area with pitch and overhang in sq ft or m², convert x/12 to degrees, and estimate shingle bundles, rafters & ridge caps. Instant.
h1: Roof Pitch, Area & Materials Calculator
lead: A sloped roof is always bigger than the floor it covers. Enter the building footprint and the pitch to get the true roof area and a material list for gable, hip or shed roofs.
---
## how | How to use it
1. Choose the roof shape and enter the building length, width and eave overhang.
2. Enter the pitch as rise per 12, in degrees or in percent. The first card converts it to the other forms.
3. Open the materials group to set bundles per square, underlayment roll size, ridge caps and prices. The material list and edge lengths update instantly.

## formula | How roof area is found
For a roof with one pitch on every plane, the area depends only on the footprint and the angle:

```
angle θ        = arctan(rise ÷ 12)        or degrees / percent
plan area      = (length + 2 × overhang) × (width + 2 × overhang)
roof area      = plan area ÷ cos θ
run            = half the width (gable, hip) or the full width (shed)
ridge height   = run × tan θ
rafter         = run ÷ cos θ
hip length     = √(2 × run² + ridge height²)
bundles        = roof area × (1 + waste) ÷ 100 × bundles per square
```

This holds for hip roofs too: the triangular ends slope at the same angle, so they add exactly the same factor.

## example | Example: a 40 × 30 ft house with a 6/12 gable
With a **12 in** overhang the footprint becomes 42 × 32 ft, or 1,344 ft². A **6/12 pitch** is **26.6°**, and dividing by its cosine gives **1,503 ft²** of roof.

With 10% waste at three bundles per square you need **50 bundles** of shingles and **two rolls** of 1,000 ft² underlayment, about **$2,490** in materials at the default prices.

The ridge sits **8 ft** above the eaves, each rafter is **17.9 ft** long, and there are 84 ft of eaves for gutters.

### Roof pitch multiplier & shingle bundle chart (42 × 32 ft = 1,344 ft² footprint)
Assumes **16 ft run** (gable/hip), **10% waste**, and **3 shingle bundles per square** (100 ft²):

| Roof pitch (x/12) | Angle (°) | Area multiplier | True roof area | Bundles (+10%) | Ridge height |
| --- | --- | --- | --- | --- | --- |
| 2/12 | 9.5° | 1.014× | 1,363 ft² | 45 bundles | 2.7 ft |
| 3/12 | 14.0° | 1.031× | 1,385 ft² | 46 bundles | 4.0 ft |
| 4/12 | 18.4° | 1.054× | 1,417 ft² | 47 bundles | 5.3 ft |
| 5/12 | 22.6° | 1.083× | 1,456 ft² | 49 bundles | 6.7 ft |
| 6/12 | 26.6° | 1.118× | 1,503 ft² | 50 bundles | 8.0 ft |
| 8/12 | 33.7° | 1.202× | 1,615 ft² | 54 bundles | 10.7 ft |
| 10/12 | 39.8° | 1.302× | 1,749 ft² | 58 bundles | 13.3 ft |
| 12/12 | 45.0° | 1.414× | 1,901 ft² | 63 bundles | 16.0 ft |

### Related construction calculators
- Need to convert degrees, grade %, ratio 1:x, and x/12 quickly? Use the [slope calculator](/slope-calculator-degrees-percent/).
- Pouring footings, slabs, or garage floors? Estimate bags and volume with the [concrete calculator](/concrete-calculator-bags/).
- Planning interior finishes after roofing? Check quantities in the [paint, flooring & tile calculator](/paint-flooring-tile-calculator/).

## tips | Tips
- Measure pitch on a rafter tail or the gable edge with a level and a tape: hold the level 12 in out and measure down.
- Valleys, dormers and chimneys add cuts. Use 15% waste on complicated roofs.
- Most shingles need at least a 4/12 pitch. Below 2/12, use a membrane roof instead.

## faq | Roof questions
### What is a roofing square?
100 square feet of roof. Standard architectural shingles come three bundles to a square.

### How do I convert 6/12 to degrees?
Take the arctangent of 6 ÷ 12: 26.6°. 4/12 is 18.4°, 8/12 is 33.7° and 12/12 is 45°.

### Does the area include the overhang?
Yes. Overhangs are covered too, so they belong in the material count.

### Why don’t hip and gable roofs differ in area?
At the same pitch and overhang they cover the same footprint at the same slope. Hips change the edge lengths and cuts, not the surface.

### How do you calculate roof area with pitch and overhang?
Add twice the overhang to both building length and width to get the plan area, then divide by the cosine of the roof angle. On a 6/12 roof (26.6°), multiply the plan area by roughly 1.118.

### How do you calculate the rafter length?
Divide the horizontal run (half the building width for a gable/hip roof, or full width for a shed roof) by the cosine of the roof angle (`run ÷ cos θ`). In the 42 × 32 ft example at 6/12, each rafter is **17.9 ft**.

### How is the ridge height determined?
Multiply the horizontal run by the tangent of the pitch angle (`run × tan θ`). On a 16 ft run with a 6/12 pitch (`tan θ = 0.5`), the ridge sits **8 ft** above the eaves.

### What is the formula for hip length on a hip roof?
For a square-corner hip roof with equal pitches on every plane, hip length equals `√(2 × run² + ridge height²)`. This is always longer than the common rafter length.
