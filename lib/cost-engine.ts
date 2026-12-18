
import { modelPrices } from "./pricing";

export type Workload = {
  id: number;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: string;
  quality: string;
  cacheShare: number;
  batchShare: number;
  routingShare: number;
  useAutomaticRouting: boolean;
};

type Pricing = (typeof modelPrices)[number];

const METERLINE_COMMITMENT_DISCOUNT = 0.20;

function findModel(provider: string, model: string) {
  return modelPrices.find(
    (item) =>
      item.provider === provider &&
      item.model.toLowerCase() === model.trim().toLowerCase()
  );
}

export function calculateModelCost(
  workload: Workload,
  pricing: Pricing
) {
  const totalInputTokens =
    workload.requests * workload.inputTokens;

  const totalOutputTokens =
    workload.requests * workload.outputTokens;

  const cacheShare =
    Math.min(100, Math.max(0, workload.cacheShare)) / 100;

  const batchShare =
    Math.min(100, Math.max(0, workload.batchShare)) / 100;

  // Apply caching to the selected share of input tokens.
  const cachedInputTokens =
    pricing.cachedInputPerMillion !== undefined
      ? totalInputTokens * cacheShare
      : 0;

  const nonCachedInputTokens =
    totalInputTokens - cachedInputTokens;

  // Standard costs before optimization.
  const standardInputCost =
    (totalInputTokens / 1_000_000) *
    pricing.inputPerMillion;

  const outputCost =
    (totalOutputTokens / 1_000_000) *
    pricing.outputPerMillion;

  // Savings from cached input tokens.
  const cachingSavings =
    (cachedInputTokens / 1_000_000) *
    Math.max(
      0,
      pricing.inputPerMillion -
        (pricing.cachedInputPerMillion ?? pricing.inputPerMillion)
    );

  // Batch applies only to non-cached input tokens.
  const batchInputTokens =
    nonCachedInputTokens * batchShare;

  const batchOutputTokens =
    totalOutputTokens * batchShare;

  // Use actual batch rates instead of a generic discount.
  const batchInputSavings =
    pricing.batchInputPerMillion !== undefined
      ? (batchInputTokens / 1_000_000) *
        Math.max(
          0,
          pricing.inputPerMillion - pricing.batchInputPerMillion
        )
      : 0;

  const batchOutputSavings =
    pricing.batchOutputPerMillion !== undefined
      ? (batchOutputTokens / 1_000_000) *
        Math.max(
          0,
          pricing.outputPerMillion - pricing.batchOutputPerMillion
        )
      : 0;

  const batchSavings =
    batchInputSavings + batchOutputSavings;

  const totalCost = standardInputCost + outputCost;

  const optimizedTotalCost = Math.max(
    0,
    totalCost - cachingSavings - batchSavings
  );

  return {
    inputCost: standardInputCost,
    outputCost,
    totalCost,
    cachingSavings,
    batchSavings,
    optimizedTotalCost,
    totalOptimizationSavings: cachingSavings + batchSavings,
  };
}

export function calculateWorkloadCost(workload: Workload) {
  const pricing = findModel(workload.provider, workload.model);

  if (!pricing) {
    throw new Error(
      `Pricing not available for ${workload.provider} ${workload.model}`
    );
  }

  return {
    id: workload.id,
    provider: workload.provider,
    model: workload.model,
    ...calculateModelCost(workload, pricing),
  };
}

