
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
};

export function calculateWorkloadCost(workload: Workload) {
  const pricing = modelPrices.find(
    (item) =>
      item.provider === workload.provider &&
      item.model.toLowerCase() === workload.model.trim().toLowerCase()
  );

  if (!pricing) {
    throw new Error(
      `Pricing not available for ${workload.provider} ${workload.model}`
    );
  }

  const totalInputTokens =
    workload.requests * workload.inputTokens;

  const totalOutputTokens =
    workload.requests * workload.outputTokens;

  const inputCost =
    (totalInputTokens / 1_000_000) *
    pricing.inputPerMillion;

  const outputCost =
    (totalOutputTokens / 1_000_000) *
    pricing.outputPerMillion;

  return {
    id: workload.id,
    provider: workload.provider,
    model: workload.model,
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost,
  };
}

export function analyzeWorkloads(workloads: Workload[]) {
  const breakdown = workloads.map(calculateWorkloadCost);

  const currentMonthlyCost = breakdown.reduce(
    (total, item) => total + item.totalCost,
    0
  );

  return {
    breakdown,
    currentMonthlyCost,
  };
}
