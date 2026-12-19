"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { analyzeWorkloads } from "../../lib/cost-engine";
import { modelPrices } from "../../lib/pricing";

type Workload = {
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

const createWorkload = (id: number): Workload => ({
  id,
  provider: "OpenAI",
  model: "GPT-6 Luna",
  requests: 100000,
  inputTokens: 1000,
  outputTokens: 500,
  task: "Chat",
  quality: "Good enough",
  cacheShare: 0,
  batchShare: 0,
  routingShare: 0,
  useAutomaticRouting: true,
});

export default function WorkloadsPage() {
  const router = useRouter();

  const [workloads, setWorkloads] = useState<Workload[]>([
    createWorkload(1),
  ]);


  const [error, setError] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);
  const [aiDescription, setAiDescription] = useState("");
  const [isExtracting, setIsExtracting] = useState(false);
  const [aiError, setAiError] = useState("");
  const [aiSuccess, setAiSuccess] = useState("");

  // Load saved workloads
  useEffect(() => {
    const saved = localStorage.getItem("tokenwise-workloads");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        // Restore saved workloads from browser localStorage after mount.
        // This is an intentional one-time hydration update.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setWorkloads(
          parsed.map((workload: Workload) => ({
            ...workload,
            routingShare: workload.routingShare ?? 0,
            useAutomaticRouting:
              workload.useAutomaticRouting ?? true,
          }))
        );
      } catch {
        localStorage.removeItem("tokenwise-workloads");
      }
    }

    setIsLoaded(true);
  }, []);

  // Save workloads whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        "tokenwise-workloads",
        JSON.stringify(workloads)
      );
    }
  }, [workloads, isLoaded]);

  function updateWorkload(
    id: number,
    field: keyof Workload,
    value: string | number | boolean
  ) {
    setWorkloads((current) =>
      current.map((workload) =>
        workload.id === id
          ? { ...workload, [field]: value }
          : workload
      )
    );
  }

  function addWorkload() {
    const nextId =
      Math.max(0, ...workloads.map((workload) => workload.id)) + 1;

    setWorkloads([...workloads, createWorkload(nextId)]);
  }

  function removeWorkload(id: number) {
    setWorkloads((current) =>
      current.filter((workload) => workload.id !== id)
    );
  }
  async function handleAIIntake() {
  try {
    setAiError("");
    setAiSuccess("");

    if (aiDescription.trim().length < 10) {
      setAiError("Please describe your AI usage in at least 10 characters.");
      return;
    }

    setIsExtracting(true);

    const response = await fetch("/api/intake", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        description: aiDescription,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
  if (response.status === 422 && Array.isArray(data.unsupportedModels)) {
    const modelNames = data.unsupportedModels
      .map(
        (item: { provider: string; model: string }) =>
          `${item.provider}: ${item.model}`
      )
      .join(", ");

    throw new Error(
      `Unsupported model(s): ${modelNames}. Please choose supported models using manual entry.`
    );
  }

  throw new Error(data.error || "AI extraction failed.");
}

    if (!Array.isArray(data.workloads) || data.workloads.length === 0) {
      throw new Error("No workloads could be extracted.");
    }

    const extractedWorkloads: Workload[] = data.workloads.map(
      (item: Omit<Workload, "id" | "routingShare" | "useAutomaticRouting">, index: number) => ({
        ...createWorkload(index + 1),
        ...item,
        id: index + 1,
        routingShare: 0,
        useAutomaticRouting: true,
      })
    );

    setWorkloads(extractedWorkloads);

    setAiSuccess(
      `${extractedWorkloads.length} workload(s) extracted. Please review the fields below.`
    );
  } catch (err) {
    setAiError(
      err instanceof Error
        ? err.message
        : "AI extraction failed. Please use manual entry."
    );
  } finally {
    setIsExtracting(false);
  }
}

  // Analyze workloads and calculate costs
  

