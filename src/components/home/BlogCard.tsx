import React from 'react';
import { Link } from 'react-router-dom';
import type { BlogPost } from '../../types';
import { Photo } from '../ui/Photo';
import { ArrowLink } from '../ui/Button';
import { cx } from '../../lib/format';

/** Horizontal card (reference "News & Articles") or stacked featured card. */
export const BlogCard: React.FC<{ post: BlogPost; layout?: 'row' | 'featured' | 'stack'; headingLevel?: 'h2' | 'h3' }> = ({ post, layout = 'row', headingLevel = 'h3' }) => {
  const H = headingLevel;
  const featured = layout === 'featured';
  const stack = layout === 'stack' || featured;
  return (
    <article className={cx('group flex h-full border border-line bg-white p-3 sm:p-4', stack ? 'flex-col' : 'flex-col xs:flex-row xs:items-center xs:gap-6')}>
      <div className={cx('block shrink-0 overflow-hidden bg-mist', stack ? (featured ? 'aspect-[1.6/1]' : 'aspect-[1.5/1]') : 'aspect-[1.5/1] xs:aspect-square xs:w-[150px] sm:w-[170px]')}>
        <Photo name={post.image} alt="" sizes={stack ? '(min-width:1024px) 45vw, 92vw' : '170px'} className="h-full" imgClassName="group-hover:scale-[1.06]" />
      </div>
      <div className={cx('flex flex-1 flex-col', stack ? 'px-2 pb-3 pt-6 sm:px-3' : 'px-2 pb-3 pt-5 xs:p-0')}>
        <p className="flex flex-wrap items-center gap-x-3 text-[0.9rem]">
          <span className="font-semibold text-coral-dark">{post.category}</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-ink-mute" />
          <time dateTime={post.isoDate}>{post.date}</time>
        </p>
        <H className={cx('mt-3 leading-snug', featured ? 'text-[clamp(1.5rem,2.2vw,2rem)]' : 'text-[1.2rem]')}>
          <Link to={`/blog/${post.slug}`} className="hover:text-deep">
            {post.title}
          </Link>
        </H>
        {stack && <p className="mt-3 text-[0.98rem]">{post.excerpt}</p>}
        <ArrowLink to={`/blog/${post.slug}`} className="mt-5">
          Read More<span className="sr-only">: {post.title}</span>
        </ArrowLink>
      </div>
    </article>
  );
};
