import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Building2, Repeat, Heart, Info } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { PageHero } from '../components/layout/PageHero';
import { DonationForm } from '../components/forms/DonationForm';
import { Reveal } from '../components/ui/Reveal';
import { ArrowLink } from '../components/ui/Button';
import { FaqSection } from '../components/home/FaqSection';
import { FAQS, FOUNDATION_INFO } from '../data/foundationData';

const IMPACT_LIST = ['Leadership training for young people', 'Educational opportunities and exam preparation', 'Digital and vocational skills programmes', 'Community development initiatives'];

const DonatePage: React.FC = () => {
  useSEO({
    title: 'Donate',
    description: 'Support young people in Nigeria with a one-time or monthly donation to the Isaac Joseph-Fagbemi Foundation. Secure payment in naira through Paystack.',
  });
  const [params] = useSearchParams();
  const cancelled = params.get('cancelled') === '1';

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Donate' }]}
        title="Support"
        outline="Our Work."
        intro="Your support helps us empower young people and strengthen communities. Every contribution makes a real difference."
        hands={false}
      />
      <section className="section bg-mist" aria-label="Make a donation">
        <div className="container-site grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal className="bg-white p-6 sm:p-10 lg:p-12">
            <h2 className="text-[clamp(1.7rem,2.6vw,2.25rem)]">Make a Donation</h2>
            <p className="mt-2 text-ink-mute">Choose an amount and complete your gift on Paystack’s secure checkout.</p>
            {cancelled && (
              <p role="status" className="mt-6 flex gap-3 border border-line bg-mist p-4 text-[0.98rem] text-ink">
                <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> Your payment was cancelled and you have not been charged. You can try again below.
              </p>
            )}
            <div className="mt-8"><DonationForm /></div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={0.1} className="bg-deep p-8 text-white sm:p-10">
              <Heart className="h-8 w-8 text-sun" aria-hidden />
              <h2 className="mt-5 text-2xl text-white">Why your support matters</h2>
              <p className="mt-3 text-white/80">Your donation helps us provide:</p>
              <ul className="mt-5 space-y-3">
                {IMPACT_LIST.map((i) => (
                  <li key={i} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-sun" strokeWidth={3} aria-hidden />{i}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15} className="bg-white p-8 sm:p-10">
              <h2 className="text-2xl">Ways to support</h2>
              <ul className="mt-6 space-y-6">
                <li className="flex gap-4">
                  <Heart className="mt-1 h-5 w-5 shrink-0 text-coral" aria-hidden />
                  <div><h3 className="text-lg">One-time donation</h3><p className="text-[0.97rem]">Support our programmes with a single gift.</p></div>
                </li>
                <li className="flex gap-4">
                  <Repeat className="mt-1 h-5 w-5 shrink-0 text-coral" aria-hidden />
                  <div><h3 className="text-lg">Monthly giving</h3><p className="text-[0.97rem]">Become a recurring donor and help sustain our impact. Cancel at any time.</p></div>
                </li>
                <li className="flex gap-4">
                  <Building2 className="mt-1 h-5 w-5 shrink-0 text-coral" aria-hidden />
                  <div>
                    <h3 className="text-lg">Corporate giving</h3>
                    <p className="text-[0.97rem]">Organisations can support us through sponsorship and social-impact initiatives.</p>
                    <ArrowLink to="/partners#enquiry" className="mt-2">Talk to us</ArrowLink>
                  </div>
                </li>
              </ul>
            </Reveal>
            <Reveal delay={0.2} className="border border-line bg-white p-8 text-[0.97rem]">
              <h2 className="text-lg">Need help with your gift?</h2>
              <p className="mt-2">Call <a className="font-semibold text-deep" href={FOUNDATION_INFO.contact.phoneHref}>{FOUNDATION_INFO.contact.phone}</a> or email <a className="font-semibold text-deep" href={`mailto:${FOUNDATION_INFO.contact.email}`}>{FOUNDATION_INFO.contact.email}</a>.</p>
            </Reveal>
          </div>
        </div>
      </section>
      <div className="h-[clamp(4.5rem,9vw,7.5rem)] bg-white" aria-hidden />
      <FaqSection items={FAQS.filter((_, i) => [0, 1, 2, 3, 7].includes(i))} title="Questions About Giving" />
    </>
  );
};

export default DonatePage;
