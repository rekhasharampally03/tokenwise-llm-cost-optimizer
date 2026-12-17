# Pricing Sources and Verification

**Last verified:** December 17, 2026  
**Currency:** USD  
**Pricing unit:** USD per 1 million tokens (MTok)  
**Pricing basis:** Public API list prices, standard processing, unless stated otherwise.

## 1. OpenAI

Official sources:
- Pricing: https://developers.openai.com/api/docs/pricing
- Model catalogue: https://developers.openai.com/api/docs/models

Verified standard text-token prices:

| Model | API model ID | Input | Output | Cached input |
|---|---|---:|---:|---:|
| GPT-6 Luna | `gpt-6-luna` | $0.10 | $0.50 | $0.01 |
| GPT-6.1 Terra | `gpt-6.1-terra` | $1.00 | $5.00 | $0.05 |
| GPT-6.2 Sol | `gpt-6.2-sol` | $2.00 | $10.00 | $0.10 |
| GPT-6.3 Astra | `gpt-6.3-astra` | $8.00 | $40.00 | $0.40 |

Notes:
- Batch/Flex processing is priced at 50% of standard rates for eligible models.
- Prompt caching has separate cache-read and cache-write rates. Cache writes are not the same as cache reads.
- Longer prompts and regional processing can have different prices.
- The MVP estimates standard text input/output costs and does not include every possible tool or modality charge.

## 2. Anthropic

Official sources:
- API pricing: https://platform.claude.com/docs/en/about-claude/pricing
- Claude pricing: https://claude.com/pricing

Verified standard prices:

| Model | Input | Output |
|---|---:|---:|
| Claude Haiku 5.5 | $0.10 | $0.50 |
| Claude Sonnet 5.5 | $2.00 | $10.00 |
| Claude Opus 5.5 | $4.00 | $20.00 |

Notes:
- Haiku 5.5 has different prices for prompts exceeding 100,000 tokens.
- Prompt caching has separate cache-write and cache-read rates.
- The Batch API offers a 50% discount on eligible input and output token usage.
- The current MVP uses standard input/output prices and treats caching and batch savings as separate eligible optimizations.

## 3. Google Gemini

Official source:
- Gemini Developer API pricing: https://ai.google.dev/gemini-api/docs/pricing

Verified standard paid-tier prices:

| Model | API model ID | Input | Output | Cached input |
|---|---|---:|---:|---:|
| Gemini 4 Neon | `gemini-4-neon` | $3.00 | $15.00 | $0.15 |
| Gemini 4 Carbon | `gemini-4-carbon` | $4.00 | $20.00 | $0.20 |

Notes:
- The listed cached-input rates apply to implicit caching. Cache hits are not guaranteed.
- Explicit context caching is not supported for these Gemini 4 models.
- The paid-tier Batch API offers a 50% token-price reduction.
- Pricing and caching rules can change. The pricing page also announces a Gemini 4 cache-write pricing change effective January 12, 2027; this must be checked before updating the catalogue after that date.

## 4. Mistral

Official source:
- https://docs.mistral.ai/inference/pricing

Verified standard prices:

| Model | Input | Output | Cached input |
|---|---:|---:|---:|
| Ministral 3 (3B) | $0.10 | $0.10 | Not listed |
| Mistral Small 4 | $0.15 | $0.60 | Not listed |
| Mistral Large 4 | $0.70 | $2.10 | $0.07 |

Notes:
- Mistral's pricing page lists standard, batch, and priority processing categories. Do not assume a batch discount unless the applicable model's batch price is verified.
- Regional inference can carry a 10% premium.
- Do not apply a cached-input price to models for which the official page does not list one.

## 5. DeepSeek

Official source:
- https://api-docs.deepseek.com/quick_start/pricing/

Verified model IDs and prices:

| Model | API model ID | Peak input | Peak output | Peak cache-hit input |
|---|---|---:|---:|---:|
| DeepSeek V4.1 Flash | `deepseek-flash` | $0.30 | $1.20 | $0.006 |
| DeepSeek V4 Pro | `deepseek-v4-pro` | $1.32 | $3.96 | $0.044 |

Notes:
- DeepSeek has peak and off-peak rates. Off-peak prices are half the peak rates.
- Peak periods are defined by DeepSeek in UTC and can change.
- The catalogue uses peak prices as a conservative estimate.
- Cache-hit input is priced separately from cache-miss input.
- These figures do not include other separately billed services such as Search or Fetch API calls.

## 6. Groq

Official source:
- https://console.groq.com/docs/models

Verified production model prices:

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| GPT OSS 20B | `openai/gpt-oss-20b` | $0.17 | $0.36 |
| GPT OSS 120B | `openai/gpt-oss-120b` | $0.33 | $0.71 |

Notes:
- These are Groq-hosted inference prices, not prices for running the models on your own infrastructure.
- The listed production model prices are used for the MVP.
- Do not assume a caching or batch discount where the official source does not publish one.

## 7. Calculation assumptions

The MVP calculates standard monthly text-token cost as:

`(monthly input tokens / 1,000,000 × input price) + (monthly output tokens / 1,000,000 × output price)`

The calculator uses:
- Monthly request volume.
- Average input tokens per request.
- Average output tokens per request.
- The selected model's verified standard prices.

The following are not automatically included unless explicitly implemented:
- Taxes and currency conversion.
- Image, audio, video, embedding, and other non-text charges.
- Tool calls, web search, grounding, and other separately billed features.
- Regional processing premiums.
- Provider-specific minimum prompt sizes and cache eligibility.
- Negotiated enterprise discounts and account-specific pricing.

## 8. Pricing maintenance

- Use official provider documentation as the source of truth.
- Record the date each price was checked.
- Do not invent model IDs, prices, cache rates, or batch discounts.
- Recheck prices before each release.
- Keep the pricing data separate from the calculation logic.
- Save the pricing snapshot used for each generated report so historical estimates remain explainable.
- When a provider changes pricing, update the catalogue and its verification date together.