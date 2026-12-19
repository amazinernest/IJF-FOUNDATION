import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../lib/seo';
import { Button } from '../components/ui/Button';
import { PencilHand, RaisedHand } from '../components/decor/Illustrations';

const NotFoundPage: React.FC<{ embedded?: boolean }> = ({ embedded }) => {
  useSEO({ title: 'Page not found', description: 'The page you are looking for could not be found.', noindex: true });
  return (
    <section className="relative overflow-hidden bg-white" aria-labelledby="nf-title">
      <div className="container-site relative py-24 text-center sm:py-32">
        <p className="text-outline-ink font-display text-[clamp(7rem,22vw,15rem)] font-bold leading-none" aria-hidden>404</p>
        <h1 id="nf-title" className="mt-4 text-h2">{embedded ? 'We couldn’t find that page.' : 'This page has moved on.'}</h1>
        <p className="mx-auto mt-4 max-w-lg text-lead">The link may be broken or the page may have been removed. Here are some places to start instead.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="sun">Go to Homepage</Button>
          <Button to="/programs" variant="outline">Our Programmes</Button>
        </div>
        <p className="mt-8 text-[0.95rem]">Need help? <Link to="/contact" className="font-semibold text-deep underline underline-offset-4">Contact us</Link></p>
        <PencilHand className="pointer-events-none absolute -bottom-20 left-0 hidden w-[200px] md:block" />
        <RaisedHand className="pointer-events-none absolute -bottom-24 right-0 hidden w-[190px] md:block" />
      </div>
    </section>
  );
};

export default NotFoundPage;
