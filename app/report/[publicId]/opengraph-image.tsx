
import { ImageResponse } from "next/og";
import { supabase } from "../../../lib/supabase/server";


export const alt = "TokenWise LLM Cost Optimization Report";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ publicId: string }>;
}) {
  const { publicId } = await params;

  const { data } = await supabase
    .from("reports")
    .select(
      "current_monthly_cost, optimized_monthly_cost, monthly_savings"
    )
    .eq("public_id", publicId)
    .single();

  const current = Number(data?.current_monthly_cost ?? 0);
  const optimized = Number(data?.optimized_monthly_cost ?? 0);
  const savings = Number(data?.monthly_savings ?? 0);

  const money = (value: number) =>
    `$${value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "65px",
          background:
            "linear-gradient(135deg, #020617 0%, #172554 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 30,
              color: "#60a5fa",
              fontWeight: 700,
            }}
          >
            TOKENWISE
          </div>

          <div
            style={{
              marginTop: 25,
              fontSize: 54,
              fontWeight: 700,
            }}
          >
            Stop Overpaying for AI.
          </div>

          <div
            style={{
              marginTop: 12,
              fontSize: 25,
              color: "#cbd5e1",
            }}
          >
            Your LLM Cost Optimization Report
          </div>
        </div>

        <div style={{ display: "flex", gap: 25 }}>
          <div
            style={{
              flex: 1,
              padding: 25,
              borderRadius: 18,
              background: "#1e293b",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ fontSize: 20, color: "#94a3b8" }}>
              Current Monthly Spend
            </div>
            <div style={{ marginTop: 15, fontSize: 42, fontWeight: 700 }}>
              {money(current)}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              padding: 25,
              borderRadius: 18,
              background: "#1e293b",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ fontSize: 20, color: "#94a3b8" }}>
              Optimized Monthly Spend
            </div>
            <div style={{ marginTop: 15, fontSize: 42, fontWeight: 700 }}>
              {money(optimized)}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              padding: 25,
              borderRadius: 18,
              background: "#064e3b",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ fontSize: 20, color: "#a7f3d0" }}>
              Estimated Monthly Savings
            </div>
            <div
              style={{
                marginTop: 15,
                fontSize: 42,
                fontWeight: 700,
                color: "#6ee7b7",
              }}
            >
              {money(savings)}
            </div>
          </div>
        </div>

        <div style={{ fontSize: 20, color: "#94a3b8" }}>
          Optimize smarter. Spend less. · tokenwise
        </div>
      </div>
    ),
    size
  );
}
