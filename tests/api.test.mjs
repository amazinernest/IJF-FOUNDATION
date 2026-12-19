// Integration tests for the /api functions with Paystack and Resend mocked.
// Run: npm run test:api
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { createHmac } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const out = mkdtempSync(path.join(tmpdir(), 'ijf-api-'));
const entries = ['config', 'contact', 'volunteer', 'newsletter', 'paystack/initialize', 'paystack/verify', 'paystack/webhook'];
await build({ entryPoints: entries.map((e) => `api/${e}.ts`), outdir: out, bundle: true, platform: 'node', format: 'esm', outbase: 'api', logLevel: 'silent' });
const load = (name) => import(pathToFileURL(path.join(out, `${name}.js`)).href + `?t=${Math.random()}`);

const KEY = 'sk_test_abc123';
const calls = [];
let paystackTx = null;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init = {}) => {
  url = String(url);
  calls.push({ url, init, body: init.body ? JSON.parse(init.body) : null });
  const ok = (data) => new Response(JSON.stringify({ status: true, message: 'ok', data }), { status: 200, headers: { 'content-type': 'application/json' } });
  if (url.startsWith('https://api.paystack.co/transaction/initialize')) {
    const b = JSON.parse(init.body);
    return ok({ authorization_url: `https://checkout.paystack.com/${b.reference}`, access_code: 'x', reference: b.reference });
  }
  if (url.startsWith('https://api.paystack.co/plan?')) return ok([]);
  if (url === 'https://api.paystack.co/plan') return ok({ plan_code: 'PLN_monthly' });
  if (url.startsWith('https://api.paystack.co/transaction/verify/')) {
    if (url.endsWith('missing-ref')) return new Response(JSON.stringify({ status: false, message: 'Transaction reference not found' }), { status: 400 });
    return ok(paystackTx);
  }
  if (url === 'https://api.resend.com/emails') return new Response(JSON.stringify({ id: 'em_1' }), { status: 200 });
  if (url === 'https://api.resend.com/contacts') {
    const b = JSON.parse(init.body);
    if (b.email === 'exists@example.com') return new Response(JSON.stringify({ message: 'Contact already exists' }), { status: 409 });
    return new Response(JSON.stringify({ object: 'contact', id: 'c_1' }), { status: 200 });
  }
  return realFetch(url, init);
};

const post = (url, body, headers = {}) =>
  new Request(`https://ijf.test${url}`, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });
const human = { elapsedMs: 8000, website: '' };
const setEnv = (vars) => {
  for (const k of ['PAYSTACK_SECRET_KEY', 'RESEND_API_KEY', 'MAIL_FROM', 'MAIL_TO', 'RESEND_SEGMENT_ID', 'SITE_URL', 'PAYSTACK_ENABLE_MONTHLY']) delete process.env[k];
  Object.assign(process.env, vars);
};

test('config reports everything off without credentials', async () => {
  setEnv({});
  const { GET } = await load('config');
  assert.deepEqual(await GET().json(), { payments: false, paymentsTestMode: false, monthly: false, forms: false, newsletter: false });
});

test('config reports test-mode payments when a test key is set', async () => {
  setEnv({ PAYSTACK_SECRET_KEY: KEY, RESEND_API_KEY: 're_x', MAIL_FROM: 'a@b.org', MAIL_TO: 'c@d.org' });
  const { GET } = await load('config');
  const c = await GET().json();
  assert.equal(c.payments, true);
  assert.equal(c.paymentsTestMode, true);
  assert.equal(c.forms, true);
});

test('initialize refuses when Paystack is not configured (no simulated success)', async () => {
  setEnv({});
  const { POST } = await load('paystack/initialize');
  const res = await POST(post('/api/paystack/initialize', { amount: 5000, email: 'a@b.com', name: 'Ada', ...human }));
  assert.equal(res.status, 503);
});

