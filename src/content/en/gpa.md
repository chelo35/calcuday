---
title: Overall GPA & Final Grade Calculator | CalcuDay
description: Find your weighted GPA and the final exam percentage required to hit your goal. Supports 4.0, 100-point, and international grading scales.
h1: GPA & Final Exam Grade Calculator
lead: Two questions every term: where does my GPA stand, and what do I have to score on the final? Enter your courses and your current class grade to answer both.
---
## how | How to use it
1. Pick your grading scale and enter up to six courses with their grade points and credit hours. Leave unused rows empty.
2. Under the final exam section, enter your current grade in the class, how much the final counts and the grade you are aiming for.
3. Read the needed score on the cards. The chart shows the course grade for every possible final result, and the table lists them step by step.

## formula | How it is calculated
Both parts are weighted averages:

```
GPA           = Σ(grade points × credits) ÷ Σ credits
course grade  = current × (1 − w) + final × w
needed final  = (target − current × (1 − w)) ÷ w
```

Here w is the weight of the final as a decimal, so 25 % becomes 0.25. A needed score above the maximum means the target is out of reach; one below zero means it is already locked in.

## example | Example: a sophomore before finals week
Five courses: an A (4.0, 3 credits), an A− (3.7, 4 credits), a B+ (3.3, 3 credits), a B (3.0, 3 credits) and an A in a 1-credit lab. That is 49.7 quality points over 14 credits, a **GPA of 3.55**.

In calculus the student currently has **82 %**, the final is worth **25 %** and the goal is an **85** for the class. The needed score is (85 − 82 × 0.75) ÷ 0.25 = **94 %**. Passing with 60 is already guaranteed; even a zero on the final leaves 61.5.

A perfect final would lift the class grade to 86.5, so every point counts.

### Common US percentage to 4.0 GPA conversion table
Exact cutoffs vary by school, especially for plus and minus grades, so treat this table as a standard reference:

| Letter grade | Typical percentage | 4.0 scale points |
| --- | ---: | ---: |
| A | 93–100% | 4.0 |
| A− | 90–92% | 3.7 |
| B+ | 87–89% | 3.3 |
| B | 83–86% | 3.0 |
| B− | 80–82% | 2.7 |
| C+ | 77–79% | 2.3 |
| C | 73–76% | 2.0 |
| C− | 70–72% | 1.7 |
| D | 60–69% | 1.0 |
| F | Below 60% | 0.0 |

## tips | Tips
- Enter grade points, not letters: A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0 and so on. Check your school's table, as some give A+ 4.3.
- Pass/fail courses usually do not count toward GPA. Leave their credits empty.
- If the needed score is above 100, ask about extra credit or a curve before the exam, not after.
- Analyzing curved exam scores or class averages? Use the [Standard Deviation & Confidence Interval Calculator](/standard-deviation-confidence-interval-calculator/) to see where a score sits relative to the mean.

## faq | FAQ
### Is this my cumulative or semester GPA?
Whatever courses you enter. For a cumulative GPA, add a row with your previous GPA as the grade and your completed credits as its weight.

### Does it work for weighted high school GPAs?
Yes. Enter the weighted points (for example 5.0 for an A in an AP course) and choose the 4.0 scale; the math is identical.

### What if my class uses points instead of percentages?
Convert your current standing to a percentage first, or use the 0–100 scale with points that add up to 100.

### What is an 86.5% grade on a 4.0 GPA scale?
On most standard US college scales, 86.5% falls right between a B (3.0, typically 83–86%) and a B+ (3.3, typically 87–89%). Schools that round 86.5% up to 87% record it as a 3.3; schools that do not round record it as a 3.0.

### How are final exam grades calculated into a course percentage?
Multiply your current class percentage by the remaining weight (1 minus the final exam weight), then add your final exam score multiplied by the final exam weight. For example, an 82% going into a 25% final worth 94% gives (82 × 0.75) + (94 × 0.25) = 85%.
