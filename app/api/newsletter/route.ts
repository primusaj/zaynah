import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendNewsletterWelcomeEmail } from '@/lib/resend';

const subscribeSchema = z.object({
  email: z.string().trim().email().max(160),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = subscribeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    let emailSent = false;
    try {
      const result = await sendNewsletterWelcomeEmail(parsed.data.email);
      emailSent = result.sent;
    } catch (err) {
      console.error('Newsletter welcome email error:', err);
    }

    return NextResponse.json({
      subscribed: true,
      emailSent,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to subscribe right now.' }, { status: 500 });
  }
}
