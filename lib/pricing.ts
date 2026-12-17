
export type ModelPrice = {
  provider: string;
  model: string;
  modelId: string;
  tier: "Small" | "Mid-tier" | "Flagship";
  inputPerMillion: number;
  outputPerMillion: number;
  cachedInputPerMillion?: number;
  batchDiscount?: number;
  sourceUrl: string;
  lastVerified: string;
};

export const modelPrices: ModelPrice[] = [
  // OpenAI
  {
    provider: "OpenAI",
    model: "GPT-6 Luna",
    modelId: "gpt-6-luna",
    tier: "Small",
    inputPerMillion: 0.10,
    outputPerMillion: 0.50,
    cachedInputPerMillion: 0.01,
    batchDiscount: 0.5,
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "OpenAI",
    model: "GPT-6.2 Sol",
    modelId: "gpt-6.2-sol",
    tier: "Mid-tier",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.10,
    batchDiscount: 0.5,
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "OpenAI",
    model: "GPT-6.3 Astra",
    modelId: "gpt-6.3-astra",
    tier: "Flagship",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.40,
    batchDiscount: 0.5,
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },

  // Anthropic
  {
    provider: "Anthropic",
    model: "Claude Haiku 5.5",
    modelId: "claude-haiku-5-5",
    tier: "Small",
    inputPerMillion: 0.10,
    outputPerMillion: 0.50,
    cachedInputPerMillion: 0.01,
    batchDiscount: 0.5,
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Anthropic",
    model: "Claude Sonnet 5.5",
    modelId: "claude-sonnet-5-5",
    tier: "Mid-tier",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.10,
    batchDiscount: 0.5,
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Anthropic",
    model: "Claude Opus 5.5",
    modelId: "claude-opus-5-5",
    tier: "Flagship",
    inputPerMillion: 4,
    outputPerMillion: 20,
    cachedInputPerMillion: 0.20,
    batchDiscount: 0.5,
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-17",
  },

  // Google Gemini - global pricing
  {
    provider: "Google Gemini",
    model: "Gemini 4 Carbon",
    modelId: "gemini-4-carbon",
    tier: "Mid-tier",
    inputPerMillion: 4,
    outputPerMillion: 20,
    cachedInputPerMillion: 0.20,
    sourceUrl: "https://cloud.google.com/model-garden/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Google Gemini",
    model: "Gemini 4 Neon",
    modelId: "gemini-4-neon",
    tier: "Flagship",
    inputPerMillion: 3,
    outputPerMillion: 15,
    cachedInputPerMillion: 0.15,
    sourceUrl: "https://cloud.google.com/model-garden/pricing",
    lastVerified: "2026-12-17",
  },

  // Mistral
  {
    provider: "Mistral",
    model: "Ministral 3 (3B)",
    modelId: "ministral-3b-latest",
    tier: "Small",
    inputPerMillion: 0.10,
    outputPerMillion: 0.10,
    cachedInputPerMillion: 0.01,
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Mistral",
    model: "Mistral Small 4",
    modelId: "mistral-small-latest",
    tier: "Mid-tier",
    inputPerMillion: 0.15,
    outputPerMillion: 0.60,
    cachedInputPerMillion: 0.015,
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Mistral",
    model: "Mistral Large 4",
    modelId: "mistral-large-latest",
    tier: "Flagship",
    inputPerMillion: 0.70,
    outputPerMillion: 2.10,
    cachedInputPerMillion: 0.07,
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-17",
  },

  // DeepSeek - peak pricing
  {
    provider: "DeepSeek",
    model: "DeepSeek V4.1 Flash",
    modelId: "deepseek-flash",
    tier: "Small",
    inputPerMillion: 0.30,
    outputPerMillion: 1.20,
    cachedInputPerMillion: 0.006,
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: "2026-12-17",
  },
  {
    provider: "DeepSeek",
    model: "DeepSeek V4 Pro",
    modelId: "deepseek-v4-pro",
    tier: "Flagship",
    inputPerMillion: 1.32,
    outputPerMillion: 3.96,
    cachedInputPerMillion: 0.044,
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: "2026-12-17",
  },

  // Groq
  {
    provider: "Groq",
    model: "GPT OSS 20B",
    modelId: "openai/gpt-oss-20b",
    tier: "Small",
    inputPerMillion: 0.17,
    outputPerMillion: 0.36,
    sourceUrl: "https://console.groq.com/docs/models",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Groq",
    model: "GPT OSS 120B",
    modelId: "openai/gpt-oss-120b",
    tier: "Flagship",
    inputPerMillion: 0.33,
    outputPerMillion: 0.71,
    sourceUrl: "https://console.groq.com/docs/models",
    lastVerified: "2026-12-17",
  },
];