test('initialize validates amount, name and email server-side', async () => {
  setEnv({ PAYSTACK_SECRET_KEY: KEY });
  const { POST } = await load('paystack/initialize');
  const res = await POST(post('/api/paystack/initialize', { amount: 500, email: 'bad', name: '', ...human }));
  assert.equal(res.status, 422);
  const body = await res.json();
  assert.ok(body.fields.amount && body.fields.email && body.fields.name);
  const big = await POST(post('/api/paystack/initialize', { amount: 20_000_000, email: 'a@b.com', name: 'Ada', ...human }));
  assert.equal(big.status, 422);
  const frac = await POST(post('/api/paystack/initialize', { amount: 1500.5, email: 'a@b.com', name: 'Ada', ...human }));
  assert.equal(frac.status, 422);
});

test('initialize rejects honeypot and too-fast submissions', async () => {
  setEnv({ PAYSTACK_SECRET_KEY: KEY });
  const { POST } = await load('paystack/initialize');
  assert.equal((await POST(post('/api/paystack/initialize', { amount: 5000, email: 'a@b.com', name: 'Ada', website: 'spam', elapsedMs: 9000 }))).status, 400);
  assert.equal((await POST(post('/api/paystack/initialize', { amount: 5000, email: 'a@b.com', name: 'Ada', elapsedMs: 300 }))).status, 400);
});

test('initialize creates a transaction with expected amount in kobo, callback and cancel URLs', async () => {
  setEnv({ PAYSTACK_SECRET_KEY: KEY, SITE_URL: 'https://ijffoundation.org' });
  const { POST } = await load('paystack/initialize');
  calls.length = 0;
  const res = await POST(post('/api/paystack/initialize', { amount: 25000, frequency: 'one-time', programme: 'education', email: 'Ada@Example.com', name: 'Ada Obi', ...human }, { 'idempotency-key': 'k1' }));
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.match(body.authorizationUrl, /^https:\/\/checkout\.paystack\.com\/IJF-\d{8}-[0-9a-f]{12}$/);
  const sent = calls.find((c) => c.url.endsWith('/transaction/initialize')).body;
  assert.equal(sent.amount, 2500000);
  assert.equal(sent.currency, 'NGN');
  assert.equal(sent.email, 'ada@example.com');
  assert.equal(sent.metadata.expected_kobo, 2500000);
  assert.equal(sent.metadata.programme, 'education');
  assert.equal(sent.callback_url, 'https://ijffoundation.org/donate/verify');
  assert.equal(sent.metadata.cancel_action, 'https://ijffoundation.org/donate?cancelled=1');
  // the secret key is only ever sent to Paystack
  assert.equal(calls.find((c) => c.url.endsWith('/transaction/initialize')).init.headers.Authorization, `Bearer ${KEY}`);
  assert.ok(!JSON.stringify(body).includes(KEY));

  // same idempotency key → same response, no second transaction
  calls.length = 0;
  const again = await POST(post('/api/paystack/initialize', { amount: 25000, email: 'ada@example.com', name: 'Ada Obi', ...human }, { 'idempotency-key': 'k1' }));
  assert.deepEqual(await again.json(), body);
  assert.equal(calls.length, 0);
});

test('anonymous donations do not store the donor name', async () => {
  setEnv({ PAYSTACK_SECRET_KEY: KEY });
  const { POST } = await load('paystack/initialize');
  calls.length = 0;
  const res = await POST(post('/api/paystack/initialize', { amount: 5000, email: 'a@b.com', name: 'Secret Person', anonymous: true, ...human }));
  assert.equal(res.status, 200);
  const sent = calls.find((c) => c.url.endsWith('/transaction/initialize')).body;
  assert.equal(sent.metadata.donor_name, '');
  assert.equal(sent.metadata.first_name, undefined);
});

test('monthly gifts attach a Paystack plan', async () => {
  setEnv({ PAYSTACK_SECRET_KEY: KEY });
  const { POST } = await load('paystack/initialize');
  calls.length = 0;
  const res = await POST(post('/api/paystack/initialize', { amount: 10000, frequency: 'monthly', email: 'a@b.com', name: 'Ada', ...human }));
  assert.equal(res.status, 200);
  const sent = calls.find((c) => c.url.endsWith('/transaction/initialize')).body;
  assert.equal(sent.plan, 'PLN_monthly');
  assert.equal(calls.find((c) => c.url === 'https://api.paystack.co/plan').body.amount, 1000000);
});

