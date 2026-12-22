---
title: Savings Goal Calculator (With or No Interest) | CalcuDay
description: Calculate how much to save per month to hit any goal with or without interest, inflation, and yearly raises. Free year-by-year plan, no sign-up required.
h1: Savings Goal Calculator
lead: A house deposit, a car, a year off. Pick the target and the date, and the calculator tells you what to put aside every month, and how much of the goal interest will cover.
---
## how | How to use it
1. Enter the goal, what you have already saved toward it and how many years you have. Quarter years work, so 2.5 is thirty months.
2. Set the yearly return you expect on the money. A high-yield savings account, a bond fund and a stock fund give very different numbers, so be honest about risk over short periods.
3. If the price of the goal will rise, switch the goal to "in today's money" and enter inflation. The extra section lets you raise the deposit every year and choose whether you pay in at the start or end of the month.

## formula | How it is calculated
```
monthly rate i = (1 + yearly return)^(1/12) − 1
goal at date   = goal × (1 + inflation)^years      (only for today's money)
needed         = goal at date − savings × (1 + i)^n
deposit        = needed ÷ Σ (1 + raise)^year(t) × (1 + i)^(n − t)
```
The sum runs over every month t. Each deposit grows for the months it has left; a yearly raise multiplies later deposits.

## example | Example: $50,000 in five years
With **$5,000** saved and a **4.5 %** return, you need **$653 a month** for 60 months. That is roughly $151 a week.

You pay in $39,201 and start with $5,000; returns add the last **$5,799**, about 12 % of the final balance. With no return at all, the same goal would need **$750 a month**.

Want the goal to keep its buying power? Choose "in today's money" with 2.7 % inflation and the target becomes $57,125.

## tips | Tips
- For goals under three years, use a cash-like return. Stock markets can be down 20 % in exactly the year you need the money.
- Automate the transfer on payday. A deposit at the start of the month earns one month more interest than one at the end.
- If the monthly amount is out of reach, test a longer date or a 3 % yearly raise in step with your salary.

## faq | FAQ
### Should I include inflation?
If the goal is a price that will rise, such as a car or a tuition fee, yes. If it is a fixed sum, such as paying off a known debt, no.

### What return should I assume?
Use today's savings or money market rate for short goals. For ten years or more, a balanced portfolio's long-run average after fees is more realistic.

### Is tax counted?
No. Enter the return after tax if your interest is taxed, or the full return in a tax-free account.

### How much do I need to save per month for $10,000 in 1 year?
With no interest, divide $10,000 by 12 to get about **$834 a month** (roughly $192 a week). With a **4.5 %** annual return and deposits at the start of each month, the required amount drops to about **$814 a month**.
