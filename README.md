
# TokenWise – LLM Cost Optimizer
https://tokenwise-llm-cost-optimizer-41d1.vercel.app/

**Stop overpaying for AI. Optimize your LLM costs.**

TokenWise helps businesses understand their LLM API spending and estimate potential savings through model selection, intelligent routing, prompt caching, batch processing, and committed-use optimization assumptions.

## Problem

Businesses often use expensive models for workloads that may be handled by more affordable alternatives. Without workload-level visibility, unnecessary LLM spending can increase as application usage grows.

TokenWise provides a workload-based cost analysis and optimization approach.

## Features

- Multiple LLM workload management.
- Support for multiple model providers.
- Plain-English workload extraction using Google Gemini.
- Manual workload entry and editing.
- Persistent workload inputs using localStorage.
- Deterministic token cost calculations.
- Model routing recommendations based on task and quality requirements.
- Prompt caching and batch processing estimates.
- Assumed 20% Meterline commitment discount.
- Monthly and annual savings estimates.
- Optimization breakdown and model comparisons.
- Supabase-backed report storage.
- Unique public report links.
- Dynamic Open Graph report images and metadata.
- Lead capture with Supabase storage.
- Email confirmation using Resend.
- API rate limiting and estimated daily AI budget reservations.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack framework |
| React | User interface |
| TypeScript | Application logic |
| Tailwind CSS | Styling |
| Supabase | PostgreSQL database |
| Google Gemini | Natural-language extraction |
| Zod | Schema validation |
| Resend | Email delivery |
| Recharts | Data visualization |
| Vitest | Unit testing |
| Vercel | Deployment target |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Supabase account
- Google Gemini API key
- Resend account

### Installation

Clone the repository:

```bash
git clone https://github.com/rekhasharampally03/tokenwise-llm-cost-optimizer.git
```

Navigate into the project:

```bash
cd tokenwise1
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create `.env.local` in the project root.

Use `.env.example` as a reference.

Required variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

If your application uses `RATE_LIMIT_SALT`, configure that server-side variable as well.

Never commit `.env.local` or expose service-role credentials.

### Run Locally

```bash
npm run dev
```

Open:

http://localhost:3000

### Run Tests

```bash
npm test
```

### Production Build

```bash
npm run build
```

## Application Structure

```text
tokenwise1/
├── app/
│   ├── api/
│   │   ├── health/
│   │   ├── intake/
│   │   ├── leads/
│   │   └── reports/
│   ├── report/
│   │   └── [publicId]/
│   ├── results/
│   ├── workloads/
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── cost-engine.ts
│   ├── pricing.ts
│   ├── email.ts
│   └── supabase/
├── tests/
│   └── cost-engine.test.ts
├── public/
├── .env.example
├── ARCHITECTURE.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
└── package.json
```

## Cost Optimization Approach

TokenWise estimates savings using four optimization levers:

1. **Model routing:** Route eligible workloads to lower-cost models.
2. **Prompt caching:** Estimate savings on eligible repeated input tokens.
3. **Batch processing:** Estimate savings on eligible batch requests.
4. **Committed-use assumption:** Model a 20% additional discount for the Meterline scenario.

The results are estimates, not guaranteed production savings.

## Pricing

Model prices are maintained separately in `lib/pricing.ts`.

Refer to `PRICING_SOURCES.md` for provider documentation, assumptions, and verification details.

## Testing

The project uses Vitest for automated cost-engine unit tests.

Current test suite: 8 passing tests.

Run:

```bash
npm test
```

## Security

- Server-side environment variables protect API credentials.
- Public reports exclude lead contact information.
- API inputs are validated.
- Rate limiting and daily AI budget reservations are implemented.
- `.env.local` must remain outside version control.

## Important Limitations

- Pricing can change and must be reverified.
- Recommendations do not guarantee equivalent model quality.
- Actual caching and batch savings depend on provider eligibility.
- The Meterline 20% commitment discount is an assumption, not a confirmed offer.
- Production email delivery requires an appropriately verified sender domain.
- AI budget reservations are estimated rather than measured from final provider invoices.

## Project Status

Core application, cost engine, AI intake, report persistence, public reports, lead capture, and automated cost-engine tests have been implemented.

Deployment and production verification are separate release steps.
