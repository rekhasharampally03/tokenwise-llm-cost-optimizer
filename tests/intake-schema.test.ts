
import { describe, it, expect } from "vitest";
import { resultSchema } from "../lib/workload-schema";

const validWorkload = {
  provider: "OpenAI",
  model: "GPT-4o",
  requests: 100000,
  inputTokens: 1000,
  outputTokens: 500,
  task: "Chat",
  quality: "Good enough",
  cacheShare: 20,
  batchShare: 10,
};

describe("LLM intake output validation", () => {
  it("accepts valid structured workload output", () => {
    const result = resultSchema.safeParse({
      workloads: [validWorkload],
    });

    expect(result.success).toBe(true);
  });

  it("rejects an unsupported provider", () => {
    const result = resultSchema.safeParse({
      workloads: [
        { ...validWorkload, provider: "Unknown Provider" },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects invalid quality values", () => {
    const result = resultSchema.safeParse({
      workloads: [
        { ...validWorkload, quality: "Premium" },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects zero or negative usage values", () => {
    const result = resultSchema.safeParse({
      workloads: [
        { ...validWorkload, requests: 0 },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects caching and batching percentages above 100", () => {
    const result = resultSchema.safeParse({
      workloads: [
        { ...validWorkload, cacheShare: 120 },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects an empty workload list", () => {
    const result = resultSchema.safeParse({
      workloads: [],
    });

    expect(result.success).toBe(false);
  });

  it("rejects more than ten workloads", () => {
    const result = resultSchema.safeParse({
      workloads: Array(11).fill(validWorkload),
    });

    expect(result.success).toBe(false);
  });
});
