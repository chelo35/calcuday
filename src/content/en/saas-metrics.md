---
title: SaaS Churn, LTV & Valuation Calculator | CalcuDay
description: An online SaaS valuation calculator to model unit economics. Calculate LTV, churn, and CAC payback to project future ARR and company valuation.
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

### How monthly churn reshapes LTV, NRR & 5× ARR valuation
Holding the same 400 starting customers, $60 ARPA, 40 new customers/month, 1%/month expansion, and 80% gross margin over 24 months:

| Monthly churn | Customer ceiling | LTV | Yearly NRR | 24-mo ARR | Valuation (5× ARR) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1.5% | 2,667 | $3,200 | 94.0% | $996,098 | $4.98M |
| 2.0% | 2,000 | $2,400 | 88.4% | $927,695 | $4.64M |
| 3.0% | 1,333 | $1,600 | 78.2% | $808,170 | $4.04M |
| 4.0% | 1,000 | $1,200 | 69.0% | $708,285 | $3.54M |
| 5.0% | 800 | $960 | 60.9% | $624,592 | $3.12M |

## tips | Tips to improve the numbers
- Fight churn before buying growth. Each point of churn removed raises LTV and the customer ceiling at the same time.
- Aim for LTV:CAC of 3× or more and payback under 12 months; below that, growth burns cash faster than it returns.
- Annual plans with a discount lower churn and bring cash forward, which shortens effective payback.
- Building an AI-powered SaaS? Estimate per-request inference costs in the [LLM Token & API Cost Calculator](/llm-token-api-cost-calculator/) to protect your gross margin before setting pricing, or model reinvested profits with the [Compound Interest Calculator](/compound-interest-calculator/).

## faq | SaaS metrics questions
### What is a good monthly churn rate?
For small-business SaaS, 3–5% a month is common; mid-market tools target 1–2%, and enterprise contracts often stay below 1%.

### What is the difference between logo churn and revenue churn?
Logo churn counts lost customers; revenue churn counts lost MRR. With expansion, revenue churn can be negative even while customers leave.

### Which valuation multiple should I use?
Multiples depend on growth, retention, margins and the market mood. Private SaaS deals often land between 3× and 8× ARR; fast growers with net retention above 110% earn more.

### Why does LTV ignore expansion?
The simple formula keeps LTV conservative. Expansion is still included in the MRR projection, NRR and valuation.

### What is a healthy LTV to CAC ratio and payback period?
Most SaaS benchmarks look for an LTV:CAC ratio of 3× or higher and a CAC payback period under 12 months. Below 3×, customer acquisition eats too much margin; above 5×, you may actually be underinvesting in growth.

### How does churn create a customer ceiling?
As your customer base grows, the absolute number of accounts lost each month rises even if the churn percentage stays flat. Eventually monthly losses equal new customer additions (new customers divided by churn rate), stalling net growth until you lower churn or add more acquisition channels.
