# Model Tiers and Selection Strategy

## 1. Purpose

TokenWise groups language models into three practical tiers to identify cost-saving alternatives while respecting workload quality requirements.

The tiers are recommendations for workload optimization, not universal rankings. Actual suitability depends on the task, prompt, output quality, latency, and benchmark results.

## 2. Model Tiers

| Tier | Description | Typical Workloads |
|---|---|---|
| Small | Lower-cost models optimized for speed and high-volume tasks | Classification, extraction, simple chat, routing |
| Mid-tier | Balanced models offering a combination of quality, speed, and cost | Summarization, general chat, RAG, moderate coding |
| Flagship | Higher-capability models for complex reasoning and demanding tasks | Complex coding, advanced reasoning, multi-step agents |

## 3. Provider Model Mapping

Model availability and pricing must be verified against official provider documentation before inclusion in the pricing catalogue.

| Provider | Small Tier | Mid-tier | Flagship |
|---|---|---|---|
| OpenAI | GPT-6 Luna | GPT-6.1 Terra | GPT-6.2 Sol / GPT-6.3 Astra |
| Anthropic | Claude Haiku 5.5 | Claude Sonnet 5.5 | Claude Opus 5.5 |
| Google Gemini | To be verified | To be verified | To be verified |
| Mistral | To be verified | To be verified | To be verified |
| DeepSeek | To be verified | To be verified | To be verified |
| Groq / Together AI | Hosted open-weight models to be verified | Hosted open-weight models to be verified | Hosted open-weight models to be verified |

## 4. Workload-Based Recommendations

| Workload Type | Preferred Tier | Reason |
|---|---|---|
| Classification / Extraction | Small | Usually follows structured instructions |
| Simple Chat | Small or Mid-tier | Depends on response complexity |
| Summarization | Small or Mid-tier | Depends on document complexity |
| Code Generation | Mid-tier or Flagship | Complex coding requires stronger capabilities |
| RAG / Q&A | Small or Mid-tier | Depends on retrieval quality and reasoning needs |
| Agentic / Multi-step | Mid-tier or Flagship | Complex tasks may require stronger reasoning |

## 5. Quality Constraints

TokenWise follows these rules when recommending alternatives:

- **Must stay frontier:** Do not recommend downgrading to a lower tier.
- **Good enough:** Consider lower-cost models when the workload is suitable.
- **Cheapest works:** Prioritize the lowest-cost eligible model, subject to provider support and task requirements.

A cheaper model is not automatically an acceptable replacement. Recommendations should be validated against the application's quality requirements.

## 6. Evidence and Limitations

Model classifications are based on provider descriptions, published capabilities, and intended use cases.

Official documentation:

- OpenAI: https://developers.openai.com/api/docs/pricing
- Anthropic: https://platform.claude.com/docs/en/about-claude/pricing
- Google Gemini: https://ai.google.dev/gemini-api/docs/pricing
- Mistral: https://docs.mistral.ai/inference/pricing
- DeepSeek: https://api-docs.deepseek.com/quick_start/pricing/
- Groq: https://console.groq.com/docs/models

This classification is an initial recommendation framework. It will be refined as model pricing, availability, and benchmark evidence are verified.

Last reviewed: December 17, 2026.
