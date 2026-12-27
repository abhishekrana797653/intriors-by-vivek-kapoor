import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { saveBooking, updateBookingEmailStatus } from "@/lib/bookings-store";

export const runtime = "nodejs";

const DEFAULT_BOOKING_EMAIL = "vivekkapoor.vkp@gmail.com";

interface BookingPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  bhk?: unknown;
  scope?: unknown;
  stylePref?: unknown;
  city?: unknown;
  projectType?: unknown;
  source?: unknown;
  notes?: unknown;
}

function asCleanString(val: unknown, fallback = "Not provided"): string {
  if (typeof val !== "string") return fallback;
  const trimmed = val.trim();
  return trimmed || fallback;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request
      .json()
      .catch(() => null)) as BookingPayload | null;

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid booking payload." },
        { status: 400 }
      );
    }

    const name = asCleanString(body.name, "");
    const email = asCleanString(body.email, "");
    const phone = asCleanString(body.phone);
    const bhk = asCleanString(body.bhk, "3 BHK");
    const scope = asCleanString(body.scope, "Full Home Interior");
    const stylePref = asCleanString(body.stylePref, "Modern Gold Luxury");
    const city = asCleanString(body.city, "Mumbai");
    const projectType = asCleanString(body.projectType, "Private Residence");
    const source = asCleanString(body.source, "Website");
    const notes = asCleanString(body.notes, "None");

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid name and email address." },
        { status: 400 }
      );
    }

    // 0. Always persist booking in Admin Dashboard first so zero leads are ever lost
    const saved = await saveBooking({
      name,
      email,
      phone,
      bhk,
      scope,
      stylePref,
      city,
      projectType,
      source,
      notes,
      emailStatus: "pending",
    });

    const destinationEmail =
      process.env.GMAIL_USER?.trim() || DEFAULT_BOOKING_EMAIL;
    const rawAppPassword = process.env.GMAIL_APP_PASSWORD?.trim() || "";
    const appPassword = rawAppPassword.replace(/\s+/g, "");

    const subject = `New Consultation Booking — ${bhk} · ${name} (${city})`;

    // 1. Primary: Direct Gmail SMTP via Nodemailer (instant, zero activation, works on localhost & Vercel)
    if (appPassword) {
      try {
        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          auth: {
            user: destinationEmail,
            pass: appPassword,
          },
        });

        const rows: Array<[string, string]> = [
          ["Name", name],
          ["Phone / WhatsApp", phone],
          ["Client Email", email],
          ["Configuration", bhk],
          ["Project Scope", scope],
          ["Style Preference", stylePref],
          ["City", city],
          ["Commission Focus", projectType],
          ["Source", source],
          ["Notes", notes],
        ];

        const htmlRows = rows
          .map(
            ([label, value]) => `
              <tr>
                <td style="padding:10px 14px;border:1px solid #e5d8b2;background:#fbf4dc;font-weight:600;color:#4b3914;width:180px;">${escapeHtml(label)}</td>
                <td style="padding:10px 14px;border:1px solid #e5d8b2;background:#ffffff;color:#140f05;">${escapeHtml(value)}</td>
              </tr>`
          )
          .join("");

        const html = `
          <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #c99b2e;background:#fffdf6;">
            <div style="background:#140f05;padding:18px 22px;color:#f8e89a;">
              <h2 style="margin:0;font-size:20px;font-weight:600;">New Consultation Booking</h2>
              <p style="margin:4px 0 0;font-size:12px;color:#e6d39a;">Interiors by Vivek Kapoor · ${escapeHtml(bhk)} · ${escapeHtml(city)}</p>
            </div>
            <div style="padding:20px;">
              <table style="width:100%;border-collapse:collapse;font-size:14px;">
                ${htmlRows}
              </table>
              <p style="margin:16px 0 0;font-size:12px;color:#6b5b34;">Hit Reply to respond directly to ${escapeHtml(name)} (${escapeHtml(email)}).</p>
            </div>
          </div>
        `;

        const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

        await transporter.sendMail({
          from: `"Interiors by Vivek Kapoor" <${destinationEmail}>`,
          to: destinationEmail,
          replyTo: email,
          subject,
          text,
          html,
        });

        await updateBookingEmailStatus(saved.id, "sent_smtp");

        return NextResponse.json(
          { ok: true, id: saved.id, emailSent: true, provider: "gmail_smtp" },
          { status: 200 }
        );
      } catch (smtpError) {
        console.error("[POST /api/book] Gmail SMTP error:", smtpError);
        return NextResponse.json(
          {
            ok: true,
            id: saved.id,
            emailSent: false,
            provider: "admin_store",
            message:
              "Your consultation request has been received by our studio desk. Our team will reach out within 24 hours.",
          },
          { status: 200 }
        );
      }
    }

    // 2. Fallback: Server-side FormSubmit AJAX forward (requires one-time activation click in Gmail)
    try {
      const origin =
        request.headers.get("origin") ||
        request.nextUrl.origin ||
        "http://localhost:3000";

      const fsResponse = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(destinationEmail)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: origin,
            Referer: `${origin}/`,
          },
          body: JSON.stringify({
            _subject: subject,
            _replyto: email,
            _template: "table",
            _captcha: "false",
            Name: name,
            email,
            Phone: phone,
            Configuration_BHK: bhk,
            Scope: scope,
            Style_Preference: stylePref,
            City: city,
            Commission: projectType,
            Source: source,
            Notes: notes,
          }),
          signal: AbortSignal.timeout(10000),
        }
      );

      const fsResult = (await fsResponse.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isSuccess =
        fsResponse.ok &&
        (fsResult?.success === true || fsResult?.success === "true");

      if (isSuccess) {
        await updateBookingEmailStatus(saved.id, "sent_formsubmit");
        return NextResponse.json(
          { ok: true, id: saved.id, emailSent: true, provider: "formsubmit" },
          { status: 200 }
        );
      }

      console.warn("[POST /api/book] FormSubmit pending/error:", fsResult);
    } catch (fsErr) {
      console.error("[POST /api/book] FormSubmit fetch error:", fsErr);
    }

    // Saved cleanly inside Admin Dashboard even if Gmail/FormSubmit isn't active yet
    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        emailSent: false,
        provider: "admin_store",
        message:
          "Your consultation request has been received by our studio desk. Our team will reach out within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[POST /api/book] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Could not submit your consultation right now. Please try again or reach us via email.",
      },
      { status: 500 }
    );
  }
}