const tx = (over = {}) => ({ id: 1, status: 'success', reference: 'IJF-20261219-abcdef123456', amount: 2500000, currency: 'NGN', paid_at: '2026-12-19T10:00:00Z', channel: 'card', customer: { email: 'ada@example.com' }, metadata: { expected_kobo: 2500000, programme: 'education', frequency: 'one-time', donor_name: 'Ada Obi', anonymous: false }, ...over });

test('verify reports success only when amount and currency match', async () => {
  setEnv({ PAYSTACK_SECRET_KEY: KEY });
  const { GET } = await load('paystack/verify');
  paystackTx = tx();
  let r = await (await GET(new Request('https://ijf.test/api/paystack/verify?reference=IJF-20261219-abcdef123456'))).json();
  assert.equal(r.status, 'success');
  assert.equal(r.amount, 25000);
  assert.equal(r.donorName, 'Ada Obi');
  assert.equal(r.email, undefined, 'email is not exposed');

  paystackTx = tx({ amount: 100 }); // tampered amount
  r = await (await GET(new Request('https://ijf.test/api/paystack/verify?reference=IJF-20261219-abcdef123456'))).json();
  assert.equal(r.status, 'failed');

  paystackTx = tx({ currency: 'USD' });
  r = await (await GET(new Request('https://ijf.test/api/paystack/verify?reference=IJF-20261219-abcdef123456'))).json();
  assert.equal(r.status, 'failed');

  paystackTx = tx({ status: 'abandoned' });
  r = await (await GET(new Request('https://ijf.test/api/paystack/verify?reference=IJF-20261219-abcdef123456'))).json();
  assert.equal(r.status, 'abandoned');

  paystackTx = tx({ status: 'ongoing' });
  r = await (await GET(new Request('https://ijf.test/api/paystack/verify?reference=IJF-20261219-abcdef123456'))).json();
  assert.equal(r.status, 'pending');

  paystackTx = tx({ metadata: { ...tx().metadata, anonymous: true } });
  r = await (await GET(new Request('https://ijf.test/api/paystack/verify?reference=IJF-20261219-abcdef123456'))).json();
  assert.equal(r.donorName, undefined);
});

test('verify rejects malformed and unknown references', async () => {
  setEnv({ PAYSTACK_SECRET_KEY: KEY });
  const { GET } = await load('paystack/verify');
  assert.equal((await GET(new Request('https://ijf.test/api/paystack/verify?reference=%3Cscript%3E'))).status, 400);
  assert.equal((await GET(new Request('https://ijf.test/api/paystack/verify?reference=missing-ref'))).status, 404);
});

test('webhook rejects bad signatures and processes valid events once', async () => {
  setEnv({ PAYSTACK_SECRET_KEY: KEY, RESEND_API_KEY: 're_x', MAIL_FROM: 'web@ijf.org', MAIL_TO: 'team@ijf.org' });
  const { POST } = await load('paystack/webhook');
  const payload = JSON.stringify({ event: 'charge.success', data: { reference: 'IJF-20261219-abcdef123456', amount: 999999999 } });
  const bad = await POST(new Request('https://ijf.test/api/paystack/webhook', { method: 'POST', headers: { 'x-paystack-signature': 'deadbeef' }, body: payload }));
  assert.equal(bad.status, 401);

  paystackTx = tx();
  calls.length = 0;
  const sig = createHmac('sha512', KEY).update(payload).digest('hex');
  const good = await POST(new Request('https://ijf.test/api/paystack/webhook', { method: 'POST', headers: { 'x-paystack-signature': sig }, body: payload }));
  assert.equal(good.status, 200);
  const mail = calls.find((c) => c.url === 'https://api.resend.com/emails');
  assert.ok(mail, 'foundation notified');
  assert.match(mail.body.subject, /New donation ₦25,000/); // uses verified amount, not the payload's
  assert.ok(calls.some((c) => c.url.includes('/transaction/verify/')), 're-verified with Paystack');

  calls.length = 0;
  const dup = await POST(new Request('https://ijf.test/api/paystack/webhook', { method: 'POST', headers: { 'x-paystack-signature': sig }, body: payload }));
  assert.equal((await dup.json()).duplicate, true);
  assert.equal(calls.length, 0);
});

