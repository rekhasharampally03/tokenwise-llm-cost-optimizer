
export type WorkloadTask =
  | "Chat"
  | "Classification / Extraction"
  | "Summarization"
  | "Code Generation"
  | "RAG / Q&A"
  | "Agentic / Multi-step";

export type QualityLevel =
  | "Basic"
  | "Balanced"
  | "Advanced";

export type ModelPrice = {
  provider: string;
  model: string;
  modelId: string;
  tier: "Small" | "Mid-tier" | "Flagship";

  inputPerMillion: number;
  outputPerMillion: number;

  cachedInputPerMillion?: number;
  cacheWriteInputPerMillion?: number;

  batchInputPerMillion?: number;
  batchOutputPerMillion?: number;
  batchDiscount?: number;

  sourceUrl: string;
  lastVerified: string;
  pricingNotes?: string;

  supportedTasks?: WorkloadTask[];
  qualityLevel?: QualityLevel;
};

export const modelPrices: ModelPrice[] = [
  // OPENAI
  {
    provider: "OpenAI",
    model: "GPT-6 Luna",
    modelId: "gpt-6-luna",
    tier: "Small",
    inputPerMillion: 0.10,
    outputPerMillion: 0.50,
    cachedInputPerMillion: 0.01,
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard global pricing. Cached input pricing is separate from cache-write charges.",
  },
  {
    provider: "OpenAI",
    model: "GPT-6.2 Sol",
    modelId: "gpt-6.2-sol",
    tier: "Mid-tier",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.10,
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard global pricing. Cached input pricing is separate from cache-write charges.",
  },
  {
    provider: "OpenAI",
    model: "GPT-6.3 Astra",
    modelId: "gpt-6.3-astra",
    tier: "Flagship",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.40,
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard global pricing. Cached input pricing is separate from cache-write charges.",
  },

  // ANTHROPIC
  {
    provider: "Anthropic",
    model: "Claude Haiku 5.5",
    modelId: "claude-haiku-5-5",
    tier: "Small",
    inputPerMillion: 0.10,
    outputPerMillion: 0.50,
    cachedInputPerMillion: 0.01,
    batchInputPerMillion: 0.05,
    batchOutputPerMillion: 0.25,
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard and batch prices shown for prompts up to 100K input tokens. Higher rates apply above 100K.",
  },
  {
    provider: "Anthropic",
    model: "Claude Sonnet 5.5",
    modelId: "claude-sonnet-5-5",
    tier: "Mid-tier",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.10,
    batchInputPerMillion: 1,
    batchOutputPerMillion: 5,
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard pricing. Batch API offers a 50% discount on input and output.",
  },
  {
    provider: "Anthropic",
    model: "Claude Opus 5.5",
    modelId: "claude-opus-5-5",
    tier: "Flagship",
    inputPerMillion: 4,
    outputPerMillion: 20,
    cachedInputPerMillion: 0.20,
    batchInputPerMillion: 2,
    batchOutputPerMillion: 10,
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard pricing. Batch API offers a 50% discount on input and output.",
  },

  // GOOGLE GEMINI
  {
    provider: "Google Gemini",
    model: "Gemini 3.5 Flash-Lite",
    modelId: "gemini-3.5-flash-lite",
    tier: "Small",
    inputPerMillion: 0.30,
    outputPerMillion: 2.50,
    cachedInputPerMillion: 0.03,
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard paid-tier pricing. Context caching storage is charged separately. Batch pricing is not included.",
  },
  {
    provider: "Google Gemini",
    model: "Gemini 3.1 Pro",
    modelId: "gemini-3.1-pro-preview",
    tier: "Flagship",
    inputPerMillion: 2,
    outputPerMillion: 12,
    cachedInputPerMillion: 0.20,
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard pricing for prompts up to 200K tokens. Higher rates apply above 200K.",
  },

  // MISTRAL
  {
    provider: "Mistral",
    model: "Ministral 3 (3B)",
    modelId: "ministral-3b-latest",
    tier: "Small",
    inputPerMillion: 0.10,
    outputPerMillion: 0.10,
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard pricing. No cached-input or batch discount assumed.",
  },
  {
    provider: "Mistral",
    model: "Mistral Small 4",
    modelId: "mistral-small-latest",
    tier: "Mid-tier",
    inputPerMillion: 0.15,
    outputPerMillion: 0.60,
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard pricing. No cached-input or batch discount assumed.",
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
    lastVerified: "2026-12-18",
    pricingNotes: "Standard and cached-input pricing. No batch discount assumed.",
  },

  // DEEPSEEK
  {
    provider: "DeepSeek",
    model: "DeepSeek V4.1 Flash 1214",
    modelId: "deepseek-flash",
    tier: "Small",
    inputPerMillion: 0.30,
    outputPerMillion: 1.20,
    cachedInputPerMillion: 0.006,
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: "2026-12-18",
    pricingNotes: "Peak pricing. Off-peak input is $0.15 and output is $0.60. Peak cached input is $0.006.",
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
    lastVerified: "2026-12-18",
    pricingNotes: "Peak pricing. Off-peak input is $0.66 and output is $1.98. Peak cached input is $0.044.",
  },

  // GROQ
  {
    provider: "Groq",
    model: "GPT OSS 20B",
    modelId: "openai/gpt-oss-20b",
    tier: "Small",
    inputPerMillion: 0.17,
    outputPerMillion: 0.36,
    cachedInputPerMillion: 0.09,
    sourceUrl: "https://console.groq.com/docs/model/openai/gpt-oss-20b",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard production pricing with published cached-input pricing.",
  },
  {
    provider: "Groq",
    model: "GPT OSS 120B",
    modelId: "openai/gpt-oss-120b",
    tier: "Flagship",
    inputPerMillion: 0.33,
    outputPerMillion: 0.71,
    cachedInputPerMillion: 0.17,
    sourceUrl: "https://console.groq.com/docs/model/openai/gpt-oss-120b",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard production pricing with published cached-input pricing.",
  },

  // TOGETHER AI
  {
    provider: "Together AI",
    model: "Qwen3.8 Flash",
    modelId: "Qwen/Qwen3.8-Flash",
    tier: "Mid-tier",
    inputPerMillion: 0.15,
    outputPerMillion: 0.47,
    sourceUrl: "https://www.together.ai/pricing",
    lastVerified: "2026-12-18",
    pricingNotes: "Standard serverless inference pricing. No batch or caching discount assumed.",
  },
];
