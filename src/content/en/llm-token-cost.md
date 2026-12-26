---
title: LLM Token & API Cost Calculator | CalcuDay
description: Find the cost per token for LLMs like Claude, GPT, and Gemini. Calculate monthly API bills based on input/output tokens, caching, and batch pricing.
h1: AI LLM Token & API Cost Calculator
lead: Describe one typical request and how often it runs. The calculator prices the same workload on 32 current models from OpenAI, Anthropic, Google, xAI, Mistral, Alibaba, DeepSeek, Amazon and Meta, so you can see the bill before you pick a model.
---
## how | How to use it
1. Pick the model you plan to use and enter the tokens one request sends (prompt, system text, documents, chat history) and the tokens it gets back.
2. Set the number of requests per day and active days per month. If part of the prompt repeats, enter the share served from the prompt cache; choose batch pricing for work that can wait.
3. Read the cards, then scan the bar chart: every model runs the identical workload, so the bars are a fair price comparison. The table lists the per-million rates used.

## formula | How the cost is calculated
Providers bill input and output tokens separately, per million tokens. Cached input is billed at a much lower rate:

```
cost per request = (input × (1 − cache share) × input price
                  + input × cache share × cached price
                  + output × output price) ÷ 1,000,000
monthly cost     = cost per request × requests per day × days
batch / off-peak = monthly cost × 0.5
```

Some models switch to a higher rate card once a single prompt passes a threshold (Gemini 3.1 Pro above 200K tokens, Claude Haiku 5.5 above 100K). The calculator applies the right card automatically, based on your input size. All rates are kept in one dated price file, shown under the results.

## example | Example: a support chatbot on Claude Sonnet 5.5
Each answer reads **3,000 input tokens** (instructions plus the conversation) and writes **800 tokens**. At **2,000 requests a day** for 30 days that is 60,000 calls and **228 million tokens a month**.

On Claude Sonnet 5.5 ($2 in / $10 out) one request costs $0.014, so the month comes to **$840**, or **$14 per 1,000 requests**. Output is only a fifth of the tokens but **57.1% of the bill**, because it is five times dearer per token.

Caching half of the prompt drops the month to **$669**; batch pricing halves it to **$420**. The same traffic would cost about $1,680 on Opus 5.5 and only $34.20 on the cheapest model, Ministral 3 8B.

### Caching and batch impact (Claude Sonnet 5.5, 60,000 requests/month)
| Billing mode | Cost per 1,000 requests | Monthly API bill | Savings vs standard |
| --- | ---: | ---: | ---: |
| Standard (no cache) | $14.00 | $840.00 | Baseline |
| 50% input cached ($0.10/M) | $11.15 | $669.00 | −20.4% |
| 80% input cached ($0.10/M) | $9.44 | $566.40 | −32.6% |
| Batch / off-peak (50% off) | $7.00 | $420.00 | −50.0% |
| Batch + 50% input cached | $5.58 | $334.50 | −60.2% |

## tips | Tips to cut the bill
- Trim output first. Ask for short, structured answers; every saved output token is worth 3–6 input tokens.
- Put the long, unchanging part of the prompt first so it can be cached, and keep it byte-for-byte identical between calls.
- Route easy requests to a small model and escalate only the hard ones; a two-tier setup often costs a third of using the flagship everywhere.
- Check self-hosting and unit economics too: compare API spend against dedicated hardware in the [GPU VRAM Calculator for LLM Serving](/gpu-vram-calculator-llm/) and test how token cost affects gross margin in the [SaaS Churn & LTV Calculator](/saas-churn-ltv-valuation-calculator/).

## faq | Questions about AI API pricing
### How many tokens is a word?
For English text, 1,000 tokens is roughly 750 words. Other languages, code and tables usually need more tokens per word, and each provider uses its own tokenizer, so measure a few real requests.

### Do reasoning or thinking tokens count?
Yes. Hidden reasoning is billed as output on all four providers. If your model thinks before answering, add those tokens to the output figure.

### Are these prices current?
They are list prices copied from the official pricing pages on the date shown under the results. Providers change rates often, so check before you sign a large contract.

### Why is DeepSeek cheaper at night?
DeepSeek charges half price outside its peak hours. Choose the batch / off-peak option to model jobs you can schedule then.

### How does prompt caching reduce my monthly LLM API bill?
Cached input tokens are billed at a steep discount compared with fresh input tokens. In the 60,000-request Claude Sonnet 5.5 example above, caching 50% of the prompt lowers the monthly bill from $840 to $669 (saving 20.4%), and caching 80% drops it to $566.40.

### Do LLM providers charge higher rates for very long prompts?
Yes. Several models switch to a higher pricing tier once a single request crosses a context threshold—for example, Gemini 3.1 Pro above 200K input tokens and Claude Haiku 5.5 above 100K. The calculator applies the matching rate card automatically based on your prompt size.
