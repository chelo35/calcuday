---
title: Solar Panel ROI & Payback Period Calculator | CalcuDay
description: Calculate rooftop solar payback period, 25-year savings, and IRR from system cost, self-use & export rates. Model battery storage & rising tariffs.
h1: Rooftop Solar Panel ROI Calculator
lead: Solar panels are a long-term investment. See the year your system breaks even, how much it earns over its lifetime and how the answer changes with self-consumption and export rates.
---
## how | How to use it
1. Enter the system size in kWp, the installed price after quotes, and any grant or tax credit as a percentage.
2. Add the yearly yield per kWp for your location, your electricity rate and what the utility pays for exported power. Estimate how much of the solar output you use yourself.
3. Check the payback card and the cash-flow curve: the point where the line crosses zero is your break-even year. The yearly table shows production and savings for every year.

## formula | How the return is calculated
Each year is simulated separately so that panel ageing and price changes are captured:

```
production(y) = size × yield × (1 − degradation)^(y−1)
savings(y)    = (production × self-use × rate
               + production × (1 − self-use) × export rate
               − upkeep) × (1 + price rise)^(y−1)
cash flow     = −net cost + Σ savings
payback       = year the cumulative cash flow turns positive
IRR           = discount rate at which the cash flows sum to zero
```

Self-consumed solar power saves the full retail price; exported power only earns the export rate. That is why the share you use yourself drives the result more than almost anything else.

## example | Example: a 6 kWp system in the US
A **6 kWp** system costs **$16,800** with no incentive. At **1,350 kWh per kWp** it produces **8,100 kWh** in the first year. Half is used at home at $0.18 per kWh and half is exported at $0.06, minus $150 of upkeep, which saves **$822** in year one.

With power prices rising 3% a year and output falling 0.5%, the system pays for itself after **16 years and 10 months**. After 25 years the net gain is about **$10,868**, a total return of 64.7% and an IRR of **3.8% a year**.

Using 70% of the output yourself, for example by running the dishwasher and EV charger at midday, shortens payback to about 14 years.

## tips | Tips for a faster payback
- Shift loads into daylight hours: laundry, dishwasher, water heating and EV charging.
- Collect at least three quotes and compare price per watt, panel warranty and inverter brand.
- Budget for one inverter replacement after 10–15 years; add it to the upkeep figure if you want a cautious result.

## faq | Solar questions
### What yield should I use?
In the US, 1,200–1,600 kWh per kWp a year is typical, higher in the Southwest. PVWatts from NREL gives a free estimate for your address.

### Is a battery worth adding?
A battery raises self-use but costs several thousand dollars. Model it by raising the self-use share and adding the battery price to the installed cost.

### What is a good IRR for solar?
Anything above the interest you would earn on savings is attractive. Many systems with good self-use reach 6–10% a year.

### Does this include net metering?
Yes. With full net metering, set the export rate equal to your electricity rate.

### What is the average payback period for solar panels?
Most residential rooftop systems break even in 7 to 12 years depending on local electricity prices, sun yield, incentives, and how much power you consume directly during the day.
