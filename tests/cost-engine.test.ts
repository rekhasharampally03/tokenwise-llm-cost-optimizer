
import { describe, it, expect } from "vitest";
import {
  calculateModelCost,
  analyzeWorkloads,
  recommendModelRouting,
  recommendCheaperModels,
} from "../lib/cost-engine";
import { modelPrices } from "../lib/pricing";

const pricing = modelPrices[0];

function createWorkload(overrides = {}) {
  return {
    id: 1,
    provider: pricing.provider,
    model: pricing.model,
    requests: 1000,
    inputTokens: 1000,
    outputTokens: 500,
    task: "Chat",
    quality: "Good enough",
    cacheShare: 0,
    batchShare: 0,
    routingShare: 0,
    useAutomaticRouting: false,
    ...overrides,
  };
}

describe("TokenWise Cost Engine", () => {
  it("calculates input and output token costs correctly", () => {
    const workload = createWorkload();

    const result = calculateModelCost(workload, pricing);

    expect(result.inputCost).toBeCloseTo(
      pricing.inputPerMillion
    );

    expect(result.outputCost).toBeCloseTo(
      pricing.outputPerMillion * 0.5
    );

    expect(result.totalCost).toBeCloseTo(
      result.inputCost + result.outputCost
    );
  });

  it("does not create optimization savings when caching and batch are disabled", () => {
    const workload = createWorkload();

    const result = calculateModelCost(workload, pricing);

    expect(result.cachingSavings).toBe(0);
    expect(result.batchSavings).toBe(0);
    expect(result.optimizedTotalCost).toBeCloseTo(
      result.totalCost
    );
  });

  it("calculates prompt caching savings when supported", () => {
    const cachedPricing = modelPrices.find(
      (item) => item.cachedInputPerMillion !== undefined
    );

    if (!cachedPricing) {
      return;
    }

    const workload = createWorkload({
      provider: cachedPricing.provider,
      model: cachedPricing.model,
      cacheShare: 100,
    });

    const result = calculateModelCost(
      workload,
      cachedPricing
    );

    expect(result.cachingSavings).toBeGreaterThan(0);
    expect(result.optimizedTotalCost).toBeLessThan(
      result.totalCost
    );
  });

  it("calculates batch processing savings when supported", () => {
    const batchPricing = modelPrices.find(
      (item) =>
        item.batchInputPerMillion !== undefined ||
        item.batchOutputPerMillion !== undefined
    );

    if (!batchPricing) {
      return;
    }

    const workload = createWorkload({
      provider: batchPricing.provider,
      model: batchPricing.model,
      batchShare: 100,
    });

    const result = calculateModelCost(
      workload,
      batchPricing
    );

    expect(result.batchSavings).toBeGreaterThan(0);
    expect(result.optimizedTotalCost).toBeLessThan(
      result.totalCost
    );
  });

  it("does not recommend downgrading frontier-quality workloads", () => {
    const workload = createWorkload({
      quality: "Must stay frontier",
      routingShare: 100,
    });

    const recommendation = recommendModelRouting(workload);
    const alternatives = recommendCheaperModels(workload);

    expect(recommendation.suggestedRoutingShare).toBe(0);
    expect(alternatives).toHaveLength(0);
  });

  it("applies the Meterline 20% commitment discount", () => {
    const workload = createWorkload();

    const result = analyzeWorkloads([workload]);

    const optimized = result.optimizedBreakdown[0];

    expect(optimized.meterlineCommitmentSavings).toBeCloseTo(
      optimized.optimizedBeforeCommitmentCost * 0.2
    );

    expect(optimized.optimizedTotalCost).toBeCloseTo(
      optimized.optimizedBeforeCommitmentCost * 0.8
    );
  });

  it("keeps total savings consistent with individual optimization levers", () => {
    const workloads = [
      createWorkload({ id: 1 }),
      createWorkload({
        id: 2,
        requests: 2000,
        cacheShare: 30,
        batchShare: 20,
      }),
    ];

    const result = analyzeWorkloads(workloads);

    const combinedSavings =
      result.modelDowngradeSavings +
      result.cachingSavings +
      result.batchSavings +
      result.meterlineCommitmentSavings;

    expect(result.totalMonthlySavings).toBeCloseTo(
      combinedSavings,
      6
    );
  });

  it("returns zero costs for an empty workload list", () => {
    const result = analyzeWorkloads([]);

    expect(result.currentMonthlyCost).toBe(0);
    expect(result.optimizedMonthlyCost).toBe(0);
    expect(result.totalMonthlySavings).toBe(0);
  });
});
