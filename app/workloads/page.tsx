
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { analyzeWorkloads } from "../../lib/cost-engine";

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

  // Load saved workloads
  useEffect(() => {
    const saved = localStorage.getItem("tokenwise-workloads");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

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

  // Analyze workloads and calculate costs
  function handleAnalyze() {
    try {
      setError("");

      if (workloads.length === 0) {
        setError("Please add at least one workload.");
        return;
      }

      console.log("Workloads submitted:", workloads);

      const result = analyzeWorkloads(workloads);

      localStorage.setItem(
        "tokenwise-results",
        JSON.stringify({
          ...result,
          workloads,
        })
      );

      console.log(
        "Saved results:",
        JSON.parse(localStorage.getItem("tokenwise-results") || "{}")
      );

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
          Tell us how your application uses AI. We'll analyze
          your workloads and find opportunities to reduce costs.
        </p>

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
                    onChange={(e) =>
                      updateWorkload(workload.id, "provider", e.target.value)
                    }
                    className="input-style"
                  >
                    {[
                      "OpenAI",
                      "Anthropic",
                      "Google Gemini",
                      "Mistral",
                      "DeepSeek",
                      "Groq",
                      "Together AI",
                    ].map((provider) => (
                      <option key={provider}>{provider}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Model">
                  <input
                    value={workload.model}
                    onChange={(e) =>
                      updateWorkload(workload.id, "model", e.target.value)
                    }
                    className="input-style"
                    placeholder="Enter model name"
                  />
                </Field>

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
