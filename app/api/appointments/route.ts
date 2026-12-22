import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';

const appointmentSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  type: z.enum(['nyc-showroom', 'virtual-consultation']),
  preferredDate: z.string().trim().min(4).max(32),
  interest: z.string().trim().max(240).optional().or(z.literal('')),
});

function esc(v: string) {
  return v
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = appointmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }

    const { fullName, email, type, preferredDate, interest } = parsed.data;
    const ref = `APT-${Math.floor(1000 + Math.random() * 9000)}`;
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'atelier@zaynah.com';

    let emailSent = false;
    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        await resend.emails.send({
          from: `ZAYNAH <${fromEmail}>`,
          to: email,
          subject: `Appointment Request ${ref} — ZAYNAH`,
          html: `
            <div style="font-family:Georgia,serif;max-width:520px;margin:0 auto;padding:36px 24px;background:#ffffff;color:#171614;">
              <div style="letter-spacing:0.28em;font-size:12px;text-transform:uppercase;margin-bottom:24px;">ZAYNAH</div>
              <h1 style="font-weight:400;font-size:26px;margin:0 0 12px;">We look forward to welcoming you, ${esc(fullName)}.</h1>
              <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#665f56;">
                Reference <strong>${ref}</strong> · ${type === 'nyc-showroom' ? 'NYC SoHo Private Showroom' : 'Virtual Video Consultation'} requested for <strong>${esc(preferredDate)}</strong>.
              </p>
              ${interest ? `<p style="font-family:Arial,sans-serif;font-size:13px;color:#665f56;">Notes: ${esc(interest)}</p>` : ''}
            </div>
          `,
        });
        emailSent = true;
      } catch (err) {
        console.error('Appointment email dispatch skipped:', err);
      }
    }

    return NextResponse.json({ ref, emailSent });
  } catch {
    return NextResponse.json({ error: 'Unable to schedule appointment right now.' }, { status: 500 });
  }
}
