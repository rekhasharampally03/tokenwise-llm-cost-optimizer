# Model Tiers and Selection Strategy

## 1. Purpose

TokenWise groups supported language models into three practical cost and capability tiers: Small, Mid-tier, and Flagship.

These tiers help users identify potentially cheaper alternatives based on workload type and their required quality level. They are heuristic classifications intended to support cost optimization, not benchmark-certified quality rankings.

## 2. Model Tier Classification

The following classifications are configured in `lib/pricing.ts`.

| Tier | Models | Selection Rationale |
|---|---|---|
| Small | GPT-6 Luna, Claude Haiku 5.5, Gemini 3.5 Flash-Lite, Ministral 3 (3B), DeepSeek V4.1 Flash 1214, GPT OSS 20B | Lower-cost options intended for simpler or high-volume workloads. |
| Mid-tier | GPT-6.2 Sol, Claude Sonnet 5.5, Mistral Small 4, Qwen3.8 Flash | Middle-ground options for workloads requiring a balance between cost and capability. |
| Flagship | GPT-6.3 Astra, Claude Opus 5.5, Gemini 3.1 Pro, Mistral Large 4, DeepSeek V4 Pro, GPT OSS 120B | Higher-cost or higher-capability options intended for more demanding workloads. |

These placements are based on the configured pricing catalogue, provider model descriptions, and product-level judgment. They do not represent the results of independent model benchmarks.

## 3. Supported Providers

The current pricing catalogue contains 15 model entries across seven providers:

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Groq
- Together AI

Model identifiers, configured prices, and official pricing references are maintained in `lib/pricing.ts` and documented in `PRICING_SOURCES.md`.

## 4. Workload-Based Selection Strategy

TokenWise considers six workload categories.

| Workload | Suggested Tier | Selection Reasoning |
|---|---|---|
| Chat | Small or Mid-tier | Basic conversations may not require the most expensive models. More complex conversations may benefit from stronger models. |
| Classification / Extraction | Small | Structured extraction and classification can often be handled by lower-cost models, subject to output validation. |
| Summarization | Small or Mid-tier | Straightforward summaries may use smaller models, while complex documents may need stronger capabilities. |
| Code Generation | Mid-tier or Flagship | Coding tasks can require reasoning, context handling, and reliable code generation. |
| RAG / Q&A | Small or Mid-tier | Simpler retrieval-based questions may use smaller models; complex questions may require stronger reasoning. |
| Agentic / Multi-step | Mid-tier or Flagship | Multi-step workflows may require more capable models to handle planning and complex instructions. |

These recommendations are starting points. Actual suitability depends on prompt complexity, context length, output requirements, and application-specific evaluation.

## 5. Quality Preferences

TokenWise provides three quality preferences:

### Must Stay Frontier

The current model is retained. Automatic model downgrade is disabled because the user prioritizes maintaining the selected model's capability.

### Good Enough

Mid-tier alternatives are considered when estimating potential savings while maintaining a reasonable capability level.

### Cheapest Works

Small-tier alternatives are considered where available. This preference prioritizes lower estimated cost over maximum model capability.

These preferences guide recommendations and do not guarantee equivalent output quality.

## 6. Routing Strategy

The routing recommendation uses workload type and quality preference to estimate the percentage of requests that may be suitable for lower-cost models.

Users can select automatic routing or specify a manual routing percentage.

The cost engine compares configured model prices and selects the cheapest eligible candidate within the recommended tier.

The resulting savings are estimates based on configured prices and routing assumptions. They do not guarantee that every request can be handled successfully by the selected alternative.

## 7. Sources and Judgment Notes

Model pricing and official provider references are maintained in `PRICING_SOURCES.md`.

The tier classifications use the following reasoning:

- Small models are generally positioned as lower-cost options for simpler tasks and higher-volume usage.
- Mid-tier models are intended to balance cost and capability.
- Flagship models are reserved for workloads where stronger reasoning or more demanding generation may be important.
- Workload recommendations are based on typical task requirements rather than verified benchmark equivalence.
- Price alone is not sufficient to determine model quality or suitability.

The classifications are product decisions and should be revisited as provider offerings, pricing, and model capabilities change.

## 8. Limitations

- Model tiers are heuristic classifications.
- The current catalogue does not contain model-specific benchmark scores.
- The `supportedTasks` and `qualityLevel` fields are defined in the TypeScript model but are not populated in the current model entries.
- No universal benchmark establishes that a cheaper alternative is equivalent to the original model.
- Users should evaluate alternatives using their own prompts, datasets, and quality requirements.
- Provider model availability and pricing may change over time.
- The application estimates cost savings; it does not guarantee production routing quality.

## 9. Maintenance

When adding or changing a model:

1. Update its pricing and tier in `lib/pricing.ts`.
2. Verify pricing against the official provider documentation.
3. Update `PRICING_SOURCES.md`.
4. Reconsider its workload suitability and tier placement.
5. Update this document when the selection strategy changes.

**Last reviewed:** December 19, 2026.