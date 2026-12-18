# Project Retrospective

## Project

TokenWise - LLM Cost Optimizer

## What Went Well

- Built a workload-based cost estimation experience.
- Added multiple LLM providers and model pricing entries.
- Implemented deterministic cost calculations.
- Added model routing, caching, and batch optimization logic.
- Integrated Gemini for plain-English workload extraction.
- Added Zod validation for AI-generated data.
- Integrated Supabase for report and lead persistence.
- Implemented public report URLs.
- Added dynamic Open Graph metadata and report images.
- Integrated Resend for lead confirmation emails.
- Added API rate limiting and AI budget reservations.
- Added automated cost-engine tests.

## Challenges

- Resolving dependency compatibility during Vitest setup.
- Handling Next.js 16 dynamic route and prerendering behavior.
- Integrating Supabase server-side operations.
- Managing AI-generated structured output.
- Preventing unsupported models from entering cost calculations.
- Ensuring that caching, batch processing, and routing do not
  double-count savings.

## Testing

The cost engine has eight automated tests.

The production build completed successfully during local testing.

Manual checks covered AI intake, report generation, public
report access, and lead email delivery in the test environment.

## Limitations

- Pricing entries require ongoing verification.
- Model recommendations are based on configured pricing and
  heuristic tiers, not independent quality benchmarks.
- The 20% committed-use discount is hypothetical.
- AI budget reservations estimate usage rather than measuring
  exact provider charges.
- Production email delivery requires a verified sending domain.
- Real customer feedback has not yet been collected.

## What Could Be Improved

- Add broader integration tests.
- Verify every model ID and price against provider documentation.
- Improve model quality comparisons.
- Add production analytics.
- Collect feedback from real users.
- Improve abuse protection and operational monitoring.

## Key Learning

Building a cost optimizer requires more than comparing model
prices. The assumptions behind token usage, model suitability,
caching, batch processing, and discounts must also be clear.

Transparent estimates are more useful than unsupported savings
claims.