export function recommendModelRouting(workload: Workload) {
  let recommendedTier: "Small" | "Mid-tier" | "Flagship";
  let suggestedRoutingShare = 0;
  let reason = "";

  if (workload.quality === "Must stay frontier") {
    recommendedTier = "Flagship";
    suggestedRoutingShare = 0;
    reason =
      "Frontier quality is required, so requests should stay on the current model.";
  } else {
    recommendedTier =
      workload.quality === "Cheapest works" ? "Small" : "Mid-tier";

    switch (workload.task) {
      case "Classification / Extraction":
        suggestedRoutingShare =
          workload.quality === "Cheapest works" ? 100 : 80;
        reason =
          "Classification and extraction tasks can often use smaller models.";
        break;

      case "Summarization":
        suggestedRoutingShare =
          workload.quality === "Cheapest works" ? 90 : 70;
        reason =
          "Many summarization requests can be handled by lower-cost models.";
        break;

      case "Chat":
      case "RAG / Q&A":
        suggestedRoutingShare =
          workload.quality === "Cheapest works" ? 80 : 50;
        reason =
          "A portion of requests may be suitable for lower-cost models.";
        break;

      case "Code Generation":
        suggestedRoutingShare =
          workload.quality === "Cheapest works" ? 60 : 30;
        reason =
          "Some code-generation requests may be handled by smaller models.";
        break;

      case "Agentic / Multi-step":
        suggestedRoutingShare =
          workload.quality === "Cheapest works" ? 40 : 20;
        reason =
          "Complex multi-step tasks need more cautious model routing.";
        break;

      default:
        suggestedRoutingShare = 0;
        reason =
          "No routing recommendation is available for this task.";
    }
  }

  return {
    strategy: "Task and quality-based routing",
    recommendedTier,
    suggestedRoutingShare,
    reason,
  };
}

function selectOptimizedModel(
  workload: Workload,
  routing: ReturnType<typeof recommendModelRouting>
) {
  const currentPricing = findModel(workload.provider, workload.model);

  if (!currentPricing) {
    throw new Error(
      `Pricing not available for ${workload.provider} ${workload.model}`
    );
  }

  if (workload.quality === "Must stay frontier") {
    return currentPricing;
  }

  const tierRank = {
    Small: 1,
    "Mid-tier": 2,
    Flagship: 3,
  };

  const currentCost =
    calculateModelCost(workload, currentPricing).totalCost;

  const candidates = modelPrices
    .filter(
      (candidate) =>
        tierRank[candidate.tier] <=
        tierRank[routing.recommendedTier]
    )
    .map((candidate) => ({
      pricing: candidate,
      cost: calculateModelCost(workload, candidate).totalCost,
    }))
    .filter((candidate) => candidate.cost < currentCost)
    .sort((a, b) => a.cost - b.cost);

  return candidates[0]?.pricing ?? currentPricing;
}

export function recommendCheaperModels(workload: Workload) {
  const currentPricing = findModel(workload.provider, workload.model);

  if (!currentPricing) {
    throw new Error(
      `Pricing not available for ${workload.provider} ${workload.model}`
    );
  }

  if (workload.quality === "Must stay frontier") {
    return [];
  }

  const routing = recommendModelRouting(workload);

  const tierRank = {
    Small: 1,
    "Mid-tier": 2,
    Flagship: 3,
  };

  const currentCost =
    calculateModelCost(workload, currentPricing).totalCost;

  return modelPrices
    .filter(
      (candidate) =>
        tierRank[candidate.tier] <=
        tierRank[routing.recommendedTier]
    )
    .map((candidate) => ({
      pricing: candidate,
      cost: calculateModelCost(workload, candidate).totalCost,
    }))
    .filter((candidate) => candidate.cost < currentCost)
    .map((candidate) => ({
      provider: candidate.pricing.provider,
      model: candidate.pricing.model,
      tier: candidate.pricing.tier,
      estimatedMonthlyCost: candidate.cost,
      monthlySavings: currentCost - candidate.cost,
    }))
    .sort(
      (a, b) =>
        a.estimatedMonthlyCost - b.estimatedMonthlyCost
    );
}

function scaleWorkload(
  workload: Workload,
  share: number
): Workload {
  return {
    ...workload,
    requests: workload.requests * share,
  };
}

