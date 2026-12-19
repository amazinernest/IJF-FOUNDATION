import React from 'react';
import { BLOG_POSTS } from '../../data/foundationData';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { BlogCard } from './BlogCard';

export const Journal: React.FC = () => {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <section className="section bg-white pt-0" aria-labelledby="journal-title">
      <div className="container-site">
        <SectionHeading id="journal-title" align="center" title="News & Articles" />
        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
          <Reveal className="h-full"><BlogCard post={featured} layout="featured" /></Reveal>
          <div className="grid gap-6">
            {rest.slice(0, 2).map((p, i) => (
              <Reveal key={p.id} delay={0.08 * (i + 1)}><BlogCard post={p} /></Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mt-12 text-center">
          <Button to="/blog" variant="deep">View All Articles</Button>
        </Reveal>
      </div>
    </section>
  );
};
