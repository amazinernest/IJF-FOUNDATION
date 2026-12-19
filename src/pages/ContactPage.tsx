import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { FOUNDATION_INFO, whatsappLink } from '../data/foundationData';
import { PageHero } from '../components/layout/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { EnquiryForm } from '../components/forms/EnquiryForm';

const ContactPage: React.FC = () => {
  useSEO({ title: 'Contact Us', description: 'Get in touch with the Isaac Joseph-Fagbemi Foundation by phone, WhatsApp, email or our contact form. We reply within 2–3 business days.' });
  const c = FOUNDATION_INFO.contact;
  const cards = [
    { I: Phone, label: 'Phone', value: c.phone, href: c.phoneHref, tone: 'bg-sky' },
    { I: MessageCircle, label: 'WhatsApp', value: c.whatsapp, href: whatsappLink(), tone: 'bg-mint', external: true },
    { I: Mail, label: 'Email', value: c.email, href: `mailto:${c.email}`, tone: 'bg-sun-soft' },
    { I: Clock, label: 'Response time', value: `Within ${c.responseTime}`, tone: 'bg-coral-soft' },
  ];
  return (
    <>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} title="Get in" outline="Touch Now." intro="We welcome partnerships, collaborations and enquiries about our programmes. We would love to hear from you." />

      <section className="section-sm bg-white" aria-label="Contact details">
        <div className="container-site grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ I, label, value, href, tone, external }, i) => {
            const body = (
              <>
                <I className="h-7 w-7 text-ink" aria-hidden />
                <p className="mt-6 font-display text-sm font-semibold uppercase tracking-[0.14em] text-ink-mute">{label}</p>
                <p className="mt-1 break-words font-display text-[1.2rem] font-semibold text-ink">{value}</p>
              </>
            );
            return (
              <Reveal key={label} delay={i * 0.06}>
                {href ? (
                  <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`block h-full p-7 transition-transform hover:-translate-y-1 ${tone}`}>{body}</a>
                ) : (
                  <div className={`h-full p-7 ${tone}`}>{body}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="contact-form-title">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <Reveal className="bg-white p-6 sm:p-10">
            <h2 id="contact-form-title" className="text-[clamp(1.7rem,2.6vw,2.25rem)]">Send Us a Message</h2>
            <p className="mb-8 mt-2 text-ink-mute">For urgent matters, please call us directly.</p>
            <EnquiryForm kind="contact" />
          </Reveal>
          <div className="space-y-5">
            <Reveal delay={0.1} className="overflow-hidden bg-white">
              <iframe
                title="Map of Imesi-Ile, Osun State, where our programmes take place"
                src="https://maps.google.com/maps?q=Imesi-Ile%2C%20Osun%20State%2C%20Nigeria&z=13&output=embed"
                className="block h-[320px] w-full grayscale-[0.4]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex gap-3 p-6">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-coral" aria-hidden />
                <div>
                  <h3 className="text-lg">Where we work</h3>
                  <p className="text-[0.97rem]">Our programmes take place in {c.programmeBase}. Please contact us to arrange a visit.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15} className="bg-deep p-8 text-white">
              <h3 className="text-xl text-white">Prefer WhatsApp?</h3>
              <p className="mt-2 text-white/80">Chat with our team about donations, programmes and volunteering.</p>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[52px] items-center gap-2 bg-sun px-6 font-display font-semibold text-ink hover:bg-white">
                <MessageCircle className="h-5 w-5" aria-hidden /> Chat on WhatsApp
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
