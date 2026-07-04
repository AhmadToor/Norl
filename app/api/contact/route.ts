import nodemailer from "nodemailer";
import { z } from "zod";
import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

const CLOUDFLARE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

async function verifyTurnstile(token: string) {
  const secret = process.env.CLOUDFLARE_SECRET_KEY;
  if (!secret) {
    throw new Error("Server verification settings are missing.");
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  const response = await fetch(CLOUDFLARE_VERIFY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  if (!response.ok) {
    throw new Error("Unable to verify the challenge response.");
  }

  const result = await response.json();
  return result;
}

async function sendMail(data: z.infer<typeof contactSchema>) {
  const user = process.env.USER_NAME;
  const pass = process.env.APP_PASSWORD;
  const to = process.env.OWNER_MAIL;

  if (!user || !pass || !to) {
    throw new Error("Mail transport is not configured.");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user,
      pass,
    },
  });

  await transporter.sendMail({
    from: ` Norl <${user}>`,
    to,
    replyTo: data.email,
    subject: `Website contact request: ${data.subject}`,
    text: `Name: ${data.name}
Email: ${data.email}
Subject: ${data.subject}
Message:
${data.message}`,
    html: `<p><strong>Name:</strong> ${data.name}</p>
<p><strong>Email:</strong> ${data.email}</p>
<p><strong>Subject:</strong> ${data.subject}</p>
<p><strong>Message:</strong></p>
<p>${data.message.replace(/\n/g, "<br />")}</p>`,
  });
}

export async function POST(request: Request) {
  if (request.method !== "POST") {
    return NextResponse.json({ message: "Method not allowed." }, { status: 405 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Validation failed.",
        errors: parsed.error.format(),
      },
      { status: 400 },
    );
  }

  try {
    const verification = await verifyTurnstile(parsed.data.turnstileToken);
    if (!verification.success) {
      return NextResponse.json(
        { message: "Turnstile verification failed." },
        { status: 400 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Turnstile verification error." },
      { status: 500 },
    );
  }

  try {
    await sendMail(parsed.data);
    return NextResponse.json({ message: "Message sent successfully." }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to send email." },
      { status: 500 },
    );
  }
}
