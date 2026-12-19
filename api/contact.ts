import { EMAIL_RE, PHONE_RE, clientIp, error, idempotent, rateLimited, readJson, spamCheck, str } from './_lib/http.js';
import { MAIL_NOT_CONFIGURED, foundationInbox, mailConfigured, renderEmail, sendMail } from './_lib/mail.js';

/** Contact form and partnership enquiries. */
export async function POST(req: Request): Promise<Response> {
  const idem = idempotent(req);
  if (idem.replay) return idem.replay;
  if (rateLimited(`contact:${clientIp(req)}`, 5, 10 * 60_000)) return error('Too many messages from this connection. Please try again in a few minutes.', 429);

  const body = await readJson(req);
  if (!body) return error('Invalid request.', 400);
  const spam = spamCheck(body);
  if (spam) return spam;

  const kind = body.kind === 'partner' ? 'partner' : 'contact';
  const v = {
    name: str(body.name, 120),
    email: str(body.email, 254).toLowerCase(),
    phone: str(body.phone, 30),
    organisation: str(body.organisation, 160),
    topic: str(body.topic, 120),
    message: str(body.message, 4000),
  };
  const fields: Record<string, string> = {};
  if (v.name.length < 2) fields.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(v.email)) fields.email = 'Enter a valid email address.';
  if (v.phone && !PHONE_RE.test(v.phone)) fields.phone = 'Enter a valid phone number.';
  if (kind === 'partner' && v.organisation.length < 2) fields.organisation = 'Please enter your organisation’s name.';
  if (!v.topic) fields.topic = 'Please choose a topic.';
  if (v.message.length < 20) fields.message = 'Please tell us a little more (at least 20 characters).';
  if (Object.keys(fields).length) return error('Please correct the highlighted fields.', 422, fields);

  if (!mailConfigured()) return error(MAIL_NOT_CONFIGURED, 503);

  const title = kind === 'partner' ? `Partnership enquiry: ${v.organisation}` : `Website message: ${v.topic}`;
  const mail = renderEmail(title, [
    ['Name', v.name],
    ['Email', v.email],
    ['Phone', v.phone],
    ...(kind === 'partner' ? ([['Organisation', v.organisation]] as [string, string][]) : []),
    [kind === 'partner' ? 'Partnership type' : 'Topic', v.topic],
    ['Message', v.message],
  ]);
  try {
    await sendMail({ to: foundationInbox(), subject: `[IJF Website] ${title}`, ...mail, replyTo: v.email });
  } catch (e) {
    console.error('contact: send failed', e);
    return error('We could not send your message just now. Please try again, or email info@ijfoundation.org.', 502);
  }
  // Acknowledgement to the sender is best effort.
  const ack = renderEmail('We have received your message', [['Your message', v.message]], `Dear ${v.name}, thank you for contacting the Isaac Joseph-Fagbemi Foundation. Our team will reply within 2–3 business days.`);
  sendMail({ to: v.email, subject: 'Thank you for contacting the IJF Foundation', ...ack }).catch((e) => console.warn('contact: ack failed', e));

  return idem.remember({
    ok: true,
    message: kind === 'partner' ? 'Thank you — your partnership enquiry has been sent. Our team will be in touch within 2–3 business days.' : 'Thank you — your message has been sent. We will reply within 2–3 business days.',
  });
}