test('contact form: 503 when email is not configured, 422 on invalid input, 200 when sent', async () => {
  setEnv({});
  let { POST } = await load('contact');
  const valid = { kind: 'contact', name: 'Ada Obi', email: 'ada@example.com', phone: '', organisation: '', topic: 'Programmes', message: 'I would like to learn more about the tutorials.', ...human };
  assert.equal((await POST(post('/api/contact', valid))).status, 503);

  setEnv({ RESEND_API_KEY: 're_x', MAIL_FROM: 'web@ijf.org', MAIL_TO: 'team@ijf.org' });
  ({ POST } = await load('contact'));
  const invalid = await POST(post('/api/contact', { ...valid, email: 'x', message: 'short' }));
  assert.equal(invalid.status, 422);
  assert.ok((await invalid.json()).fields.email);

  calls.length = 0;
  const ok = await POST(post('/api/contact', valid));
  assert.equal(ok.status, 200);
  const toTeam = calls.find((c) => c.url === 'https://api.resend.com/emails' && c.body.to[0] === 'team@ijf.org');
  assert.equal(toTeam.body.reply_to, 'ada@example.com');
  assert.ok(!toTeam.body.html.includes('<script'), 'html escaped');

  const xss = await POST(post('/api/contact', { ...valid, name: '<script>alert(1)</script>' }));
  assert.equal(xss.status, 200);
  const last = calls.filter((c) => c.url === 'https://api.resend.com/emails' && c.body.to[0] === 'team@ijf.org').pop();
  assert.ok(last.body.html.includes('&lt;script&gt;'));
});

test('partner enquiries require an organisation', async () => {
  setEnv({ RESEND_API_KEY: 're_x', MAIL_FROM: 'web@ijf.org', MAIL_TO: 'team@ijf.org' });
  const { POST } = await load('contact');
  const res = await POST(post('/api/contact', { kind: 'partner', name: 'Ada', email: 'a@b.com', organisation: '', topic: 'Programme Sponsorship', message: 'We would like to sponsor a skills cohort next year.', ...human }));
  assert.equal(res.status, 422);
});

test('volunteer form validates areas, availability and consent', async () => {
  setEnv({ RESEND_API_KEY: 're_x', MAIL_FROM: 'web@ijf.org', MAIL_TO: 'team@ijf.org' });
  const { POST } = await load('volunteer');
  const base = { name: 'Ada Obi', email: 'a@b.com', phone: '+234 801 234 5678', location: 'Osogbo', areas: ['Teaching & tutoring'], availability: 'Weekends', skills: '', motivation: 'I want to help young people prepare for their exams.', consent: true, ...human };
  assert.equal((await POST(post('/api/volunteer', { ...base, consent: false }))).status, 422);
  assert.equal((await POST(post('/api/volunteer', { ...base, areas: ['Hacking'] }))).status, 422);
  assert.equal((await POST(post('/api/volunteer', base))).status, 200);
});

test('newsletter: 503 without Resend, subscribes, handles existing contacts', async () => {
  setEnv({});
  let { POST } = await load('newsletter');
  assert.equal((await POST(post('/api/newsletter', { email: 'new@example.com', website: '' }))).status, 503);
  setEnv({ RESEND_API_KEY: 're_x', RESEND_SEGMENT_ID: 'seg_1' });
  ({ POST } = await load('newsletter'));
  calls.length = 0;
  const ok = await POST(post('/api/newsletter', { email: 'new@example.com', website: '' }));
  assert.equal(ok.status, 200);
  assert.deepEqual(calls[0].body.segments, [{ id: 'seg_1' }]);
  const dup = await POST(post('/api/newsletter', { email: 'exists@example.com', website: '' }));
  assert.equal(dup.status, 200);
  assert.match((await dup.json()).message, /already subscribed/);
  assert.equal((await POST(post('/api/newsletter', { email: 'nope', website: '' }))).status, 422);
});
