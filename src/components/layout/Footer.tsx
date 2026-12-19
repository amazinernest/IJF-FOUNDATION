import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Phone, Instagram, Facebook, Linkedin, Twitter, MessageCircle } from 'lucide-react';
import { FOUNDATION_INFO, PROGRAMS, whatsappLink } from '../../data/foundationData';
import { NewsletterForm } from '../forms/NewsletterForm';
import { Button } from '../ui/Button';
import { Scribble } from '../decor/Illustrations';

const SOCIAL_ICON: Record<string, React.ElementType> = { Instagram, Facebook, LinkedIn: Linkedin, X: Twitter };

const Col: React.FC<{ title: string; links: { label: string; to: string }[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2 className="mb-6 font-display text-xl font-semibold text-white">{title}</h2>
    <ul className="space-y-1.5">
      {links.map((l) => (
        <li key={l.to + l.label}>
          <Link to={l.to} className="link-underline inline-block py-1 text-[0.98rem] text-white/75 transition-colors hover:text-white">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

export const Footer: React.FC = () => {
  const c = FOUNDATION_INFO.contact;
  return (
    <footer className="relative overflow-hidden bg-deep text-white/75" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">Site footer</h2>
      {/* newsletter */}
      <div className="container-site border-b border-white/15 py-14 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="relative">
            <h2 className="relative inline text-[clamp(1.9rem,3vw,2.6rem)] leading-tight text-white">
              Stay Connected to Our Impact.
              <Scribble className="absolute -right-16 -top-5 hidden w-14 sm:block" />
            </h2>
            <p className="mt-3 max-w-md text-white/70">News from our programmes, new opportunities for young people and ways you can help.</p>
          </div>
          <NewsletterForm dark />
        </div>
      </div>

      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.25fr] lg:gap-10">
        <div>
          <Link to="/" className="inline-block bg-white px-4 py-3" aria-label={`${FOUNDATION_INFO.name} — home`}>
            <img src="/images/ijf-logo-full.png" alt={FOUNDATION_INFO.name} width={387} height={91} className="h-10 w-auto" loading="lazy" />
          </Link>
          <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed">{FOUNDATION_INFO.mission}</p>
          <ul className="mt-7 space-y-3 text-[0.98rem]">
            <li>
              <a href={c.phoneHref} className="inline-flex items-center gap-3 hover:text-white">
                <Phone className="h-4 w-4 text-sun" aria-hidden /> {c.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${c.email}`} className="inline-flex items-center gap-3 hover:text-white">
                <Mail className="h-4 w-4 text-sun" aria-hidden /> {c.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-3">
              <MapPin className="h-4 w-4 text-sun" aria-hidden /> {c.location}
            </li>
          </ul>
          <ul className="mt-7 flex gap-2.5" aria-label="Contact and social channels">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className="grid h-10 w-10 place-items-center border border-white/25 transition-colors hover:border-sun hover:bg-sun hover:text-ink">
                <MessageCircle className="h-4 w-4" aria-hidden />
              </a>
            </li>
            {FOUNDATION_INFO.socials.map((s) => {
              const I = SOCIAL_ICON[s.name] ?? Mail;
              return (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`IJF Foundation on ${s.name}`} className="grid h-10 w-10 place-items-center border border-white/25 transition-colors hover:border-sun hover:bg-sun hover:text-ink">
                    <I className="h-4 w-4" aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <Col
          title="Quick Links"
          links={[
            { label: 'Home', to: '/' },
            { label: 'About Us', to: '/about' },
            { label: 'Our Impact', to: '/impact' },
            { label: 'Partners', to: '/partners' },
            { label: 'Blog', to: '/blog' },
            { label: 'Contact Us', to: '/contact' },
          ]}
        />
        <Col title="Programmes" links={PROGRAMS.map((p) => ({ label: p.shortTitle, to: `/programs/${p.slug}` }))} />
        <div>
          <Col
            title="Get Involved"
            links={[
              { label: 'Make a Donation', to: '/donate' },
              { label: 'Become a Volunteer', to: '/get-involved' },
              { label: 'Partner With Us', to: '/partners#enquiry' },
            ]}
          />
          <div className="mt-10 bg-white p-7 text-ink">
            <p className="font-display text-[1.35rem] font-semibold leading-snug">We Work Together for Every Young Person. Join Us Today!</p>
            <Button to="/donate" variant="sun" className="mt-6 w-full">
              Donate Now
            </Button>
          </div>
        </div>
      </div>

      <div className="container-site flex flex-col items-center justify-between gap-5 border-t border-white/15 py-7 text-sm sm:flex-row">
        <p>© {new Date().getFullYear()} {FOUNDATION_INFO.name}. All rights reserved.</p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <Link to="/privacy" className="link-underline inline-block py-1 hover:text-white">Privacy Policy</Link>
          <span>
            Designed and developed by{' '}
            <a href="https://www.e65web.com.ng/" target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-semibold text-white hover:text-sun">
              E65Web
            </a>
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
            className="group inline-flex items-center gap-2 font-semibold text-white"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center bg-sun text-ink transition-transform group-hover:-translate-y-1">
              <ArrowUp className="h-4 w-4" aria-hidden />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};
