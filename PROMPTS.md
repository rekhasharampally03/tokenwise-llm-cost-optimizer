# AI Intake Prompts

## Purpose

TokenWise uses Gemini to convert a plain-English description of an
LLM workload into structured workload data.

The AI intake is an assistant for data entry. It does not calculate
costs or make final optimization decisions.

## Input

The user describes their workload in plain English.

Example:

"We use GPT models for customer support. We handle around
100,000 requests per month. Each request uses approximately
1,000 input tokens and 500 output tokens."

## Expected Output

The model should return structured JSON containing:

- Provider
- Model
- Monthly request count
- Average input tokens
- Average output tokens
- Workload task
- Quality requirement
- Cache share
- Batch share
- Routing share

## Prompt Requirements

The extraction prompt should instruct the model to:

1. Extract only information supported by the user's description.
2. Never invent exact usage figures.
3. Use clearly documented defaults when information is missing.
4. Return valid JSON without Markdown fences.
5. Keep provider and model names consistent with the supported catalogue.
6. Identify assumptions that require user review.
7. Avoid generating unsupported models.

## Validation

The API validates the generated response using Zod.

Additional validation checks ensure that provider and model
combinations exist in the TokenWise pricing catalogue.

Unsupported model suggestions are rejected and the user can
continue using manual workload entry.

## User Review

AI-generated workloads are displayed for review before analysis.
Users can edit the extracted values.

Manual entry remains available if AI extraction fails.

## Safety and Cost Controls

- Description length is limited to 4,000 characters.
- AI requests are rate-limited.
- Daily AI usage is subject to a budget reservation.
- API output is validated before being returned to the frontend.

## Important

The production prompt is maintained in:

`app/api/intake/route.ts`

Keep this document synchronized whenever the actual extraction
prompt or output schema changes.