export function analyzeWorkloads(workloads: Workload[]) {
  const breakdown = workloads.map(calculateWorkloadCost);

  const routingRecommendations = workloads.map((workload) => {
    const recommendation = recommendModelRouting(workload);

    return {
      workloadId: workload.id,
      ...recommendation,
      suggestedRoutingShare: workload.useAutomaticRouting
        ? recommendation.suggestedRoutingShare
        : workload.routingShare,
    };
  });

  const optimizedBreakdown = workloads.map((workload, index) => {
    const currentPricing = findModel(
      workload.provider,
      workload.model
    );

    if (!currentPricing) {
      throw new Error(
        `Pricing not available for ${workload.provider} ${workload.model}`
      );
    }

    const selectedPricing = selectOptimizedModel(
      workload,
      routingRecommendations[index]
    );

    // Frontier workloads cannot be downgraded.
    const routingShare =
      workload.quality === "Must stay frontier"
        ? 0
        : Math.min(
            100,
            Math.max(
              0,
              routingRecommendations[index].suggestedRoutingShare
            )
          ) / 100;

    // Split requests between the original and cheaper models.
    const originalWorkload = scaleWorkload(
      workload,
      1 - routingShare
    );

    const routedWorkload = scaleWorkload(
      workload,
      routingShare
    );

    // Calculate the original model's remaining traffic.
    const originalCost = calculateModelCost(
      originalWorkload,
      currentPricing
    );

    // Calculate routed traffic using the selected cheaper model.
    const routedCost = calculateModelCost(
      routedWorkload,
      selectedPricing
    );

    const currentFullCost = calculateModelCost(
      workload,
      currentPricing
    );

    const combinedOptimizedCost =
      originalCost.optimizedTotalCost +
      routedCost.optimizedTotalCost;

    const baselineBlendedCost =
      originalCost.totalCost + routedCost.totalCost;

    // Model downgrade savings are calculated before caching and batch.
    const modelDowngradeSavings = Math.max(
      0,
      currentFullCost.totalCost - baselineBlendedCost
    );

    const cachingSavings =
      originalCost.cachingSavings +
      routedCost.cachingSavings;

    const batchSavings =
      originalCost.batchSavings +
      routedCost.batchSavings;

    // Apply Meterline's assumed 20% commitment discount
    // only after model routing, caching, and batch optimization.
    const meterlineCommitmentSavings =
      combinedOptimizedCost * METERLINE_COMMITMENT_DISCOUNT;

    const optimizedTotalCost =
      Math.max(0, combinedOptimizedCost - meterlineCommitmentSavings);

    return {
      workloadId: workload.id,
      selectedProvider: selectedPricing.provider,
      selectedModel: selectedPricing.model,
      routingShare: routingShare * 100,

      modelDowngradeSavings,
      cachingSavings,
      batchSavings,
      meterlineCommitmentSavings,

      optimizedBeforeCommitmentCost: combinedOptimizedCost,
      optimizedTotalCost,
    };
  });

  const currentMonthlyCost = breakdown.reduce(
    (total, item) => total + item.totalCost,
    0
  );

  const modelDowngradeSavings = optimizedBreakdown.reduce(
    (total, item) => total + item.modelDowngradeSavings,
    0
  );

  const cachingSavings = optimizedBreakdown.reduce(
    (total, item) => total + item.cachingSavings,
    0
  );

  const batchSavings = optimizedBreakdown.reduce(
    (total, item) => total + item.batchSavings,
    0
  );

  const meterlineCommitmentSavings =
    optimizedBreakdown.reduce(
      (total, item) => total + item.meterlineCommitmentSavings,
      0
    );

  const optimizedMonthlyCost = optimizedBreakdown.reduce(
    (total, item) => total + item.optimizedTotalCost,
    0
  );

  const recommendations = workloads.map((workload) => ({
    workloadId: workload.id,
    currentModel: workload.model,
    alternatives: recommendCheaperModels(workload),
  }));

  return {
    breakdown,
    optimizedBreakdown,
    currentMonthlyCost,
    modelDowngradeSavings,
    cachingSavings,
    batchSavings,
    meterlineCommitmentSavings,
    optimizedMonthlyCost,
    totalMonthlySavings:
      currentMonthlyCost - optimizedMonthlyCost,
    recommendations,
    routingRecommendations,
  };
}
