import { NextResponse } from "next/server";
import { Resend } from "resend";
import { escapeHtml, parseContactSubmission } from "@/lib/contact";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid form submission." }, { status: 400 });
  }

  const parsed = parseContactSubmission(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please check the highlighted fields.", errors: parsed.errors },
      { status: 422 },
    );
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("Contact form is missing RESEND_API_KEY.");
    return NextResponse.json(
      { message: "Email delivery is not configured yet. Please use the email link instead." },
      { status: 503 },
    );
  }

  const { name, email, company, opportunity, message } = parsed.data;
  const resend = new Resend(process.env.RESEND_API_KEY);
  const recipient = process.env.CONTACT_TO_EMAIL ?? "gaurangjagtap2001@gmail.com";
  const sender = process.env.CONTACT_FROM_EMAIL ?? "Gaurang Jagtap Portfolio <onboarding@resend.dev>";

  const { error } = await resend.emails.send({
    from: sender,
    to: recipient,
    replyTo: email,
    subject: `Portfolio enquiry: ${opportunity}`,
    text: [
      `New portfolio enquiry from ${name}`,
      `Email: ${email}`,
      `Company: ${company || "Not provided"}`,
      `Opportunity: ${opportunity}`,
      "",
      message,
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#152027">
        <p style="font-size:12px;letter-spacing:.12em;color:#35758a">NEW PORTFOLIO ENQUIRY</p>
        <h1 style="font-size:28px;margin:12px 0 28px">A recruiter contacted you</h1>
        <table style="width:100%;border-collapse:collapse;margin-bottom:28px">
          <tr><td style="padding:10px 0;color:#66757c">Name</td><td style="padding:10px 0">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:10px 0;color:#66757c">Email</td><td style="padding:10px 0">${escapeHtml(email)}</td></tr>
          <tr><td style="padding:10px 0;color:#66757c">Company</td><td style="padding:10px 0">${escapeHtml(company || "Not provided")}</td></tr>
          <tr><td style="padding:10px 0;color:#66757c">Opportunity</td><td style="padding:10px 0">${escapeHtml(opportunity)}</td></tr>
        </table>
        <div style="border-left:3px solid #39bde4;padding:4px 0 4px 20px;line-height:1.7;white-space:pre-wrap">${escapeHtml(message)}</div>
        <p style="margin-top:30px;color:#66757c;font-size:13px">Reply to this email to respond directly to ${escapeHtml(name)}.</p>
      </div>
    `,
  });

  if (error) {
    const providerMessage =
      typeof error.message === "string" ? error.message : "Unknown Resend error";
    console.error("Resend contact error:", {
      name: error.name,
      message: providerMessage,
      statusCode: "statusCode" in error ? error.statusCode : undefined,
    });
    return NextResponse.json(
      {
        message:
          process.env.NODE_ENV === "development"
            ? `Resend rejected the message: ${providerMessage}`
            : "The message could not be delivered. Please try again or use the email link.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ message: "Thanks — your message has been sent." });
}
