---
title: Early Loan Repayment & Prepayment Calculator | CalcuDay
description: Calculate interest saved from a one-time lump-sum loan prepayment after any penalty. Compare shortening the term vs investing the cash. Free & instant.
h1: Loan Early Repayment & Penalty Calculator
lead: Paying down a loan early is a guaranteed return, but some lenders charge a penalty and the cash could also be invested. This calculator puts the three numbers side by side.
---
## how | How to use it
1. Enter what you still owe, the yearly interest rate and the months left. Your latest statement has all three.
2. Type the lump sum you could pay now and choose what happens next: keep the same payment and finish sooner, or keep the end date and pay less each month.
3. Open the penalty section if your lender charges one. A percentage of the amount, a number of months of interest, the lower of the two (the French rule) or a fixed fee are all covered. To weigh investing instead, set an expected yearly return in the last section.

## formula | How it is calculated
```
payment       = balance × r ÷ (1 − (1 + r)^−n)        r = rate ÷ 12
keep payment  → same payment on (balance − lump sum), schedule runs until paid
keep end date → new payment on (balance − lump sum) over n months
interest saved = interest without − interest with
net saving    = interest saved − penalty
break-even    = first month where interest saved so far ≥ penalty
```
For the invest-or-prepay verdict both choices spend the same cash today. Prepaying frees money every month, which is invested; investing puts the lump sum and the avoided penalty to work at once. Both are valued at the original end date.

## example | Example: $20,000 off a $200,000 loan
At 6.5 % with 240 months left the payment is $1,491. Paying **$20,000** now and keeping the payment ends the loan **43 months sooner** and saves **$45,027** of interest.

If you keep the end date instead, the payment drops to **$1,342** and the saving is **$15,788**. Against a 5 % investment, prepaying comes out ahead by about **$17,900** in the shorter-term case, because the loan costs more than the investment earns.

### Lump-sum early repayment comparison ($200,000 loan · 6.5% · 240 months left)
Base monthly payment: **$1,491/mo**. Compare shortening the term (keeping the same payment) vs lowering the monthly payment (keeping the original end date):

| Lump-sum payment | Keep payment: months cut | Keep payment: interest saved | Keep end date: new payment | Keep end date: interest saved |
| --- | --- | --- | --- | --- |
| $5,000 | 11 months | $12,748 | $1,454/mo | $3,947 |
| $10,000 | 23 months | $24,424 | $1,417/mo | $7,894 |
| $20,000 | 43 months | $45,027 | $1,342/mo | $15,788 |
| $30,000 | 62 months | $62,575 | $1,267/mo | $23,681 |
| $50,000 | 94 months | $90,581 | $1,118/mo | $39,469 |

### Related loan and investing calculators
- Planning ongoing extra monthly payments on a home loan? Use the [mortgage calculator](/mortgage-calculator/).
- Weighing a lump-sum payoff against long-term compounding? Model returns with the [compound interest calculator](/compound-interest-calculator/).
- Prioritizing multiple credit cards or personal loans? Try the [debt payoff calculator](/debt-payoff-calculator/).

## tips | Tips
- Compare like with like. The loan rate here is nominal; a yearly investment return is effective. A 6.5 % loan actually costs about 6.7 % a year.
- Keep an emergency fund before prepaying. Money sent to the lender is hard to get back.
- Many lenders let you prepay a set share each year without any fee. Check the contract before paying a penalty you could avoid.

## faq | FAQ
### Is it better to shorten the term or lower the payment?
Shortening the term saves far more interest. Lowering the payment gives breathing room in the budget. The KPI cards show both effects.

### Do US mortgages have prepayment penalties?
Most don't. Some loans made before 2014 or non-qualified mortgages do, typically a percentage in the first few years.

### Does prepaying lower my tax deduction?
If you deduct mortgage interest, less interest means a smaller deduction, so the after-tax saving is somewhat lower.

### Should I make a one-time lump-sum payment or invest the money?
Compare the loan's interest rate against your expected after-tax investment return. Prepaying gives a guaranteed return equal to the interest rate (minus any penalty), so it usually wins when the loan rate is higher than a safe investment yield.

### How much interest can I save by paying $20,000 off a $200,000 loan?
On a $200,000 balance at 6.5% with 240 months left, paying **$20,000** now and keeping the **$1,491** monthly payment finishes the loan **43 months sooner** and saves **$45,027** in interest (before any prepayment penalty).

### What happens to my monthly payment if I keep the original end date?
If you recast or keep the original end date instead of shortening the term, your monthly payment drops — in the $20,000 example above, from **$1,491** down to **$1,342/mo** — and total interest saved is **$15,788**.

### Is the loan interest rate directly comparable to an investment return?
Not quite: the loan rate is **nominal** (monthly compounding), while an annual investment return is typically **effective**. A **6.5%** nominal loan rate actually costs about **6.7%** per year effectively.
