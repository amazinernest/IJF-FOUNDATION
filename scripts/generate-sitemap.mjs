// Writes public/sitemap.xml and public/robots.txt from the routes and content slugs.
import { readFileSync, writeFileSync } from 'node:fs';

const site = (process.env.VITE_SITE_URL || process.env.SITE_URL || 'https://ijffoundation.org').replace(/\/$/, '');
const data = readFileSync('src/data/foundationData.ts', 'utf8');
const section = (start, end) => data.slice(data.indexOf(start), end ? data.indexOf(end) : undefined);
const slugs = (src) => [...src.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
const programmes = slugs(section('export const PROGRAMS', 'export const APPROACH_STEPS'));
const posts = [...section('export const BLOG_POSTS').matchAll(/slug: "([^"]+)"[\s\S]*?isoDate: "([^"]+)"/g)].map((m) => ({ slug: m[1], date: m[2] }));

const today = new Date().toISOString().slice(0, 10);
const urls = [
  ['/', '1.0', 'weekly'], ['/about', '0.8', 'monthly'], ['/programs', '0.9', 'monthly'], ['/impact', '0.8', 'monthly'],
  ['/partners', '0.7', 'monthly'], ['/blog', '0.7', 'weekly'], ['/donate', '0.9', 'monthly'], ['/contact', '0.6', 'yearly'],
  ['/get-involved', '0.7', 'monthly'], ['/privacy', '0.3', 'yearly'],
  ...programmes.map((s) => [`/programs/${s}`, '0.8', 'monthly']),
].map(([p, pr, cf]) => ({ loc: site + p, lastmod: today, pr, cf }));
posts.forEach((p) => urls.push({ loc: `${site}/blog/${p.slug}`, lastmod: p.date, pr: '0.6', cf: 'yearly' }));

writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.cf}</changefreq><priority>${u.pr}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /donate/verify\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`sitemap: ${urls.length} urls`);
