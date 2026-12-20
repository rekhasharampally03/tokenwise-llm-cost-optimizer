
import { z } from "zod";

export const workloadSchema = z.object({
  provider: z.enum([
    "OpenAI",
    "Anthropic",
    "Google Gemini",
    "Mistral",
    "DeepSeek",
    "Groq",
    "Together AI",
  ]),
  model: z.string().min(1).max(100),
  requests: z.number().int().positive(),
  inputTokens: z.number().int().positive(),
  outputTokens: z.number().int().positive(),
  task: z.enum([
    "Chat",
    "Classification / Extraction",
    "Summarization",
    "Code Generation",
    "RAG / Q&A",
    "Agentic / Multi-step",
  ]),
  quality: z.enum([
    "Must stay frontier",
    "Good enough",
    "Cheapest works",
  ]),
  cacheShare: z.number().min(0).max(100),
  batchShare: z.number().min(0).max(100),
});

export const resultSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(10),
});
