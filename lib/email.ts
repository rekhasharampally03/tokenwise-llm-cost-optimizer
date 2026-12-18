
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendLeadConfirmation(
  email: string,
  leadType: "price_alert" | "meterline_contact"
) {
  const isPriceAlert = leadType === "price_alert";

  const subject = isPriceAlert
    ? "You're signed up for TokenWise price alerts!"
    : "Thanks for contacting Meterline!";

  const message = isPriceAlert
    ? "You're now signed up for TokenWise price alerts. We'll help you keep an eye on future LLM cost-saving opportunities."
    : "Thank you for your interest in Meterline. Your contact request has been received.";

  const { data, error } = await resend.emails.send({
    from: "TokenWise <onboarding@resend.dev>",
    to: email,
    subject,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 24px;">
        <h1 style="color: #2563eb;">TokenWise</h1>
        <h2>${subject}</h2>
        <p>${message}</p>
        <p>Thanks,<br/>The TokenWise Team</p>
      </div>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
