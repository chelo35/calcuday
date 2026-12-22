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
