import React from 'react';
import { useSEO } from '../lib/seo';
import { FOUNDATION_INFO } from '../data/foundationData';
import { PageHero } from '../components/layout/PageHero';

const PrivacyPage: React.FC = () => {
  useSEO({ title: 'Privacy Policy', description: 'How the Isaac Joseph-Fagbemi Foundation collects, uses and protects personal information.' });
  const c = FOUNDATION_INFO.contact;
  return (
    <>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} title="Privacy" outline="Policy." hands={false} />
      <section className="section bg-white">
        <div className="container-site max-w-prose prose-ijf">
          <p><em>Last updated: December 2026</em></p>
          <p>The {FOUNDATION_INFO.name} (“we”, “us”) respects your privacy. This policy explains what personal information we collect through this website and how we use it, in line with the Nigeria Data Protection Act 2023.</p>
          <h3>What we collect</h3>
          <p>We collect the information you give us when you contact us, apply to volunteer, enquire about a partnership, subscribe to updates or make a donation. This may include your name, email address, phone number, organisation and the content of your message.</p>
          <h3>Donations</h3>
          <p>Donations are processed by Paystack. Your card and bank details are entered on Paystack’s secure checkout and are never sent to or stored on our servers. We receive confirmation of your payment, the amount, the programme you chose and the contact details you provide. If you choose to give anonymously, we will not publish your name.</p>
          <h3>How we use your information</h3>
          <p>We use your information to respond to you, process and acknowledge donations, manage volunteer and partnership applications and, if you subscribe, send occasional updates about our work. We do not sell or rent your personal information.</p>
          <h3>Service providers</h3>
          <p>We use trusted providers to run this website, process payments (Paystack) and send email. They process data only on our instructions.</p>
          <h3>Retention</h3>
          <p>We keep personal information only for as long as we need it for the purposes above or as required by law, including financial record-keeping requirements for donations.</p>
          <h3>Your rights</h3>
          <p>You can ask to access, correct or delete your personal information, or unsubscribe from updates at any time. Every newsletter includes an unsubscribe link.</p>
          <h3>Contact</h3>
          <p>For any privacy question or request, email <a href={`mailto:${c.email}`} className="text-deep underline">{c.email}</a> or call {c.phone}.</p>
        </div>
      </section>
    </>
  );
};

export default PrivacyPage;
