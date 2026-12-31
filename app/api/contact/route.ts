
import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getContactLimiter } from "@/lib/rate-limit";

export const runtime = "nodejs";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number): string {
  return String(value ?? "")
    .replace(/[\r\n]/g, " ")
    .trim()
    .slice(0, maxLength);
}

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    throw new Error("Turnstile secret key is missing.");
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        secret,
        response: token,
        ...(ip !== "unknown" ? { remoteip: ip } : {}),
      }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Turnstile verification service unavailable.");
  }

  return (await response.json()) as {
    success: boolean;
    action?: string;
    hostname?: string;
    "error-codes"?: string[];
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot: genuine visitors should leave this field empty.
    const honeypot = clean(body.company_website, 200);

    if (honeypot) {
      console.warn("[CONTACT] Honeypot triggered. Email not sent.");

      // Return a generic response without sending an email.
      return NextResponse.json(
        { message: "Your message has been accepted for delivery." },
        { status: 200 }
      );
    }

    const firstname = clean(body.firstname, 80);
    const lastname = clean(body.lastname, 80);
    const email = clean(body.email, 200);
    const phone = clean(body.phone, 40);
    const service = clean(body.service, 120);
    const message = clean(body.message, 4000);
    const turnstileToken = clean(body.turnstileToken, 2048);

    if (
      !firstname ||
      !message ||
      !emailRegex.test(email) ||
      !turnstileToken
    ) {
      return NextResponse.json(
        {
          error: "Please complete all required fields and verification.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL;
    const senderName = process.env.BREVO_SENDER_NAME;
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;

    if (
      !apiKey ||
      !senderEmail ||
      !senderName ||
      !receiverEmail ||
      !emailRegex.test(senderEmail) ||
      !emailRegex.test(receiverEmail)
    ) {
      console.error("[CONTACT] Email service configuration is invalid.");

      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const ip = getClientIp(request);

    // Hash the IP before using it as a Redis identifier.
    const identifier = createHash("sha256")
      .update(ip)
      .digest("hex");

    // Rate limit before making the external Turnstile request.
    const limiter = getContactLimiter();
    const { success, reset } = await limiter.limit(identifier);

    if (!success) {
      const retryAfter = Math.max(
        1,
        Math.ceil((reset - Date.now()) / 1000)
      );

      return NextResponse.json(
        {
          error: "Too many submissions. Please try again later.",
          retryAfter,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfter),
          },
        }
      );
    }

    // Verify the Turnstile token on the server.
    const verification = await verifyTurnstile(turnstileToken, ip);

    if (!verification.success || verification.action !== "contact") {
      console.warn(
        "[CONTACT] Turnstile verification failed:",
        verification["error-codes"]
      );

      return NextResponse.json(
        { error: "Verification failed. Please try again." },
        { status: 403 }
      );
    }

    const fullName = `${firstname} ${lastname}`.trim();

    const textContent = [
      "New portfolio contact enquiry",
      "",
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Service: ${service || "Not specified"}`,
      "",
      "Message:",
      message,
    ].join("\n");

    console.info("[CONTACT] Sending enquiry to Brevo.");

    const brevoResponse = await fetch(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": apiKey,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: {
            name: senderName,
            email: senderEmail,
          },
          to: [{ email: receiverEmail }],
          replyTo: {
            email,
            name: fullName,
          },
          subject: `Portfolio enquiry from ${fullName}`,
          textContent,
        }),
        signal: AbortSignal.timeout(15000),
        cache: "no-store",
      }
    );

    if (!brevoResponse.ok) {
      const details = await brevoResponse.text();

      console.error("[CONTACT] Brevo rejected request:", {
        status: brevoResponse.status,
        details,
      });

      return NextResponse.json(
        { error: "Unable to send your message right now." },
        { status: 502 }
      );
    }

    console.info("[CONTACT] Brevo accepted the request.");

    return NextResponse.json(
      { message: "Your message has been accepted for delivery." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[CONTACT] Request failed:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
