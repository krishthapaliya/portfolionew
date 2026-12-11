import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { DEVELOPER } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  scope?: string;
  message?: string;
  source?: "modal" | "quick-ping" | "scoper";
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function buildGmailComposeUrl(params: {
  name: string;
  email: string;
  scope: string;
  message: string;
}) {
  const subject = `[Portfolio] ${params.scope} — ${params.name || params.email}`;
  const body = [
    `Name: ${params.name || "Not provided"}`,
    `Email: ${params.email}`,
    `Scope: ${params.scope}`,
    "",
    params.message,
  ].join("\n");

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    DEVELOPER.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const email = (payload.email ?? "").trim();
  const name = (payload.name ?? "").trim();
  const scope = (payload.scope ?? "Website Inquiry").trim();
  const source = payload.source ?? "modal";
  const message =
    (payload.message ?? "").trim() ||
    (source === "quick-ping"
      ? `Quick Ping inquiry from ${email} via portfolio website.`
      : "");

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!message) {
    return NextResponse.json(
      { ok: false, error: "Please include a short project message." },
      { status: 400 }
    );
  }

  const gmailUser = process.env.GMAIL_USER || DEVELOPER.email;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailAppPassword) {
    const gmailUrl = buildGmailComposeUrl({ name, email, scope, message });
    return NextResponse.json(
      {
        ok: false,
        fallback: "gmail-compose",
        gmailUrl,
        error:
          "Server SMTP is not configured yet. Continue via Gmail Compose to send directly.",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const subject = `[Portfolio] ${scope} — ${name || email}`;
    const textBody = [
      `New portfolio inquiry for ${DEVELOPER.name}`,
      `----------------------------------------`,
      `From: ${name || "Visitor"} <${email}>`,
      `Scope: ${scope}`,
      `Source: ${source}`,
      ``,
      `Message:`,
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background:#101010; color:#f5f5f5; padding:24px; border:1px solid #2a2a2a;">
        <p style="color:#a3ff12; font-size:12px; letter-spacing:0.12em; text-transform:uppercase; margin:0 0 12px;">
          // NEW PORTFOLIO INQUIRY
        </p>
        <h2 style="margin:0 0 16px; font-family:system-ui,sans-serif;">${scope}</h2>
        <p style="margin:4px 0; color:#d4d4d8;"><strong>Name:</strong> ${name || "Not provided"}</p>
        <p style="margin:4px 0; color:#d4d4d8;"><strong>Email:</strong> ${email}</p>
        <p style="margin:4px 0; color:#d4d4d8;"><strong>Source:</strong> ${source}</p>
        <hr style="border:none; border-top:1px solid #27272a; margin:16px 0;" />
        <p style="white-space:pre-wrap; line-height:1.6; color:#fafafa;">${message
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: DEVELOPER.email,
      replyTo: email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({ ok: true, deliveredVia: "gmail-smtp" });
  } catch (err) {
    console.error("Failed to send Gmail notification:", err);
    const gmailUrl = buildGmailComposeUrl({ name, email, scope, message });
    return NextResponse.json(
      {
        ok: false,
        fallback: "gmail-compose",
        gmailUrl,
        error: "Unable to send via SMTP right now. You can send directly in Gmail.",
      },
      { status: 500 }
    );
  }
}
