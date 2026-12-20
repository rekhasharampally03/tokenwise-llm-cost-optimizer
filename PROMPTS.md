# AI Intake Prompts and Output Schema

## 1. Purpose

TokenWise uses Google Gemini to convert natural-language descriptions of LLM workloads into structured data.

The AI intake feature reduces manual data entry by extracting workload information such as provider, model, request volume, token usage, task type, quality preference, caching, and batching.

The AI assistant is responsible only for data extraction. Cost calculations and optimization recommendations are handled separately by the deterministic TokenWise cost engine.

## 2. Model and Configuration

The production intake endpoint is implemented in:

`app/api/intake/route.ts`

| Configuration | Value |
|---|---|
| AI provider | Google Gemini |
| Model ID | `gemini-3.8-flash` |
| SDK | `@google/genai` |
| Response format | JSON |
| Temperature | 0.1 |
| Maximum output tokens | 2,048 |
| Input description limit | 4,000 characters |
| Minimum input length | 10 characters |

A low temperature is used to encourage consistent structured extraction rather than creative responses.

## 3. Complete Production Prompt

The following is the prompt currently used by the API route:

```text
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
```

The user's description is inserted dynamically at the end of the prompt.

## 4. Expected Output Schema

The response must contain a `workloads` array with between one and ten workload objects.

Each workload contains:

| Field | Type | Validation |
|---|---|---|
| provider | String | One of seven supported providers |
| model | String | 1–100 characters |
| requests | Integer | Greater than zero |
| inputTokens | Integer | Greater than zero |
| outputTokens | Integer | Greater than zero |
| task | String | One of six supported workload types |
| quality | String | One of three supported quality preferences |
| cacheShare | Number | Between 0 and 100 |
| batchShare | Number | Between 0 and 100 |

### Supported task values

- Chat
- Classification / Extraction
- Summarization
- Code Generation
- RAG / Q&A
- Agentic / Multi-step

### Supported quality values

- Must stay frontier
- Good enough
- Cheapest works

### Supported providers

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Groq
- Together AI

## 5. Zod Validation

The schemas are maintained in:

`lib/workload-schema.ts`

The application uses Zod to validate the generated JSON before returning it to the frontend.

The validation rules include:

- Provider must match one of the supported providers.
- Model name must be a non-empty string with a maximum length of 100 characters.
- Request and token counts must be positive integers.
- Task and quality must match the supported options.
- Cache and batch percentages must remain between 0 and 100.
- The response must contain between one and ten workloads.

Invalid JSON or schema violations are handled by the API error path rather than being accepted as valid workload data.

## 6. Model Catalogue Verification

Zod validates the structure and allowed values, but it does not establish whether a model exists in the TokenWise pricing catalogue.

The API therefore performs an additional check after schema validation.

It compares each extracted provider and model combination against `modelPrices` in `lib/pricing.ts`.

If a model is not present in the catalogue, the endpoint returns HTTP 422 with an error explaining that the user should select a supported model manually.

This prevents unsupported model suggestions from entering the cost calculation workflow.

## 7. Prompt Design Rationale

The prompt uses several constraints to improve extraction reliability:

| Prompt Decision | Reason |
|---|---|
| JSON-only output | Makes the response easier to parse programmatically. |
| Exact provider and task options | Reduces inconsistent category names. |
| Explicit numeric defaults | Allows extraction to continue when usage information is incomplete. |
| Percentage range of 0–100 | Keeps cache and batch inputs consistent with the application. |
| One to ten workloads | Limits the size of a single extraction response. |
| No invented model names | Reduces unsupported model suggestions. |
| Low temperature | Encourages more consistent structured responses. |

The defaults are assumptions, not verified measurements. Users should review and correct extracted values before running cost analysis.

## 8. Failed Approaches and Lessons Learned

During development, model extraction exposed an important catalogue consistency problem.

Gemini could suggest a model that was not included in the application's configured pricing catalogue. Even if the model name appeared plausible, the cost engine could not reliably calculate its cost using the available pricing data.

Initially, unsupported model suggestions created friction in the extraction workflow.

The final implementation adds a separate provider-and-model catalogue verification step. Unsupported combinations are rejected with a clear message, and users can continue through manual workload entry.

This approach separates three responsibilities:

1. Gemini extracts workload information.
2. Zod validates the response structure.
3. The pricing catalogue check verifies whether the selected model is supported.

The cost engine remains deterministic and does not rely on Gemini to calculate prices or savings.

## 9. Fallback and Error Handling

The API provides multiple safeguards:

- Invalid input receives HTTP 400.
- Excessive requests receive HTTP 429 through per-IP rate limiting.
- Daily AI budget exhaustion returns HTTP 429.
- AI budget reservation happens before the Gemini request.
- Unsupported models receive HTTP 422.
- Unexpected AI or parsing errors return HTTP 500 with instructions to use manual entry.

Manual workload entry remains available if AI extraction fails.

## 10. Security and Cost Controls

The intake endpoint includes:

- A maximum description length of 4,000 characters.
- A minimum description length of 10 characters.
- Per-IP rate limiting with a limit of five requests.
- SHA-256 hashing of IP information using a server-side salt before rate-limit storage.
- Daily AI budget reservation before calling Gemini.
- Bounded output generation with a maximum of 2,048 tokens.
- Server-side validation before returning extracted data.

The Gemini API key is read from the server-side environment variable `GEMINI_API_KEY` and is not included in the frontend response.

## 11. Limitations

- AI extraction may misunderstand ambiguous workload descriptions.
- Missing usage figures are replaced with defaults and must be reviewed.
- The default provider may be OpenAI when the description does not identify a provider.
- Model catalogue verification checks configured support, not actual provider availability at runtime.
- Valid JSON does not guarantee that extracted values accurately represent real usage.
- The AI does not independently benchmark model quality.
- Users remain responsible for reviewing extracted workloads before analysis.

## 12. Maintenance

When changing the intake feature:

1. Update the production prompt in `app/api/intake/route.ts`.
2. Update the Zod schemas in `lib/workload-schema.ts` if the output structure changes.
3. Update `tests/intake-schema.test.ts`.
4. Update this document to reflect the actual prompt and validation behavior.
5. Run lint, type-check, and automated tests.

**Last reviewed:** December 19, 2026.