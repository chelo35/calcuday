---
title: LLM Token & API Cost Calculator – OpenAI, Claude, Gemini, Grok, DeepSeek | CalcuDay
description: Estimate your monthly AI API bill from tokens per request and traffic. Compare GPT, Claude, Gemini and DeepSeek prices side by side, with caching and batch discounts.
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

Caching half of the prompt drops the month to **$669**; batch pricing halves it to **$420**. The same traffic would cost about $1,680 on Opus 5.5 and $42 on the cheapest small models (GPT-6 Luna and Claude Haiku 5.5 tie).

## tips | Tips to cut the bill
- Trim output first. Ask for short, structured answers; every saved output token is worth 3–6 input tokens.
- Put the long, unchanging part of the prompt first so it can be cached, and keep it byte-for-byte identical between calls.
- Route easy requests to a small model and escalate only the hard ones; a two-tier setup often costs a third of using the flagship everywhere.

## faq | Questions about AI API pricing
### How many tokens is a word?
For English text, 1,000 tokens is roughly 750 words. Other languages, code and tables usually need more tokens per word, and each provider uses its own tokenizer, so measure a few real requests.

### Do reasoning or thinking tokens count?
Yes. Hidden reasoning is billed as output on all four providers. If your model thinks before answering, add those tokens to the output figure.

### Are these prices current?
They are list prices copied from the official pricing pages on the date shown under the results. Providers change rates often, so check before you sign a large contract.

### Why is DeepSeek cheaper at night?
DeepSeek charges half price outside its peak hours. Choose the batch / off-peak option to model jobs you can schedule then.
