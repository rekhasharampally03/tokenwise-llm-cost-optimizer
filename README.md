# TokenWise – LLM Cost Optimizer

**Stop overpaying for AI. Optimize your LLM costs.**

**Live Demo:** https://tokenwise-llm-cost-optimizer-41d1.vercel.app/  
**GitHub Repository:** https://github.com/rekhasharampally03/tokenwise-llm-cost-optimizer

TokenWise is an LLM cost optimization tool that helps businesses understand their API spending and estimate potential savings through model selection, intelligent routing, prompt caching, batch processing, and committed-use optimization assumptions.

It converts workload information into cost breakdowns, optimization recommendations, and shareable reports.

## Problem

Businesses may use expensive language models for workloads that could potentially be handled by more affordable alternatives.

Without workload-level visibility, unnecessary API spending can increase as application usage grows.

TokenWise addresses this problem by providing workload-based cost analysis and estimated optimization opportunities.

## Features

- Manage multiple LLM workloads.
- Support multiple model providers.
- Extract workload information from plain-English descriptions using Google Gemini.
- Manually enter and edit workload information.
- Persist workload inputs using localStorage.
- Perform deterministic token cost calculations.
- Generate model routing recommendations based on task and quality preferences.
- Estimate prompt caching and batch processing savings.
- Apply an assumed 20% Meterline commitment discount.
- Calculate monthly and annual savings estimates.
- Display optimization breakdowns and model comparisons.
- Store reports using Supabase.
- Generate unique public report links.
- Generate dynamic Open Graph report images and metadata.
- Capture leads using Supabase storage.
- Send email confirmations using Resend.
- Apply API rate limiting and daily AI budget reservations.

## Screenshots

Add at least three screenshots of the actual deployed application.

Save the images in `public/screenshots/` and update the paths below if your filenames differ.

| Screenshot | File |
|---|---|
| Main application / workload dashboard | `public/screenshots/dashboard.png` |
| Cost analysis and optimization results | `public/screenshots/results.png` |
| Public report page | `public/screenshots/report.png` |

![TokenWise Dashboard](public/screenshots/dashboard.png)

![TokenWise Cost Analysis](public/screenshots/results.png)

![TokenWise Public Report](public/screenshots/report.png)

## Demo Video

**Demo Video:** [Add your recorded demo video link here]

The demonstration should cover:
1. Entering workload information manually or through AI intake.
2. Running cost analysis.
3. Reviewing optimization recommendations.
4. Saving and opening a public report.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack framework |
| React | User interface |
| TypeScript | Application logic and type safety |
| Tailwind CSS | Styling |
| Supabase | PostgreSQL database and backend storage |
| Google Gemini | Natural-language workload extraction |
| Zod | Structured output validation |
| Resend | Email delivery |
| Recharts | Data visualization |
| Vitest | Automated testing |
| Vercel | Deployment |

## Getting Started

### Prerequisites

- Node.js 24 or compatible supported version
- npm
- Git
- Supabase project
- Google Gemini API key
- Resend account

### 1. Clone the repository

```bash
git clone https://github.com/rekhasharampally03/tokenwise-llm-cost-optimizer.git
```

### 2. Navigate into the project

```bash
cd tokenwise-llm-cost-optimizer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

Use `.env.example` as a reference.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
RATE_LIMIT_SALT=
```

Set the values using your own Supabase, Gemini, and Resend configurations.

Never commit `.env.local` or expose service-role credentials.

### 5. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 6. Run automated tests

```bash
npm test
```

### 7. Run lint and type checks

```bash
npm run lint
npx tsc --noEmit
```

### 8. Create a production build

```bash
npm run build
```

## Application Structure

```text
tokenwise-llm-cost-optimizer/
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
│   ├── workload-schema.ts
│   ├── email.ts
│   └── supabase/
├── tests/
│   ├── cost-engine.test.ts
│   └── intake-schema.test.ts
├── public/
├── .github/
│   └── workflows/
│       └── ci.yml
├── .env.example
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── RETRO.md
├── TESTS.md
└── package.json
```

## Cost Optimization Approach

TokenWise estimates savings using four optimization levers:

1. **Model routing:** Estimate savings by routing eligible workloads to lower-cost models.
2. **Prompt caching:** Estimate savings on eligible repeated input tokens.
3. **Batch processing:** Estimate savings from eligible batch requests.
4. **Committed-use assumption:** Apply an assumed additional 20% discount for the Meterline scenario.

The cost engine uses configured model pricing and deterministic calculations. Results are estimates, not guaranteed production savings.

## Pricing

Model prices are maintained in `lib/pricing.ts`.

Refer to `PRICING_SOURCES.md` for official provider pricing references, verification dates, and pricing assumptions.

Refer to `MODEL_TIERS.md` for model classifications and workload selection strategy.

## Testing

The project uses Vitest for automated testing.

**Current automated test suite: 15 passing tests across 2 test files.**

- 8 cost-engine tests.
- 7 AI intake schema validation tests.

Run the tests using:

```bash
npm test
```

Additional project checks include ESLint, TypeScript type checking, and production builds.

GitHub Actions runs the automated CI checks on pushes to the main branch.

See `TESTS.md` for test coverage and execution details.

## Engineering Tradeoffs

### 1. Deterministic cost engine instead of AI-based calculations

Gemini is used for natural-language extraction, while cost calculations are performed using application logic. This makes cost calculations more predictable and easier to test.

### 2. Configured pricing catalogue instead of live provider pricing retrieval

Model prices are maintained in a central catalogue. This avoids depending on multiple provider pricing APIs during every calculation, but requires periodic manual verification.

### 3. Manual entry alongside AI intake

AI extraction makes workload entry faster, while manual entry provides a fallback when extraction fails or produces unsupported model suggestions.

### 4. Supabase-backed reports with public identifiers

Reports can be stored and shared through unique public links. This simplifies report sharing, although public report access requires careful control over which information is stored and exposed.

### 5. Estimated optimization savings instead of guaranteed savings

TokenWise models routing, caching, batching, and commitment assumptions using configured inputs. Actual production savings depend on provider behavior, workload characteristics, and eligibility.

## Security

- Server-side environment variables protect API credentials.
- Public reports exclude lead contact information.
- API inputs are validated using Zod.
- Rate limiting is implemented for AI intake.
- Daily AI budget reservations help control usage.
- `.env.local` must remain outside version control.

## Important Limitations

- Provider pricing can change and must be reverified.
- Recommendations do not guarantee equivalent model quality.
- Actual caching and batch savings depend on provider eligibility.
- The Meterline 20% commitment discount is an assumption, not a confirmed offer.
- Production email delivery requires an appropriately verified sender domain.
- AI budget reservations are estimates rather than measurements from final provider invoices.
- Model recommendations are heuristic and should be evaluated against actual workload requirements.

## Project Status

The core application, deterministic cost engine, AI intake, report persistence, public reports, lead capture, and automated tests have been implemented.

The application is deployed on Vercel.

**Live Application:** https://tokenwise-llm-cost-optimizer-41d1.vercel.app/

For implementation details, architecture, pricing references, testing, and development history, refer to the supporting project documentation.