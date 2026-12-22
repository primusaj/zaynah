import { Resend } from 'resend';

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export interface OrderEmailLine {
  title: string;
  subtitle: string;
  quantity: number;
  unitPrice: number;
  bandEngraving?: string;
  diamondInscription?: string;
}

export interface OrderEmailPayload {
  orderRef: string;
  customerName: string;
  customerEmail: string;
  shippingCity: string;
  totalUsd: number;
  items: OrderEmailLine[];
}

export async function sendOrderConfirmationEmail(
  payload: OrderEmailPayload
): Promise<{ sent: boolean; provider: 'resend' | 'preview-log' }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'atelier@zaynah.com';

  if (!apiKey) {
    return { sent: false, provider: 'preview-log' };
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(payload.customerName);
  const safeRef = escapeHtml(payload.orderRef);
  const safeCity = escapeHtml(payload.shippingCity);

  const linesHtml = payload.items
    .map((item) => {
      const engravings: string[] = [];
      if (item.bandEngraving) {
        engravings.push(`Band engraving: "${escapeHtml(item.bandEngraving)}"`);
      }
      if (item.diamondInscription) {
        engravings.push(`Diamond girdle inscription: "${escapeHtml(item.diamondInscription)}"`);
      }
      return `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #e2ddd4;">
            <div style="font-size:15px;color:#171614;">${escapeHtml(item.title)}</div>
            <div style="font-size:12px;color:#6b655d;margin-top:2px;">${escapeHtml(item.subtitle)} · Qty ${item.quantity}</div>
            ${engravings.length ? `<div style="font-size:12px;color:#7b603a;margin-top:4px;">${engravings.join(' · ')}</div>` : ''}
          </td>
          <td style="padding:14px 0;border-bottom:1px solid #e2ddd4;text-align:right;font-size:14px;color:#171614;">
            $${(item.unitPrice * item.quantity).toLocaleString('en-US')}
          </td>
        </tr>
      `;
    })
    .join('');

  await resend.emails.send({
    from: `ZAYNAH <${fromEmail}>`,
    to: payload.customerEmail,
    subject: `Order ${payload.orderRef} — Your ZAYNAH Commission`,
    html: `
      <div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:40px 24px;background:#ffffff;color:#171614;">
        <div style="letter-spacing:0.28em;font-size:13px;text-transform:uppercase;color:#171614;margin-bottom:28px;">ZAYNAH</div>
        <h1 style="font-weight:400;font-size:28px;margin:0 0 12px;">Thank you, ${safeName}.</h1>
        <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#6b655d;margin:0 0 28px;">
          Commission <strong>${safeRef}</strong> has been received by our New York atelier. Insured delivery to ${safeCity} will be scheduled upon final gemologist inspection.
        </p>
        <table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;">
          ${linesHtml}
          <tr>
            <td style="padding:18px 0 0;font-size:14px;font-weight:600;">Total (Insured Express Included)</td>
            <td style="padding:18px 0 0;text-align:right;font-size:16px;font-weight:600;">$${payload.totalUsd.toLocaleString('en-US')}</td>
          </tr>
        </table>
        <p style="font-family:Arial,sans-serif;font-size:12px;color:#6b655d;margin-top:32px;">
          Questions? Reply directly to our concierge desk or reference ${safeRef}.
        </p>
      </div>
    `,
  });

  return { sent: true, provider: 'resend' };
}

export async function sendNewsletterWelcomeEmail(
  email: string
): Promise<{ sent: boolean; provider: 'resend' | 'preview-log' }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'atelier@zaynah.com';

  if (!apiKey) {
    return { sent: false, provider: 'preview-log' };
  }

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from: `ZAYNAH <${fromEmail}>`,
    to: email,
    subject: 'Welcome to ZAYNAH',
    html: `
      <div style="font-family:Georgia,serif;max-width:520px;margin:0 auto;padding:40px 24px;background:#ffffff;color:#171614;">
        <div style="letter-spacing:0.28em;font-size:13px;text-transform:uppercase;margin-bottom:24px;">ZAYNAH</div>
        <h1 style="font-weight:400;font-size:26px;margin:0 0 12px;">A quiet note from our studio.</h1>
        <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#6b655d;">
          Thank you for joining our atelier dispatches. You will receive seasonal diamond parcel releases, private New York showroom invitations, and notes on heirloom care.
        </p>
      </div>
    `,
  });

  return { sent: true, provider: 'resend' };
}
