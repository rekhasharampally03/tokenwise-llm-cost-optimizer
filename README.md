# TokenWise – LLM Cost Optimizer

**Stop overpaying for AI. Optimize your LLM costs.**

TokenWise is a web application designed to help businesses understand their Large Language Model (LLM) spending and identify opportunities to reduce costs without unnecessarily compromising output quality.

Users can enter their AI workloads, analyze estimated monthly spending, and view a breakdown of their current LLM costs.

## Problem Statement

Businesses often use expensive frontier LLMs for tasks that could potentially be handled by smaller, more affordable models. This can lead to unnecessary API expenses as usage grows.

TokenWise aims to make LLM spending more transparent and help teams identify cost optimization opportunities.

## Current Features

- **Multiple Workload Input:** Add and manage multiple LLM workloads.
- **Provider Selection:** Select providers such as OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq and Together AI.
- **Workload Configuration:** Specify model, monthly requests, average input/output tokens, task type and quality requirements.
- **Local Persistence:** Preserve workload inputs across browser reloads using localStorage.
- **Cost Calculation:** Calculate estimated monthly input and output token costs using configured model pricing.
- **Results Dashboard:** View estimated monthly spending, request volume, token volume and workload-wise cost breakdown.
- **Database Foundation:** Supabase integration with initial reports and leads tables.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack web application framework |
| React | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling |
| Supabase | Database and backend foundation |
| Git & GitHub | Version control |

## Current Implementation Status

The project is being developed incrementally.

**Implemented**
- Application foundation and landing page
- Workload input interface
- Multiple workload management
- Browser-based workload persistence
- Basic deterministic cost calculation
- Results dashboard
- Supabase connectivity

**Planned**
- Plain-English workload intake using an LLM
- Model downgrade recommendations
- Prompt caching and batch processing optimization
- Intelligent model routing
- Savings comparison and visualization
- Email-based report saving
- Public shareable reports
- Rate limiting and API usage protection

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/rekhasharampally03/tokenwise-llm-cost-optimizer
```

Navigate to the project directory:

```bash
cd tokenwise1
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root and configure the required environment variables. Refer to `.env.example`.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
tokenwise1/
├── app/
│   ├── api/
│   │   └── health/
│   ├── workloads/
│   ├── results/
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── cost-engine.ts
│   ├── pricing.ts
│   └── supabase/
│       └── server.ts
├── public/
├── .env.example
├── README.md
└── package.json
```

## Cost Calculation

The current cost engine estimates monthly spending using:

- Monthly API request volume
- Average input tokens per request
- Average output tokens per request
- Configured input and output prices per million tokens

The calculation is deterministic for a given workload and pricing configuration. Pricing data should be verified against official provider sources and updated with a documented verification date.

## Security

- Environment variables are used for sensitive configuration.
- Secret database credentials must never be committed to GitHub.
- `.env.local` is excluded from version control.

## Project Goal

The goal of TokenWise is to build a practical LLM cost optimization platform that helps organizations make informed decisions about model selection, caching, batching and workload routing.

---

**Project:** TokenWise – LLM Cost Optimizer  
**Status:** In Development