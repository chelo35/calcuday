---
title: SaaS Churn, LTV & Valuation Calculator – MRR, CAC Payback | CalcuDay
description: Calculate ARR, customer lifetime value, LTV:CAC, CAC payback and net revenue retention, project MRR with churn and new sales, and value the business on an ARR multiple.
h1: SaaS Churn, LTV & Valuation Calculator
lead: Churn is the number that quietly decides a subscription company’s ceiling. Enter today’s customers and pricing to see the unit economics, where MRR is heading and what the business could be worth.
---
## how | How to use it
1. Enter paying customers, average monthly revenue per account (ARPA), monthly churn and the new customers you win each month.
2. Add net expansion (upsells minus downgrades), gross margin and what it costs to win one customer (CAC).
3. Pick a valuation multiple and a horizon. Compare the MRR line with the “churn halved” line, then open the monthly table.

## formula | The SaaS formulas
The projection moves month by month; the unit economics use steady-state formulas:

```
MRR          = customers × ARPA            ARR = MRR × 12
customers’   = customers × (1 − churn) + new customers
LTV          = ARPA × gross margin ÷ monthly churn
LTV:CAC      = LTV ÷ CAC
CAC payback  = CAC ÷ (ARPA × gross margin)   in months
NRR (yearly) = ((1 − churn) × (1 + expansion))^12
valuation    = ARR at the horizon × multiple
```

Because lost customers grow with the base, growth slows until new sales equal churn. That ceiling is new customers ÷ churn: 40 a month at 3% churn tops out near 1,333 customers.

## example | Example: a B2B tool with 400 customers
The company has **400 customers paying $60 a month**: MRR is $24,000 and **ARR $288,000**. It loses **3%** of customers a month, wins **40 new ones**, grows revenue per customer by 1% a month and keeps an 80% gross margin.

One customer brings $48 of gross profit a month and stays about 33 months, so **LTV is $1,600**. With a **CAC of $450**, LTV:CAC is **3.6×** and the acquisition cost is earned back in about **9 months**. Net revenue retention is 78.2% a year.

After **24 months** the base is about 884 customers and ARR reaches $808,170. At **5× ARR** the business would be valued near **$4.04 million**. Halving churn to 1.5% doubles LTV to $3,200 and lifts the valuation to about $4.98 million with the same sales effort.

## tips | Tips to improve the numbers
- Fight churn before buying growth. Each point of churn removed raises LTV and the customer ceiling at the same time.
- Aim for LTV:CAC of 3× or more and payback under 12 months; below that, growth burns cash faster than it returns.
- Annual plans with a discount lower churn and bring cash forward, which shortens effective payback.

## faq | SaaS metrics questions
### What is a good monthly churn rate?
For small-business SaaS, 3–5% a month is common; mid-market tools target 1–2%, and enterprise contracts often stay below 1%.

### What is the difference between logo churn and revenue churn?
Logo churn counts lost customers; revenue churn counts lost MRR. With expansion, revenue churn can be negative even while customers leave.

### Which valuation multiple should I use?
Multiples depend on growth, retention, margins and the market mood. Private SaaS deals often land between 3× and 8× ARR; fast growers with net retention above 110% earn more.

### Why does LTV ignore expansion?
The simple formula keeps LTV conservative. Expansion is still included in the MRR projection, NRR and valuation.
