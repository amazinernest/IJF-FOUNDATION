import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { BLOG_POSTS } from '../data/foundationData';
import { PageHero } from '../components/layout/PageHero';
import { BlogCard } from '../components/home/BlogCard';
import { Reveal } from '../components/ui/Reveal';
import { cx } from '../lib/format';

const PER_PAGE = 6;

const BlogPage: React.FC = () => {
  useSEO({ title: 'Blog', description: 'Stories, insights and updates from the IJF Foundation on youth development, education, technology and community impact.' });
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const cat = params.get('category') ?? 'All';
  const page = Math.max(1, Number(params.get('page') ?? 1) || 1);
  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

  const update = (next: Record<string, string | null>) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    setParams(p, { replace: true });
  };

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => (cat === 'All' || p.category === cat) && (!term || `${p.title} ${p.excerpt} ${p.content} ${p.category}`.toLowerCase().includes(term)));
  }, [q, cat]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const showFeatured = current === 1 && cat === 'All' && !q && visible.length > 0;
  const [featured, ...rest] = visible;

  return (
    <>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} title="News &" outline="Articles." intro="Stories, insights and updates from our programmes and the young people they serve." />
      <section className="section bg-white" aria-label="Articles">
        <div className="container-site">
          <div className="flex flex-col gap-5 border-b border-line pb-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1" role="group" aria-label="Filter by category">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => update({ category: c === 'All' ? null : c, page: null })}
                  className={cx('shrink-0 border px-4 py-2.5 font-display text-[0.95rem] font-semibold transition-colors', cat === c ? 'border-deep bg-deep text-white' : 'border-line text-ink hover:border-deep')}
                >
                  {c}
                </button>
              ))}
            </div>
            <form role="search" onSubmit={(e) => e.preventDefault()} className="relative w-full lg:w-[340px]">
              <label htmlFor="blog-search" className="sr-only">Search articles</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" aria-hidden />
              <input id="blog-search" type="search" placeholder="Search articles" value={q} onChange={(e) => update({ q: e.target.value || null, page: null })} className="field pl-11 pr-11" />
              {q && (
                <button type="button" onClick={() => update({ q: null })} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-mute hover:text-ink">
                  <X className="h-4 w-4" />
                </button>
              )}
            </form>
          </div>

          <p className="sr-only" role="status" aria-live="polite">{filtered.length} articles found</p>

          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <h2 className="text-2xl">No articles match your search.</h2>
              <button type="button" onClick={() => update({ q: null, category: null })} className="mt-4 font-display font-semibold text-deep underline underline-offset-4">Clear filters</button>
            </div>
          ) : (
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {showFeatured && (
                <Reveal className="lg:row-span-2"><BlogCard post={featured} layout="featured" headingLevel="h2" /></Reveal>
              )}
              {(showFeatured ? rest : visible).map((p, i) => (
                <Reveal key={p.id} delay={i * 0.06}><BlogCard post={p} headingLevel="h2" /></Reveal>
              ))}
            </div>
          )}

          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-14 flex justify-center gap-2">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} type="button" aria-current={n === current ? 'page' : undefined} onClick={() => { update({ page: n === 1 ? null : String(n) }); window.scrollTo({ top: 0 }); }} className={cx('grid h-12 w-12 place-items-center border font-display font-semibold', n === current ? 'border-deep bg-deep text-white' : 'border-line hover:border-deep')}>
                  {n}
                </button>
              ))}
            </nav>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogPage;
