import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Facebook, Linkedin, Twitter, Link2, Check, MessageCircle } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { BLOG_POSTS, FOUNDATION_INFO, SITE_URL } from '../data/foundationData';
import { Photo } from '../components/ui/Photo';
import { Reveal } from '../components/ui/Reveal';
import { BlogCard } from '../components/home/BlogCard';
import { DonateBanner } from '../components/home/DonateBanner';
import NotFoundPage from './NotFoundPage';

/** Minimal renderer for the article format used in foundationData ("### " headings, blank-line paragraphs). */
const Article: React.FC<{ content: string }> = ({ content }) => (
  <div className="prose-ijf">
    {content.split(/\n\s*\n/).map((block, i) => {
      const t = block.trim();
      if (t.startsWith('### ')) return <h2 key={i} className="mb-3 mt-10 text-[1.6rem]">{t.slice(4)}</h2>;
      return <p key={i}>{t}</p>;
    })}
  </div>
);

const Share: React.FC<{ url: string; title: string }> = ({ url, title }) => {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: 'Share on WhatsApp', href: `https://wa.me/?text=${t}%20${u}`, I: MessageCircle },
    { label: 'Share on Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, I: Facebook },
    { label: 'Share on X', href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, I: Twitter },
    { label: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, I: Linkedin },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-2 font-display font-semibold text-ink">Share</span>
      {links.map(({ label, href, I }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center border border-line text-ink transition-colors hover:border-deep hover:bg-deep hover:text-white">
          <I className="h-4 w-4" aria-hidden />
        </a>
      ))}
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
          } catch {
            /* clipboard unavailable */
          }
        }}
        aria-label="Copy link"
        className="grid h-11 w-11 place-items-center border border-line text-ink transition-colors hover:border-deep hover:bg-deep hover:text-white"
      >
        {copied ? <Check className="h-4 w-4" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
      </button>
      <span role="status" className="sr-only">{copied ? 'Link copied' : ''}</span>
    </div>
  );
};

const BlogPostPage: React.FC = () => {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const url = `${SITE_URL}/blog/${slug}`;
  useSEO(
    post
      ? {
          title: post.title,
          description: post.excerpt,
          type: 'article',
          image: `/images/opt/${post.image}-480.jpg`,
          jsonLd: {
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.isoDate,
            author: { '@type': 'Organization', name: post.author.name },
            publisher: { '@type': 'NGO', name: FOUNDATION_INFO.name, logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/ijf-logo-full.png` } },
            mainEntityOfPage: url,
            image: `${SITE_URL}/images/opt/${post.image}-480.jpg`,
          },
        }
      : { title: 'Article not found', description: 'This article could not be found.', noindex: true },
  );
  if (!post) return <NotFoundPage embedded />;
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site max-w-4xl pb-12 pt-12 text-center sm:pt-16">
            <nav aria-label="Breadcrumb" className="mb-6 text-[0.95rem] text-ink-mute">
              <Link to="/" className="hover:text-ink">Home</Link> <span aria-hidden>/</span> <Link to="/blog" className="hover:text-ink">Blog</Link>
            </nav>
            <p className="flex flex-wrap items-center justify-center gap-x-3 text-[0.95rem]">
              <span className="font-semibold text-coral-dark">{post.category}</span>
              <span aria-hidden className="h-1 w-1 rounded-full bg-ink-mute" />
              <time dateTime={post.isoDate}>{post.date}</time>
              <span aria-hidden className="h-1 w-1 rounded-full bg-ink-mute" />
              <span>{post.readTime}</span>
            </p>
            <h1 className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.12]">{post.title}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lead">{post.excerpt}</p>
            <p className="mt-6 text-[0.95rem]">By <span className="font-semibold text-ink">{post.author.name}</span> · {post.author.role}</p>
          </div>
        </header>
        <div className="container-site max-w-5xl pt-10 sm:pt-14">
          <Reveal className="aspect-[16/9] overflow-hidden bg-mist">
            <Photo name={post.image} alt={post.imageAlt} sizes="(min-width:1100px) 1024px, 92vw" priority bw={false} className="h-full" />
          </Reveal>
        </div>
        <div className="container-site max-w-prose py-14 sm:py-16">
          <Article content={post.content} />
          <div className="mt-12 border-t border-line pt-8">
            <Share url={url} title={post.title} />
          </div>
        </div>
      </article>

      <section className="bg-mist py-[clamp(4rem,8vw,6.5rem)]" aria-labelledby="related-title">
        <div className="container-site">
          <h2 id="related-title" className="text-h2">Related Articles</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {related.map((p) => <BlogCard key={p.id} post={p} />)}
          </div>
        </div>
      </section>
      <div className="h-[clamp(4.5rem,9vw,7.5rem)] bg-white" aria-hidden />
      <DonateBanner />
    </>
  );
};

export default BlogPostPage;
