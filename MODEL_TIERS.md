
# Model Tiers and Selection Strategy

## 1. Purpose

TokenWise groups supported language models into three practical cost tiers.

The purpose is to identify potentially cheaper alternatives while considering workload type and required quality.

These classifications are heuristic recommendations, not benchmark-certified quality rankings.

## 2. Model Tiers

| Tier | Description | Typical Workloads |
|---|---|---|
| Small | Lower-cost models for simpler, high-volume workloads | Classification, extraction, simple chat |
| Mid-tier | Balance of cost, speed, and capability | Summarization, general chat, RAG |
| Flagship | Higher-capability models for demanding workloads | Complex coding, advanced reasoning, agents |

## 3. Supported Providers

The pricing catalogue in `lib/pricing.ts` contains models from:

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Groq
- Together AI

The exact supported model names and prices are maintained in the pricing catalogue rather than duplicated here.

## 4. Workload-Based Recommendations

| Workload | Recommendation |
|---|---|
| Classification / Extraction | Small models may be sufficient |
| Simple Chat | Small or Mid-tier |
| Summarization | Small or Mid-tier |
| Code Generation | Mid-tier or Flagship |
| RAG / Q&A | Small or Mid-tier, depending on complexity |
| Agentic / Multi-step | Mid-tier or Flagship |

## 5. Quality Requirements

TokenWise supports three quality preferences:

### Must stay frontier

The current model is retained. Automatic model downgrade is disabled.

### Good enough

Mid-tier alternatives are considered.

### Cheapest works

Small-tier alternatives are considered where available.

## 6. Routing Strategy

The current routing recommendation uses task type and quality preference to estimate the percentage of requests that may be suitable for lower-cost models.

The user can select automatic routing or provide a manual routing percentage.

The cost engine compares configured prices and selects the cheapest eligible candidate within the recommended tier.

## 7. Important Limitations

- Model tiers are heuristic classifications.
- Price does not establish output quality.
- No universal benchmark proves that a recommended alternative is equivalent to the original model.
- Users should evaluate alternatives against their own prompts and quality requirements.
- Provider model availability and pricing may change.

## 8. Sources

Use the official provider documentation listed in `PRICING_SOURCES.md` to verify model availability and pricing.

Last reviewed: December 18, 2026.