async function handleAnalyze() {
  try {
    setError("");

    if (workloads.length === 0) {
      setError("Please add at least one workload.");
      return;
    }
    const unsupportedWorkload = workloads.find(
  (workload) =>
    !modelPrices.some(
      (item) =>
        item.provider === workload.provider &&
        item.model === workload.model
    )
);

if (unsupportedWorkload) {
  setError(
    `Please select a supported pricing model for Workload ${unsupportedWorkload.id}.`
  );
  return;
}

    console.log("Workloads submitted:", workloads);

    const result = analyzeWorkloads(workloads);

    // Save locally as a temporary copy
    localStorage.setItem(
      "tokenwise-results",
      JSON.stringify({
        ...result,
        workloads,
      })
    );

    // Save the report in Supabase
    const response = await fetch("/api/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...result,
        workloads,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to save report.");
    }

    // Store the public report ID locally
    localStorage.setItem(
      "tokenwise-results",
      JSON.stringify({
        ...result,
        workloads,
        publicId: data.publicId,
      })
    );

    console.log("Report saved:", data);

    router.push("/results");
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to analyze workloads."
    );
  }
}


  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
          TokenWise
        </p>

        <h1 className="mt-3 text-3xl font-bold">
          Your AI Workloads
        </h1>

        <p className="mt-2 text-slate-400">
  Tell us how your application uses AI. We&apos;ll analyze
  your workloads and find opportunities to reduce costs.
</p>
        <section className="mt-8 rounded-2xl border border-blue-500/30 bg-slate-900 p-6">
  <h2 className="text-xl font-semibold">
    Describe Your AI Usage
  </h2>

  <p className="mt-2 text-sm text-slate-400">
    Describe your AI models, request volumes, token usage,
    and quality requirements in plain English.
  </p>

  <textarea
    value={aiDescription}
    onChange={(e) => setAiDescription(e.target.value)}
    maxLength={4000}
    placeholder="Example: We use GPT-6 for 100,000 chat requests per month. Each request uses around 1,000 input tokens and 500 output tokens. Good enough quality is fine."
    className="mt-4 min-h-32 w-full rounded-lg border border-slate-700 bg-slate-950 p-4 text-white outline-none focus:border-blue-500"
  />

  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
    <span className="text-xs text-slate-500">
      {aiDescription.length}/4000 characters
    </span>

    <button
      onClick={handleAIIntake}
      disabled={isExtracting}
      className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isExtracting ? "Extracting..." : "✨ Extract Workloads"}
    </button>
  </div>

  {aiError && (
    <p className="mt-3 text-sm text-red-400">
      {aiError} You can still enter workloads manually below.
    </p>
  )}

  {aiSuccess && (
    <p className="mt-3 text-sm text-green-400">
      {aiSuccess}
    </p>
  )}
