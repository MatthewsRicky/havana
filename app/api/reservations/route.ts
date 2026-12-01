import { NextResponse } from "next/server";
import { Resend } from "resend";
import { reservationSchema } from "@/lib/validations/reservation";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = reservationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the reservation details and try again.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const reservation = parsed.data;

    // Silently accept honeypot submissions without sending email.
    if (reservation.website?.trim()) {
      return NextResponse.json({ success: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.RESERVATIONS_EMAIL;
    const sender = process.env.RESEND_FROM_EMAIL;

    if (!apiKey || !recipient || !sender) {
      console.error("Reservation email configuration is incomplete.");

      return NextResponse.json(
        {
          success: false,
          message:
            "Reservations are temporarily unavailable. Please contact us directly.",
        },
        { status: 500 },
      );
    }

    const resend = new Resend(apiKey);

    const fields = [
      ["Location", reservation.location],
      ["Date", reservation.date],
      ["Time", reservation.time],
      ["Guests", String(reservation.guests)],
      ["Occasion", reservation.occasion || "Not specified"],
      ["Name", reservation.name],
      ["Phone", reservation.phone],
      ["Email", reservation.email || "Not provided"],
      ["Additional requests", reservation.requests || "None"],
    ];

    const rows = fields
      .map(
        ([label, value]) => `
          <tr>
            <td style="padding:10px;border-bottom:1px solid #eee;font-weight:600;">
              ${escapeHtml(label)}
            </td>
            <td style="padding:10px;border-bottom:1px solid #eee;">
              ${escapeHtml(value)}
            </td>
          </tr>
        `,
      )
      .join("");

    const { error } = await resend.emails.send({
      from: sender,
      to: recipient.split(",").map((email) => email.trim()),
      replyTo: reservation.email || undefined,
      subject: `New ${reservation.location} reservation request — ${reservation.name}`,
      html: `
        <div style="font-family:Arial,sans-serif;color:#261315;max-width:640px;margin:auto;">
          <h2 style="color:#651f2a;">New reservation request</h2>
          <p>A guest has submitted a reservation request through the Havana website.</p>
          <table style="width:100%;border-collapse:collapse;">
            ${rows}
          </table>
          <p style="margin-top:24px;color:#777;font-size:13px;">
            This is a reservation request, not a confirmed booking.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend reservation email error:", error);

      return NextResponse.json(
        {
          success: false,
          message:
            "We couldn't send your request. Please try again or contact us directly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "Your reservation request has been sent. The restaurant will contact you to confirm.",
    });
  } catch (error) {
    console.error("Reservation submission error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 },
    );
  }
}
