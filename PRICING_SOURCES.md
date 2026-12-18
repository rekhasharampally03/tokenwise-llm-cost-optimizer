# TokenWise – Pricing Sources and Verification
**Last catalogue verification date:** December 18, 2026  
**Currency:** USD  
**Pricing unit:** USD per 1 million tokens (MTok)  
**Pricing basis:** Configured standard API text-token prices.

## 1. Overview

TokenWise maintains model pricing in:

`lib/pricing.ts`

Each model entry contains:

- Provider
- Display model name
- API model identifier
- Model tier
- Standard input price
- Standard output price
- Optional cached-input price
- Optional batch input and output prices
- Official pricing source URL
- Last verification date
- Pricing notes

The catalogue contains 15 model entries across seven providers.

Prices are configuration values used for estimates. They must be checked against the linked provider documentation before production use.

## 2. OpenAI

Official source:

https://developers.openai.com/api/docs/pricing

| Model | API Model ID | Input | Output | Cached Input |
|---|---|---:|---:|---:|
| GPT-6 Luna | `gpt-6-luna` | $0.10 | $0.50 | $0.01 |
| GPT-6.2 Sol | `gpt-6.2-sol` | $2.00 | $10.00 | $0.10 |
| GPT-6.3 Astra | `gpt-6.3-astra` | $8.00 | $40.00 | $0.40 |

Notes:

- Standard and cached-input rates are stored separately.
- Cache-write prices are not configured in the current catalogue.
- Batch rates are not configured for these entries.

## 3. Anthropic

Official source:

https://platform.claude.com/docs/en/about-claude/pricing

| Model | Input | Output | Cached Input | Batch Input | Batch Output |
|---|---:|---:|---:|---:|---:|
| Claude Haiku 5.5 | $0.10 | $0.50 | $0.01 | $0.05 | $0.25 |
| Claude Sonnet 5.5 | $2.00 | $10.00 | $0.10 | $1.00 | $5.00 |
| Claude Opus 5.5 | $4.00 | $20.00 | $0.20 | $2.00 | $10.00 |

Notes:

- Batch input and output prices are explicitly configured.
- Higher prompt-length pricing may apply depending on the model and provider rules.
- Cache-write charges are not included in the current calculation.
- Verify prompt caching eligibility and batch pricing before using these estimates for procurement decisions.

## 4. Google Gemini

Official source:

https://ai.google.dev/gemini-api/docs/pricing

| Model | API Model ID | Input | Output | Cached Input |
|---|---|---:|---:|---:|
| Gemini 3.5 Flash-Lite | `gemini-3.5-flash-lite` | $0.30 | $2.50 | $0.03 |
| Gemini 3.1 Pro | `gemini-3.1-pro-preview` | $2.00 | $12.00 | $0.20 |

Notes:

- The catalogue uses standard paid-tier pricing.
- Context caching storage may be charged separately.
- Batch rates are not configured.
- Higher context-length pricing may apply.

## 5. Mistral

Official source:

https://docs.mistral.ai/inference/pricing

| Model | API Model ID | Input | Output | Cached Input |
|---|---|---:|---:|---:|
| Ministral 3 (3B) | `ministral-3b-latest` | $0.10 | $0.10 | Not configured |
| Mistral Small 4 | `mistral-small-latest` | $0.15 | $0.60 | Not configured |
| Mistral Large 4 | `mistral-large-latest` | $0.70 | $2.10 | $0.07 |

Notes:

- No batch discount is configured for these entries.
- Cached-input optimization is enabled only for Mistral Large 4 in the current catalogue.

## 6. DeepSeek

Official source:

https://api-docs.deepseek.com/quick_start/pricing/

| Model | API Model ID | Peak Input | Peak Output | Peak Cached Input |
|---|---|---:|---:|---:|
| DeepSeek V4.1 Flash 1214 | `deepseek-flash` | $0.30 | $1.20 | $0.006 |
| DeepSeek V4 Pro | `deepseek-v4-pro` | $1.32 | $3.96 | $0.044 |

Notes:

- The configured prices represent peak pricing.
- Off-peak rates may differ.
- Cached-input rates are configured separately.
- Batch prices are not configured.

## 7. Groq

Official sources:

https://console.groq.com/docs/model/openai/gpt-oss-20b

https://console.groq.com/docs/model/openai/gpt-oss-120b

| Model | API Model ID | Input | Output | Cached Input |
|---|---|---:|---:|---:|
| GPT OSS 20B | `openai/gpt-oss-20b` | $0.17 | $0.36 | $0.09 |
| GPT OSS 120B | `openai/gpt-oss-120b` | $0.33 | $0.71 | $0.17 |

Notes:

- These are hosted inference prices.
- Cached-input prices are configured separately.
- Batch prices are not configured.

## 8. Together AI

Official source:

https://www.together.ai/pricing

| Model | API Model ID | Input | Output |
|---|---|---:|---:|
| Qwen3.8 Flash | `Qwen/Qwen3.8-Flash` | $0.15 | $0.47 |

Notes:

- Standard serverless inference prices are configured.
- Cached-input and batch discounts are not configured.

## 9. Cost Calculation Assumptions

Standard monthly token cost:

```text
Input Cost =
(Total Input Tokens / 1,000,000) × Input Price

Output Cost =
(Total Output Tokens / 1,000,000) × Output Price

Total Cost =
Input Cost + Output Cost
```

### Prompt caching

The engine estimates savings on the configured percentage of input tokens when a cached-input price is available.

The calculation does not currently include separate cache-write or cache-storage charges.

### Batch processing

Batch savings are calculated using configured batch input and output rates.

Only models with batch prices in the catalogue receive batch savings.

### Model routing

The cost engine compares configured model prices and estimates the cost of routing an eligible share of requests to a cheaper model.

This is a price-based estimate, not a guarantee of equivalent model quality.

### Meterline commitment assumption

The cost engine applies an additional assumed 20% discount after model routing, caching, and batch optimization.

This is a scenario assumption for the assignment. It is not a verified Meterline commercial offer.

## 10. Exclusions and Limitations

The current estimates may not include:

- Taxes and currency conversion.
- Image, audio, video, and embedding charges.
- Tool calls and separately billed API features.
- Cache-write and cache-storage charges.
- Regional processing premiums.
- Provider-specific minimum prompt requirements.
- Enterprise negotiated prices.
- Actual production usage patterns and token distributions.

## 11. Pricing Maintenance

Before updating the catalogue:

1. Check the official provider pricing page.
2. Confirm the model name and API identifier.
3. Verify standard input and output rates.
4. Check cached-input eligibility and rates.
5. Check batch rates where applicable.
6. Update `lastVerified` in `lib/pricing.ts`.
7. Update this document to match the code.
8. Run unit tests and the production build.

Pricing should be rechecked before each production release.
