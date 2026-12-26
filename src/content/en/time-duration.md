---
title: Hours Calculator & Weekly Timesheet | CalcuDay
description: Total your weekly work hours and calculate pay. Add shifts with lunch breaks, handle overnight shifts, and convert all times to decimal hours.
h1: Hours Calculator & Timesheet
lead: How long is 8:45 to 6:15? How many hours did you work this week, minus lunch? Type one shift per line and get the total in hours and minutes, decimal hours, overtime and pay.
---
## how | How to use it
1. Type each shift on its own line: an optional label such as "Mon", then the start and end time. 9:00 - 17:30, 9am - 5:30pm, 9.00 17.30 and 0900 1730 all work. For a single time difference, enter one line.
2. Set the unpaid break taken on each shift and from what shift length it applies, so a short Saturday morning is not cut. Rounding to 5, 6, 10 or 15 minutes copies common time-clock rules.
3. Open "Overtime and pay" to set the weekly overtime threshold, your hourly pay and the overtime multiplier.

## formula | How it is calculated
```
shift      = end − start            (+24 h if the end is before the start)
worked     = shift − break           (only if the shift is longer than the break limit)
decimal    = minutes ÷ 60            7 h 45 min = 7.75 h
overtime   = total − weekly threshold
pay        = regular hours × rate + overtime × rate × multiplier
```
An end time earlier than the start means the shift ended after midnight, so 22:00 to 06:00 counts as eight hours.

## example | Example: a five-day week
Monday and Tuesday 9:00 am to 5:30 pm, Wednesday 8:45 am to 6:15 pm, Thursday 9 to 5 and Friday 9 to 4, each with a 30-minute lunch.

That adds up to **39 hours**, or 39 h 0 min, averaging 7.8 hours a day. There is no overtime against a 40-hour week, and at **$25 an hour** the week pays **$975**.

| Day | Shift | Gross span | Unpaid lunch | Net decimal hours | Pay ($25/hr) |
| --- | --- | ---: | ---: | ---: | ---: |
| Mon | 9:00 am – 5:30 pm | 8.50 h | 30 min | 8.00 h | $200.00 |
| Tue | 9:00 am – 5:30 pm | 8.50 h | 30 min | 8.00 h | $200.00 |
| Wed | 8:45 am – 6:15 pm | 9.50 h | 30 min | 9.00 h | $225.00 |
| Thu | 9:00 am – 5:00 pm | 8.00 h | 30 min | 7.50 h | $187.50 |
| Fri | 9:00 am – 4:00 pm | 7.00 h | 30 min | 6.50 h | $162.50 |
| **Total** | **5 shifts** | **41.50 h** | **2.50 h** | **39.00 h** | **$975.00** |

## tips | Tips
- Payroll uses decimal hours. 7 h 45 min is 7.75 hours, not 7.45. The table shows both.
- Under US federal law, overtime is counted per workweek. A long Wednesday does not create overtime if the week stays under 40 hours, unless your state counts daily overtime.
- Rounding is allowed in the US only if it evens out over time. Rounding every punch in the employer's favor is not.
- Finish the rest of your payroll checks: price extra shifts in the [Overtime Pay Calculator](/overtime-pay-calculator/), estimate take-home deductions with the [Gross to Net Salary Calculator](/salary-calculator-gross-to-net/), or count working days between dates in the [Business Days Calculator](/business-days-calculator/).

## faq | FAQ
### How do I convert minutes to decimal hours?
Divide by 60. 15 minutes is 0.25, 30 is 0.5, 45 is 0.75, and 6 minutes is exactly 0.1.

### Can I calculate a night shift?
Yes. If the end time is earlier than the start time, the calculator assumes the shift crossed midnight.

### Can I paste times from a spreadsheet?
Yes, as long as each row has a start and an end time. Lines without two times are skipped and counted in the note.

### Can I use this hours calculator timesheet to calculate weekly pay and overtime?
Yes. Open the Overtime and pay section to enter your weekly overtime threshold (for example 40 hours), hourly pay rate, and overtime multiplier such as 1.5×. Regular and overtime hours are totaled automatically in decimal hours.

### Does the timesheet support time-clock rounding rules?
Yes. You can round clock-in and clock-out entries to the nearest 5, 6, 10, or 15 minutes to match standard payroll time-clock policies before subtracting unpaid lunch breaks.
