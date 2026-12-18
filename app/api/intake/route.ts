
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { createHash } from "crypto";
import { supabase } from "../../../lib/supabase/server";
import { modelPrices } from "../../../lib/pricing";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const workloadSchema = z.object({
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

const resultSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(10),
});

export async function POST(request: Request) {
  try {
    // 1. Per-IP rate limiting
    const forwardedFor = request.headers.get("x-forwarded-for");

    const ip =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const salt = process.env.RATE_LIMIT_SALT;

    if (!salt) {
      throw new Error("Rate limit configuration missing.");
    }

    const ipHash = createHash("sha256")
      .update(`${salt}:${ip}`)
      .digest("hex");

    const { data: allowed, error: rateLimitError } =
      await supabase.rpc("check_rate_limit", {
        p_ip_hash: ipHash,
        p_limit: 5,
      });

    if (rateLimitError) throw rateLimitError;

    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }

    // 2. Validate user input
    const body = await request.json();
    const description = body.description;

    if (
      typeof description !== "string" ||
      description.trim().length < 10 ||
      description.length > 4000
    ) {
      return NextResponse.json(
        { error: "Description must contain 10–4000 characters." },
        { status: 400 }
      );
    }

    // 3. Reserve daily AI budget BEFORE calling Gemini
    const { data: budgetAllowed, error: budgetError } =
      await supabase.rpc("reserve_ai_budget");

    if (budgetError) {
      console.error("AI budget reservation error:", budgetError);

      return NextResponse.json(
        { error: "AI service temporarily unavailable." },
        { status: 503 }
      );
    }

    if (!budgetAllowed) {
      return NextResponse.json(
        {
          error:
            "Daily AI usage limit reached. Please try again tomorrow or use manual workload entry.",
        },
        { status: 429 }
      );
    }

    // 4. Prepare extraction prompt
    const prompt = `
You are a workload extraction assistant for TokenWise,
an LLM cost optimization tool.

Extract every distinct LLM workload from the user's description.

Return ONLY valid JSON in this exact format:
{
  "workloads": [
    {
      "provider": "OpenAI",
      "model": "Exact model name",
      "requests": 100000,
      "inputTokens": 1000,
      "outputTokens": 500,
      "task": "Chat",
      "quality": "Good enough",
      "cacheShare": 0,
      "batchShare": 0
    }
  ]
}

Rules:
- Supported providers: OpenAI, Anthropic, Google Gemini,
  Mistral, DeepSeek, Groq, Together AI.
- Use only exact task and quality options.
- Convert percentages to numbers from 0 to 100.
- If caching or batching is not mentioned, use 0.
- Do not invent model names.
- Use a reasonable default for missing usage numbers:
  requests: 1000
  inputTokens: 1000
  outputTokens: 500
  task: Chat
  quality: Good enough
- If provider is unclear, use OpenAI.
- Return between 1 and 10 workloads.
- Do not include explanations outside JSON.

User description:
${description}
`;

    // 5. Call Gemini with bounded output
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.1,
        maxOutputTokens: 2048,
      },
    });

    const generatedText = response.text;

    if (!generatedText) {
      throw new Error("Gemini returned an empty response.");
    }

    // 6. Validate structured output
    const parsed = JSON.parse(generatedText);
    const validated = resultSchema.parse(parsed);

    // 7. Verify models against our pricing catalogue
    const unsupportedModels = validated.workloads
      .filter(
        (workload) =>
          !modelPrices.some(
            (item) =>
              item.provider === workload.provider &&
              item.model.toLowerCase() === workload.model.toLowerCase()
          )
      )
      .map((workload) => ({
        provider: workload.provider,
        model: workload.model,
      }));

    if (unsupportedModels.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Some extracted models are not supported. Please select supported models manually.",
          unsupportedModels,
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      ...validated,
    });
  } catch (error) {
    console.error("AI intake error:", error);

    return NextResponse.json(
      {
        error:
          "AI intake is temporarily unavailable. Please use manual workload entry.",
      },
      { status: 500 }
    );
  }
}
