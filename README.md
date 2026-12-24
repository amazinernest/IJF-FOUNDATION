# Isaac Joseph-Fagbemi Foundation

Website for a Nigerian nonprofit that helps young people learn, lead and succeed. Includes online giving with Paystack. Designed and developed by [E65web Studio](https://www.e65web.com.ng/).

**[Visit the live site](https://www.ijffoundation.org/)** | **[Read the case study](https://www.e65web.com.ng/work/ijf-foundation/)**

[![Isaac Joseph-Fagbemi Foundation](https://raw.githubusercontent.com/amazinernest/e65web-studio/main/assets/work/ijf-1.webp)](https://www.ijffoundation.org/)

The website of the **Isaac Joseph-Fagbemi Foundation (IJF Foundation)**, a Nigerian nonprofit empowering young people through education, leadership development, skills training and community initiatives.

The design uses the foundation's own colours of navy, coral and sun yellow, with original line illustrations drawn for this site.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, TypeScript, Vite 6, Tailwind CSS 3, Framer Motion, React Router 6, Lucide icons |
| Fonts | Outfit Variable (display) and DM Sans Variable (body), self-hosted via Fontsource |
| Backend | Vercel serverless functions in `/api` (Web `Request`/`Response` handlers) |
| Payments | Paystack (server-side initialisation, verification and signed webhooks) |
| Email | Resend (form notifications, acknowledgements, donation alerts, newsletter contacts) |
| Hosting | Vercel (project `ijf-foundation`, deploys from `main`) |

## Getting started

```bash
npm ci                 # install dependencies
cp .env.example .env.local   # then fill in the keys you have
npm run dev            # http://localhost:5173 (the /api functions also run locally)
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server, plus a local bridge that runs the `/api` functions |
| `npm run build` | Generates the sitemap and robots.txt, type-checks the frontend and API, then builds into `dist/` |
| `npm run preview` | Serves the production build |
| `npm run lint` | TypeScript checks for the frontend and the API |
| `npm test` | API integration tests (Paystack and Resend are mocked) |
| `npm run images` | Regenerates responsive AVIF/WebP/JPEG images in `public/images/opt` |

## Configuration

Set these in **Vercel → Project → Settings → Environment Variables** (and in `.env.local` for local work). See `.env.example`.

| Variable | Required for | Notes |
| --- | --- | --- |
| `SITE_URL`, `VITE_SITE_URL` | Canonical URLs, sitemap, Paystack callback | e.g. `https://ijffoundation.org` |
| `PAYSTACK_SECRET_KEY` | Donations | `sk_test_…` while testing, `sk_live_…` in production. **Server only.** |
| `PAYSTACK_ENABLE_MONTHLY` | Monthly giving | Defaults to on. Set `false` to hide. |
| `RESEND_API_KEY` | Forms, donation alerts, newsletter | |
| `MAIL_FROM` | Forms | Sender on a domain verified in Resend |
| `MAIL_TO` | Forms | Inbox(es) for submissions, comma-separated |
| `RESEND_SEGMENT_ID` | Newsletter (optional) | Adds subscribers to a Resend segment |
| `VITE_SOCIAL_INSTAGRAM` / `_FACEBOOK` / `_LINKEDIN` / `_X` | Footer social links | Links only render when a real profile URL is set |

**Until the keys are set, nothing is faked.** `/api/config` tells the site which services are live:
- The donate button reads “Online payments coming soon” and offers WhatsApp and email instead.
- Forms return a clear “service not switched on yet” message with direct contact details.

### Paystack setup

1. Add `PAYSTACK_SECRET_KEY` (test key first) and redeploy.
2. In the Paystack dashboard → *Settings → API Keys & Webhooks*, set the webhook URL to `https://<your-domain>/api/paystack/webhook`.
3. Make a test donation with Paystack's test cards. You should see:
   - the hosted checkout;
   - a return to `/donate/verify` showing a confirmed thank-you;
   - a “New donation” email at `MAIL_TO`.
4. Switch to the live key when ready.

How the payment flow protects the foundation:
- `POST /api/paystack/initialize` validates the amount (₦1,000 – ₦10,000,000) server-side and stores the expected amount in kobo in the transaction metadata. Monthly gifts use a Paystack plan, which is created automatically for each amount.
- `GET /api/paystack/verify` re-checks the transaction with Paystack. It reports success only if the status is `success`, the currency is NGN **and** the amount equals the amount initialised. The donor's email is never returned to the browser.
- `POST /api/paystack/webhook` verifies the `x-paystack-signature` HMAC-SHA512, re-verifies the transaction through the API (it never trusts the payload's amount), skips duplicates and emails the foundation.
- Idempotency keys stop double-clicks from creating duplicate transactions or submissions.

### Resend setup

Verify the sending domain in Resend, create an API key, then set `RESEND_API_KEY`, `MAIL_FROM` and `MAIL_TO`. Contact, partnership and volunteer submissions go to `MAIL_TO` with the sender as reply-to, and the sender gets an acknowledgement. Newsletter sign-ups are added to Resend Contacts.

## Project structure

```
api/                      Vercel functions (config, contact, volunteer, newsletter, paystack/*)
  _lib/                   shared helpers (validation, rate limiting, mail, Paystack)
public/images/opt/        responsive images generated by scripts/optimize-images.mjs
scripts/                  image optimisation, sitemap and robots generation
src/
  components/
    decor/                original SVG illustrations and icons
    forms/                donation, enquiry, volunteer and newsletter forms
    home/                 homepage sections (also reused on inner pages)
    layout/               header, footer, page hero, WhatsApp widget
    ui/                   buttons, photo, reveal animations, counter, marquee, accordion, gallery
  data/foundationData.ts  all site content (programmes, activities, stats, posts, FAQs)
  lib/                    API client, SEO hook, formatting
  pages/                  one file per route (lazy-loaded)
tests/                    API integration tests
```

Routes: `/`, `/about`, `/programs`, `/programs/:slug`, `/impact`, `/partners`, `/blog`, `/blog/:slug`, `/donate`, `/donate/verify`, `/contact`, `/get-involved`, `/privacy`, and a designed 404 page for anything else.

## Content policy

All facts on the site must be verifiable (see the note at the top of `src/data/foundationData.ts`).

- **Impact figures:** the previous build showed 5,000+ youth reached, 1,200+ students, 850+ digitally trained and 15+ partners. None of these appears on the live site, so they are stored as `verified: false` and are not displayed. Set `verified: true` once the foundation confirms a figure.
- **Activities** on the Impact and programme pages come from the foundation's own published flyers in `public/images`.
- **Fundraising cards** show goals and progress only when `goalNaira` and `raisedNaira` are filled in for a campaign.
- **Testimonials:** the quote slider uses the foundation's own words until consented testimonials are supplied.
- **Partner logos:** only named, confirmed collaborators are listed. Add logos with permission.

## Accessibility and performance

Built to WCAG 2.2 AA:
- semantic landmarks and a skip link;
- keyboard-operable menus, accordions, slider and lightbox;
- visible focus states, labelled form fields with inline errors, and live status messages;
- `prefers-reduced-motion` support.

Performance:
- route-level code splitting;
- preloaded, self-hosted variable fonts;
- AVIF/WebP images with responsive `srcset` and intrinsic sizes;
- immutable caching for hashed assets (see `vercel.json`).

---

Designed and developed by [E65Web](https://www.e65web.com.ng/).
