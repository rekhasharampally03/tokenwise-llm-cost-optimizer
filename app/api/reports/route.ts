import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { supabase } from "../../../lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      currentMonthlyCost,
      optimizedMonthlyCost,
      totalMonthlySavings,
      breakdown,
      optimizedBreakdown,
      workloads,
    } = body;

    if (
      typeof currentMonthlyCost !== "number" ||
      typeof optimizedMonthlyCost !== "number" ||
      typeof totalMonthlySavings !== "number" ||
      !Array.isArray(workloads) ||
      workloads.length === 0
    ) {
      return NextResponse.json(
        { error: "Invalid report data." },
        { status: 400 }
      );
    }

    const publicId = randomUUID();

    const { data, error } = await supabase
      .from("reports")
      .insert({
        public_id: publicId,
        workloads,
        current_monthly_cost: currentMonthlyCost,
        optimized_monthly_cost: optimizedMonthlyCost,
        monthly_savings: totalMonthlySavings,
        annual_savings: totalMonthlySavings * 12,
      })
      .select("id, public_id")
      .single();

    if (error) {
      console.error("Report save error:", error);

      return NextResponse.json(
        { error: "Unable to save report." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      reportId: data.id,
      publicId: data.public_id,
    });
  } catch (error) {
    console.error("Report API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while saving the report." },
      { status: 500 }
    );
  }
}

