# Project Retrospective — TokenWise

## Project Overview

**Project:** TokenWise – LLM Cost Optimizer

TokenWise was built to help businesses understand their estimated LLM API spending and identify possible savings through model routing, prompt caching, batch processing, and commitment-based discounts.

## 1. What Was the Hardest Bug or Technical Challenge? How Did You Debug It?

The biggest challenge during TokenWise development was maintaining reliable pricing information for different LLM providers and models.

Unlike fixed application configuration, LLM pricing and model availability are dynamic. Official provider API documentation and pricing information can change over time. This creates a problem for a cost optimizer because even if the calculation logic is correct, outdated or missing pricing information can produce misleading estimates.

One issue we encountered was that GPT models could be suggested even when their pricing was not available in our configured pricing catalogue. Initially, unsupported models were rejected. This prevented incorrect cost calculations but also interrupted the user's workflow.

We examined the relationship between AI-generated workload information and the supported pricing entries. We recognized that the application should not assume prices for models that were not configured.

The improved approach allowed users to select from the available supported models rather than blocking the entire workload. This made the experience more practical while keeping cost calculations tied to known pricing entries.

The main lesson was that pricing accuracy is as important as calculation accuracy. A cost engine must clearly distinguish configured pricing from assumptions and should not silently invent missing values.

## 2. What Decision Did You Reverse During Development, and Why?

One important decision we reversed concerned how the application handled unsupported LLM models.

Our initial approach was to reject a workload whenever the selected or AI-extracted model was not available in the configured pricing catalogue. This was a safe approach from a calculation perspective because the application could not reliably estimate costs without pricing information.

However, it created a usability problem. A user could provide a valid workload description but still be prevented from continuing simply because the extracted model was not supported.

We reconsidered the experience and modified the flow to allow users to choose from the models available in our pricing catalogue.

This was a better balance between correctness and usability. Instead of allowing unsupported models to enter the cost engine or rejecting the entire workload, users could select a supported alternative.

We retained the principle that financial calculations must use configured pricing rather than invented values.

This decision taught us that a technically safe restriction is not always the best user experience. Good product design should help users recover from unsupported inputs without compromising the reliability of the underlying calculations.

## 3. How Did the AI Intake Prompt Evolve? What Failed Initially, and What Changed?

The AI intake feature was designed to convert natural-language descriptions of AI usage into structured workload information.

One problem appeared when a user described a workload involving GPT models. The AI extraction process could identify a model that was not available in our configured pricing catalogue. Although the extracted response might look reasonable, the application could not calculate a reliable cost for that model.

Initially, the application rejected unsupported models. This prevented unsupported pricing from entering the cost calculations, but it made the experience frustrating because users had to change their input before proceeding.

We improved the flow by making supported model selection available to users. Instead of treating an unsupported model as a reason to stop the entire workflow, the application could guide users toward models present in the configured catalogue.

We also used structured output validation with Zod and checked extracted model information against supported pricing entries.

For example, a description such as "I use GPT for customer-support conversations with around 10,000 monthly requests" illustrates the type of input where model availability must be checked before cost calculation.

The important improvement was not simply changing the wording of the prompt. It was improving the boundary between AI-generated information, application validation, and the final cost engine.

This taught us that AI extraction should be flexible, but financial calculations should remain deterministic and based on supported data.

## 4. Which AI Coding Tools Did You Use? What Did You Trust Them With, and What Did You Verify?

During development, I used ChatGPT and GitHub.

ChatGPT helped with coding assistance, understanding technical concepts, debugging errors, reviewing implementation approaches, and improving parts of the application. It was useful when dealing with Next.js, TypeScript, API routes, database integration, and testing.

GitHub was used for source-code management, commits, repository hosting, and GitHub Actions CI workflows. I used it to track changes and verify automated quality checks.

I did not use GitHub Copilot.

However, I learned that AI-generated suggestions should not automatically be treated as correct. One important example was the pricing issue involving GPT models. A model suggested or extracted by AI does not necessarily have a corresponding configured price. Accepting it without validation could result in incorrect cost estimates.

Therefore, I kept model availability checks and Zod validation in the application and used deterministic TypeScript logic for the actual financial calculations.

I also ran linting, TypeScript checks, automated tests, and production builds instead of assuming that generated code would work correctly.

The main lesson was to use AI tools to accelerate development while retaining responsibility for correctness, testing, security, and product decisions.

## 5. How Would You Rate Yourself?

| Area | Rating |
|---|---:|
| Discipline | 10/10 |
| Code Quality | 7–8/10 |
| Design | 9/10 |
| Problem Solving | 8/10 |
| Product Thinking | 8/10 |

**Discipline — 10/10**

I maintained consistent focus on completing the project and worked through technical challenges rather than abandoning difficult features. I also spent time checking the application through testing and production builds.

**Code Quality — 7–8/10**

I focused on separating the cost engine from AI extraction, using TypeScript and Zod validation, and writing automated tests. However, there is room for improvement in integration testing, test coverage, and maintainability.

**Design — 9/10**

I paid attention to making the application understandable and usable. The landing page, workload entry, results dashboard, visualizations, and public reports were designed to provide a connected experience.

**Problem Solving — 8/10**

I worked through dependency compatibility, Next.js behavior, Supabase integration, AI-generated structured output, and pricing limitations. Some solutions required revisiting earlier decisions.

**Product Thinking — 8/10**

I considered more than just implementing calculations. I included workload intake, report sharing, lead capture, email integration, and optimization recommendations. I also changed the unsupported-model experience after recognizing its impact on usability.

Overall, TokenWise helped me understand that building a useful product requires balancing technical correctness, user experience, business assumptions, and maintainability.

## Final Reflection

The most important learning from TokenWise was that an LLM cost optimizer is not simply a calculator that compares model prices. Pricing accuracy, model suitability, optimization assumptions, and user trust are equally important.

I also learned to separate AI-assisted extraction from deterministic financial calculations and to treat AI coding tools as assistants rather than unquestionable sources of truth.

There are still improvements to make, particularly around pricing updates, broader automated testing, real customer feedback, and production monitoring. These are the areas I would prioritize in the next iteration.