
import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase/server";
import { sendLeadConfirmation } from "../../../lib/email";
import { createHash } from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Rate limit: 5 requests per IP per minute
const forwardedFor = request.headers.get("x-forwarded-for");
const ip =
  forwardedFor?.split(",")[0]?.trim() ||
  request.headers.get("x-real-ip") ||
  "unknown";

const ipHash = createHash("sha256")
  .update(`${process.env.RATE_LIMIT_SALT}:${ip}`)
  .digest("hex");

const { data: allowed, error: rateLimitError } = await supabase.rpc(
  "check_rate_limit",
  {
    p_ip_hash: ipHash,
    p_limit: 5,
  }
);

if (rateLimitError) throw rateLimitError;

if (!allowed) {
  return NextResponse.json(
    { error: "Too many requests. Please try again in a minute." },
    { status: 429 }
  );
}

    const {
      email,
      companyName,
      role,
      spendBand,
      publicId,
      leadType,
    } = body;

    // Validate email
    if (
      typeof email !== "string" ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!["price_alert", "meterline_contact"].includes(leadType)) {
      return NextResponse.json(
        { error: "Invalid lead type." },
        { status: 400 }
      );
    }

    if (
      (companyName && (typeof companyName !== "string" || companyName.length > 100)) ||
      (role && (typeof role !== "string" || role.length > 100)) ||
      (spendBand && (typeof spendBand !== "string" || spendBand.length > 50))
    ) {
      return NextResponse.json(
        { error: "One or more fields are too long or invalid." },
        { status: 400 }
      );
    }

    // Find associated report
    let reportId: number | null = null;

    if (publicId) {
      const { data: report, error: reportError } = await supabase
        .from("reports")
        .select("id")
        .eq("public_id", publicId)
        .maybeSingle();

      if (reportError) throw reportError;

      if (!report) {
        return NextResponse.json(
          { error: "Report not found." },
          { status: 404 }
        );
      }

      reportId = report.id;
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Check duplicate submission
    let duplicateQuery = supabase
      .from("leads")
      .select("id")
      .eq("email", normalizedEmail)
      .eq("lead_type", leadType);

    duplicateQuery =
      reportId === null
        ? duplicateQuery.is("report_id", null)
        : duplicateQuery.eq("report_id", reportId);

    const { data: existingLead, error: duplicateError } =
      await duplicateQuery.maybeSingle();

    if (duplicateError) throw duplicateError;

    if (existingLead) {
      return NextResponse.json({
        success: true,
        message: "You're already registered!",
        emailSent: false,
      });
    }

    // Save lead
    const { error } = await supabase.from("leads").insert({
      email: normalizedEmail,
      company_name: companyName || null,
      role: role || null,
      spend_band: spendBand || null,
      report_id: reportId,
      lead_type: leadType,
    });

    if (error) throw error;

    // Send confirmation email separately
    let emailSent = false;

    try {
      await sendLeadConfirmation(normalizedEmail, leadType);
      emailSent = true;
    } catch (emailError) {
      console.error("Confirmation email failed:", emailError);
    }

    return NextResponse.json({
      success: true,
      message: emailSent
        ? "Submission saved! Confirmation email sent."
        : "Submission saved! Email delivery is currently unavailable.",
      emailSent,
    });
  } catch (error) {
    console.error("Lead submission error:", error);

    return NextResponse.json(
      { error: "Unable to save your submission. Please try again." },
      { status: 500 }
    );
  }
}
