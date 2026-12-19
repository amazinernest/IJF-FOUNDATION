import { EMAIL_RE, PHONE_RE, clientIp, error, idempotent, rateLimited, readJson, spamCheck, str } from './_lib/http.js';
import { MAIL_NOT_CONFIGURED, foundationInbox, mailConfigured, renderEmail, sendMail } from './_lib/mail.js';

const AREAS = ['Teaching & tutoring', 'Mentoring young people', 'Digital skills training', 'Vocational skills', 'Events & outreach', 'Media & communications', 'Research & policy', 'Fundraising'];
const AVAILABILITY = ['Weekdays', 'Weekends', 'Holiday periods', 'Remote only'];

/** Volunteer applications. */
export async function POST(req: Request): Promise<Response> {
  const idem = idempotent(req);
  if (idem.replay) return idem.replay;
  if (rateLimited(`volunteer:${clientIp(req)}`, 4, 10 * 60_000)) return error('Too many applications from this connection. Please try again later.', 429);

  const body = await readJson(req);
  if (!body) return error('Invalid request.', 400);
  const spam = spamCheck(body);
  if (spam) return spam;

  const areas = Array.isArray(body.areas) ? body.areas.map((a) => str(a, 60)).filter((a) => AREAS.includes(a)) : [];
  const v = {
    name: str(body.name, 120),
    email: str(body.email, 254).toLowerCase(),
    phone: str(body.phone, 30),
    location: str(body.location, 120),
    availability: str(body.availability, 40),
    skills: str(body.skills, 1500),
    motivation: str(body.motivation, 3000),
    consent: body.consent === true,
  };
  const fields: Record<string, string> = {};
  if (v.name.length < 2) fields.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(v.email)) fields.email = 'Enter a valid email address.';
  if (!PHONE_RE.test(v.phone)) fields.phone = 'Enter a phone number we can reach you on.';
  if (v.location.length < 2) fields.location = 'Tell us where you are based.';
  if (!areas.length) fields.areas = 'Choose at least one area.';
  if (!AVAILABILITY.includes(v.availability)) fields.availability = 'Choose your availability.';
  if (v.motivation.length < 30) fields.motivation = 'Please write at least 30 characters.';
  if (!v.consent) fields.consent = 'Please confirm so that we can contact you.';
  if (Object.keys(fields).length) return error('Please correct the highlighted fields.', 422, fields);

  if (!mailConfigured()) return error(MAIL_NOT_CONFIGURED, 503);

  const mail = renderEmail(`Volunteer application: ${v.name}`, [
    ['Name', v.name],
    ['Email', v.email],
    ['Phone', v.phone],
    ['Location', v.location],
    ['Areas', areas.join(', ')],
    ['Availability', v.availability],
    ['Skills & experience', v.skills],
    ['Motivation', v.motivation],
    ['Consent to contact', 'Yes'],
  ]);
  try {
    await sendMail({ to: foundationInbox(), subject: `[IJF Website] Volunteer application: ${v.name}`, ...mail, replyTo: v.email });
  } catch (e) {
    console.error('volunteer: send failed', e);
    return error('We could not submit your application just now. Please try again shortly.', 502);
  }
  const ack = renderEmail('Thank you for applying to volunteer', [['Areas', areas.join(', ')], ['Availability', v.availability]], `Dear ${v.name}, thank you for offering your time to the Isaac Joseph-Fagbemi Foundation. Our team will review your application and contact you about suitable opportunities.`);
  sendMail({ to: v.email, subject: 'Your IJF Foundation volunteer application', ...ack }).catch((e) => console.warn('volunteer: ack failed', e));

  return idem.remember({ ok: true, message: 'Thank you — your application has been received. Our team will contact you about suitable opportunities.' });
}