</section>

        <div className="mt-8 space-y-6">
          {workloads.map((workload, index) => (
            <section
              key={workload.id}
              className="rounded-2xl border border-slate-700 bg-slate-900 p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold">
                  Workload {index + 1}
                </h2>

                {workloads.length > 1 && (
                  <button
                    onClick={() => removeWorkload(workload.id)}
                    className="text-sm text-red-400 hover:text-red-300"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Provider">
  <select
    value={workload.provider}
    onChange={(e) => {
      const provider = e.target.value;
      const firstModel = modelPrices.find(
        (item) => item.provider === provider
      );

      updateWorkload(workload.id, "provider", provider);
      updateWorkload(
        workload.id,
        "model",
        firstModel?.model ?? ""
      );
    }}
    className="input-style"
  >
    {[...new Set(modelPrices.map((item) => item.provider))].map(
      (provider) => (
        <option key={provider} value={provider}>
          {provider}
        </option>
      )
    )}
  </select>
</Field>

<Field label="Model">
  <select
    value={
      modelPrices.some(
        (item) =>
          item.provider === workload.provider &&
          item.model === workload.model
      )
        ? workload.model
        : ""
    }
    onChange={(e) =>
      updateWorkload(workload.id, "model", e.target.value)
    }
    className="input-style"
  >
    <option value="">Select a supported model</option>

    {modelPrices
      .filter((item) => item.provider === workload.provider)
      .map((item) => (
        <option key={item.modelId} value={item.model}>
          {item.model} — {item.tier}
        </option>
      ))}
  </select>
</Field>

{(() => {
  const selectedModel = modelPrices.find(
    (item) =>
      item.provider === workload.provider &&
      item.model === workload.model
  );

  if (!selectedModel) {
    return (
      <p className="text-sm text-amber-400 md:col-span-2">
        This model is not in our supported pricing catalogue.
        Please select a supported model.
      </p>
    );
  }

  return (
    <div className="rounded-lg border border-slate-700 bg-slate-950 p-4 md:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold">
          {selectedModel.model}
        </span>
        <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-300">
          {selectedModel.tier}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-slate-400">Input / 1M tokens</p>
          <p className="mt-1 font-semibold">
            ${selectedModel.inputPerMillion}
          </p>
        </div>
        <div>
          <p className="text-slate-400">Output / 1M tokens</p>
          <p className="mt-1 font-semibold">
            ${selectedModel.outputPerMillion}
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Pricing last checked: {selectedModel.lastVerified}
      </p>

      <a
        href={selectedModel.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block text-xs text-blue-400 hover:underline"
      >
        View official pricing source ↗
      </a>
    </div>
  );
})()}

                <NumberField
                  label="Monthly requests"
                  value={workload.requests}
                  onChange={(value) =>
                    updateWorkload(workload.id, "requests", value)
                  }
                />

                <NumberField
                  label="Average input tokens per request"
                  value={workload.inputTokens}
                  onChange={(value) =>
                    updateWorkload(workload.id, "inputTokens", value)
                  }
                />

                <NumberField
                  label="Average output tokens per request"
                  value={workload.outputTokens}
                  onChange={(value) =>
                    updateWorkload(workload.id, "outputTokens", value)
                  }
                />

                <Field label="Task type">
                  <select
                    value={workload.task}
                    onChange={(e) =>
                      updateWorkload(workload.id, "task", e.target.value)
                    }
                    className="input-style"
                  >
                    {[
                      "Chat",
                      "Classification / Extraction",
                      "Summarization",
                      "Code Generation",
                      "RAG / Q&A",
                      "Agentic / Multi-step",
                    ].map((task) => (
                      <option key={task}>{task}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Quality requirement">
                  <select
                    value={workload.quality}
                    onChange={(e) =>
                      updateWorkload(workload.id, "quality", e.target.value)
                    }
                    className="input-style"
                  >
                    <option>Must stay frontier</option>
                    <option>Good enough</option>
                    <option>Cheapest works</option>
                  </select>
                </Field>

                <Field label="Routing mode">
                  <select
                    value={
                      workload.useAutomaticRouting
                        ? "automatic"
                        : "manual"
                    }
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "useAutomaticRouting",
                        e.target.value === "automatic"
                      )
                    }
                    className="input-style"
                  >
                    <option value="automatic">Automatic routing</option>
                    <option value="manual">Manual routing</option>
                  </select>
                </Field>

                {!workload.useAutomaticRouting && (
                  <NumberField
                    label="Requests suitable for a cheaper model (%)"
                    value={workload.routingShare}
                    onChange={(value) =>
                      updateWorkload(workload.id, "routingShare", value)
                    }
                    max={100}
                  />
                )}

                <NumberField
                  label="Repeated-prefix input share (%)"
                  value={workload.cacheShare}
                  onChange={(value) =>
                    updateWorkload(workload.id, "cacheShare", value)
                  }
                  max={100}
                />

                <NumberField
                  label="Requests that can wait up to 24 hours (%)"
                  value={workload.batchShare}
                  onChange={(value) =>
                    updateWorkload(workload.id, "batchShare", value)
                  }
                  max={100}
                />
              </div>
            </section>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <button
            onClick={addWorkload}
            className="rounded-lg border border-blue-500 px-5 py-3 font-semibold text-blue-400 hover:bg-blue-500/10"
          >
            + Add Another Workload
          </button>

          <button
            onClick={handleAnalyze}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
          >
            Analyze Workloads →
          </button>
        </div>

        {error && (
          <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-red-400">
            {error}
          </p>
        )}
      </div>

      <style jsx>{`
        .input-style {
          width: 100%;
          border: 1px solid #475569;
          border-radius: 8px;
          background: #0f172a;
          padding: 11px 12px;
          color: white;
          outline: none;
        }

        .input-style:focus {
          border-color: #3b82f6;
        }
      `}</style>
    </main>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-slate-300">
        {label}
      </label>
      {children}
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  max,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  max?: number;
}) {
  return (
    <Field label={label}>
      <input
        type="number"
        min={0}
        max={max}
        value={value}
        onChange={(e) => {
          const parsed = Number(e.target.value);

          onChange(
            Math.max(
              0,
              max === undefined ? parsed : Math.min(max, parsed)
            )
          );
        }}
        className="input-style"
      />
    </Field>
  );
}
