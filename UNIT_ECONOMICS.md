# Unit Economics

## Overview

TokenWise is designed as a free LLM cost estimation tool.

Its main operating costs come from AI-assisted workload intake
and application infrastructure.

## Cost Components

| Component | Purpose |
|---|---|
| Gemini API | Plain-English workload extraction |
| Supabase | Report and lead storage |
| Resend | Lead confirmation emails |
| Vercel | Application hosting |

Actual costs depend on usage, provider pricing, and selected plans.

## AI Usage Budget

The application includes a daily AI budget reservation mechanism.

Current implementation:

- Estimated reservation: $0.04 per AI request
- Daily reservation ceiling: $4.50
- Maximum reservations: 112 per day

The reservation is an application-level estimate, not an exact
measurement of Gemini billing.

Actual provider charges may differ based on token usage,
model pricing, and request behavior.

## LLM Cost Calculation

For a workload:

Input cost:

(input tokens / 1,000,000) × input price

Output cost:

(output tokens / 1,000,000) × output price

Total standard cost:

input cost + output cost

The engine can additionally account for supported caching and
batch pricing.

## Optimization Assumptions

The optimization engine evaluates:

- Model selection
- Model routing
- Prompt caching
- Batch processing
- A hypothetical 20% Meterline committed-use discount

The committed-use discount is an assumption used for estimation.
It is not a guaranteed Meterline offer.

## Revenue Model

Potential business value comes from qualified users requesting
a Meterline consultation.

No revenue, customer acquisition cost, or lifetime value is
claimed because these have not been measured.

## Future Measurements

Once real users are onboarded, useful metrics include:

- AI cost per analysis
- Infrastructure cost per report
- Lead conversion rate
- Cost per qualified lead
- Monthly active users
- Report generation volume