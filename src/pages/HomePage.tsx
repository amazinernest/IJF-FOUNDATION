import React from 'react';
import { useSEO } from '../lib/seo';
import { FOUNDATION_INFO, SITE_URL } from '../data/foundationData';
import { Hero } from '../components/home/Hero';
import { TrustStrip } from '../components/home/TrustStrip';
import { MissionProgrammes } from '../components/home/MissionProgrammes';
import { CommunitySupport } from '../components/home/CommunitySupport';
import { DonateBanner } from '../components/home/DonateBanner';
import { ImpactPromise } from '../components/home/ImpactPromise';
import { FeaturedInitiatives } from '../components/home/FeaturedInitiatives';
import { HowWeWork } from '../components/home/HowWeWork';
import { Voices } from '../components/home/Voices';
import { GetInvolved } from '../components/home/GetInvolved';
import { Journal } from '../components/home/Journal';
import { FaqSection } from '../components/home/FaqSection';
import { FAQS } from '../data/foundationData';

const jsonLd = {
  '@type': 'WebSite',
  name: FOUNDATION_INFO.name,
  url: SITE_URL,
  publisher: { '@type': 'NGO', name: FOUNDATION_INFO.name },
  mainEntity: {
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
};

const HomePage: React.FC = () => {
  useSEO({
    title: `${FOUNDATION_INFO.name} | Empowering Youth, Building Communities`,
    description:
      'The Isaac Joseph-Fagbemi Foundation (IJF Foundation) creates opportunities for young Nigerians through education, leadership, skills training and community development. Donate, volunteer or partner with us.',
    jsonLd,
  });
  return (
    <>
      <Hero />
      <TrustStrip />
      <MissionProgrammes />
      <CommunitySupport />
      <DonateBanner />
      <ImpactPromise />
      <FeaturedInitiatives />
      <HowWeWork />
      <div className="h-[clamp(4.5rem,9vw,7.5rem)] bg-white" aria-hidden />
      <Voices />
      <GetInvolved />
      <Journal />
      <FaqSection />
    </>
  );
};

export default HomePage;
