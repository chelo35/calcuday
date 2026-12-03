---
title: Business Days Calculator – Working Days Between Two Dates | CalcuDay
description: Count business days between two dates or find the deadline N working days from now, skipping weekends and US federal holidays (or German, French, Spanish, Brazilian and Turkish ones).
h1: Business Days Between Two Dates
lead: Ten business days sound simple until a federal holiday lands in the middle. Pick two dates, or a start and a number of days, and get the exact count, the deadline and the working hours.
---
## how | How to use it
1. Choose whether you want the business days between two dates or the deadline after a number of working days.
2. Enter the dates, then pick the holiday calendar and which days count as the weekend.
3. Under options, decide whether the end date counts, subtract vacation days and set daily hours. The table lists every holiday in the period.

## formula | How it counts
The calculator walks through the calendar one day at a time:

```
calendar days = end − start + 1
business days = calendar days − weekend days − holidays on weekdays − days off
working hours = business days × hours per day
deadline      = the N-th working day, counting the start date as day 1
```

US federal holidays follow the official rules, including the observed Friday or Monday when the date falls on a weekend. Easter-based holidays elsewhere are computed for each year.

## example | Example: a first-quarter project
A team kicks off on Monday **January 4, 2027** and must deliver by Wednesday **March 31**. Those are 87 calendar days, 24 of them on weekends.

Two federal holidays fall inside: **Martin Luther King Jr. Day** on January 18 and **Washington's Birthday** on February 15. That leaves **61 business days**, or **488 working hours** at eight hours a day, about 12 working weeks.

Switch to deadline mode with **30 business days** and the same start, and the due date is **Tuesday, February 16**: 44 calendar days, because both holidays push it back.

## tips | Tips
- Contracts often say whether the first day counts. Here the start date is day 1; move it one day forward if your contract starts counting the next day.
- State holidays and company shutdowns are not included. Add them as extra days off.
- For shift work or six-day weeks, set the weekend to Sunday only.

## faq | FAQ
### Which US holidays are included?
The 11 federal holidays: New Year's Day, MLK Day, Washington's Birthday, Memorial Day, Juneteenth, Independence Day, Labor Day, Columbus Day, Veterans Day, Thanksgiving and Christmas.

### What happens when a holiday falls on a Saturday?
For US federal holidays the Friday before is the observed day off; for a Sunday it is the Monday after.

### Why is my result one day different from another site?
Usually because one tool counts the start or end date and the other does not. Use the end-date option to match.
