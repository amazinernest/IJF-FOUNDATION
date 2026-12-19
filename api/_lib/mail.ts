import { env, escapeHtml } from './http.js';

/* Email delivery through Resend's REST API (https://resend.com). */

export const mailConfigured = () => !!(env('RESEND_API_KEY') && env('MAIL_FROM') && env('MAIL_TO'));

export const MAIL_NOT_CONFIGURED =
  'Our online message service is not switched on yet. Please email info@ijfoundation.org or chat with us on WhatsApp on +234 811 711 4735.';

interface Mail {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export async function sendMail(m: Mail): Promise<void> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env('RESEND_API_KEY')}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env('MAIL_FROM'), to: m.to, subject: m.subject, html: m.html, text: m.text, ...(m.replyTo ? { reply_to: m.replyTo } : {}) }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Resend ${res.status}: ${detail.slice(0, 300)}`);
  }
}

export const foundationInbox = () => env('MAIL_TO').split(',').map((s) => s.trim()).filter(Boolean);

/** Simple branded email: a title and a table of fields. */
export function renderEmail(title: string, rows: [string, string][], intro = '') {
  const html = `<!doctype html><html><body style="margin:0;background:#f5f6f8;font-family:Arial,Helvetica,sans-serif;color:#15233d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff">
<tr><td style="background:#0f3a63;padding:20px 28px;color:#ffffff;font-size:18px;font-weight:bold">Isaac Joseph-Fagbemi Foundation</td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 12px;font-size:22px">${escapeHtml(title)}</h1>
${intro ? `<p style="margin:0 0 20px;line-height:1.6">${escapeHtml(intro)}</p>` : ''}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
${rows.map(([k, v]) => `<tr><td style="padding:10px 12px;border:1px solid #e0e0e0;background:#f5f6f8;font-weight:bold;width:34%;vertical-align:top">${escapeHtml(k)}</td><td style="padding:10px 12px;border:1px solid #e0e0e0;white-space:pre-wrap;line-height:1.5">${escapeHtml(v || '—')}</td></tr>`).join('')}
</table></td></tr></table></td></tr></table></body></html>`;
  const text = `${title}\n\n${intro ? intro + '\n\n' : ''}${rows.map(([k, v]) => `${k}: ${v || '—'}`).join('\n')}`;
  return { html, text };
}
