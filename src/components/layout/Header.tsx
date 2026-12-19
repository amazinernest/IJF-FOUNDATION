import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Phone, Mail } from 'lucide-react';
import { PROGRAMS, FOUNDATION_INFO } from '../../data/foundationData';
import { Button } from '../ui/Button';
import { EASE } from '../ui/Reveal';
import { cx } from '../../lib/format';

type NavChild = { label: string; to: string; note?: string };
type NavItem = { label: string; to: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'Our Story', to: '/about', note: 'Mission, vision and values' },
      { label: 'Our Impact', to: '/impact', note: 'What we have delivered' },
      { label: 'Partners', to: '/partners', note: 'Collaborate with us' },
    ],
  },
  {
    label: 'Our Programmes',
    to: '/programs',
    children: [
      ...PROGRAMS.map((p) => ({ label: p.shortTitle, to: `/programs/${p.slug}`, note: p.number })),
      { label: 'All Programmes', to: '/programs' },
    ],
  },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
];

export const Logo: React.FC<{ light?: boolean; className?: string }> = ({ light, className }) => (
  <Link to="/" className={cx('inline-flex shrink-0 items-center', className)} aria-label={`${FOUNDATION_INFO.name} — home`}>
    <img
      src={light ? '/images/ijf-logo-full-light.png' : '/images/ijf-logo-full.png'}
      alt={FOUNDATION_INFO.name}
      width={387}
      height={91}
      className="hidden h-9 w-auto min-[375px]:block xs:h-10 sm:h-11"
    />
    <img src="/images/ijf-mark.png" alt={FOUNDATION_INFO.name} width={512} height={512} className="h-11 w-11 min-[375px]:hidden" />
  </Link>
);

const isActive = (pathname: string, item: NavItem) =>
  item.to === '/' ? pathname === '/' : pathname.startsWith(item.to) || !!item.children?.some((c) => c.to !== '/' && pathname.startsWith(c.to));

const Dropdown: React.FC<{ item: NavItem; active: boolean }> = ({ item, active }) => {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLLIElement>(null);
  const timer = useRef<number>();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        wrap.current?.querySelector<HTMLButtonElement>('button')?.focus();
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const enter = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const leave = () => {
    timer.current = window.setTimeout(() => setOpen(false), 140);
  };
  const isProgrammes = item.children!.length > 4;

  return (
    <li ref={wrap} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        onBlur={(e) => !wrap.current?.contains(e.relatedTarget as Node) && setOpen(false)}
        className={cx('flex items-center gap-1 py-2 text-[1.05rem] text-ink transition-colors hover:text-deep xl:text-lg', active && 'font-medium text-deep')}
      >
        <span className={cx('link-underline', active && '[background-size:100%_1.5px]')}>{item.label}</span>
        <ChevronDown className={cx('h-4 w-4 transition-transform duration-300', open && 'rotate-180')} aria-hidden strokeWidth={2.5} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5"
            onBlur={(e) => !wrap.current?.contains(e.relatedTarget as Node) && setOpen(false)}
          >
            <ul
              className={cx(
                'border border-line bg-white p-3 shadow-[0_24px_50px_-20px_rgba(21,35,61,0.25)]',
                isProgrammes ? 'grid w-[560px] grid-cols-2 gap-1' : 'w-[290px]',
              )}
            >
              {item.children!.map((c) => (
                <li key={c.to + c.label} className={cx(c.label === 'All Programmes' && 'col-span-2 border-t border-line pt-1')}>
                  <NavLink
                    to={c.to}
                    end
                    className={({ isActive: a }) =>
                      cx('flex items-baseline gap-3 px-4 py-3 transition-colors hover:bg-mist', a && 'bg-cream')
                    }
                  >
                    {isProgrammes && c.note && <span className="font-display text-sm text-coral-dark">{c.note}</span>}
                    <span>
                      <span className="block font-display text-[1rem] font-semibold text-ink">{c.label}</span>
                      {!isProgrammes && c.note && <span className="mt-0.5 block text-sm text-ink-mute">{c.note}</span>}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

const MenuToggle: React.FC<{ open: boolean; onClick: () => void }> = ({ open, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-expanded={open}
    aria-controls="mobile-menu"
    aria-label={open ? 'Close menu' : 'Open menu'}
    className="relative grid h-12 w-12 place-items-center border border-line bg-white lg:hidden"
  >
    <span className="relative block h-4 w-6">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute left-0 h-[2px] w-6 bg-ink"
          initial={false}
          animate={
            open
              ? i === 1
                ? { opacity: 0, x: 8 }
                : { top: 7, rotate: i === 0 ? 45 : -45 }
              : { top: i * 7, rotate: 0, opacity: 1, x: 0 }
          }
          transition={{ duration: 0.3, ease: EASE }}
        />
      ))}
    </span>
  </button>
);

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const { pathname } = useLocation();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenSub(null);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    window.setTimeout(() => panel.current?.querySelector<HTMLElement>('a,button')?.focus(), 50);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-sun focus:px-4 focus:py-2 focus:font-display focus:font-semibold focus:text-ink">
        Skip to content
      </a>
      <div
        className={cx(
          'border-b bg-white transition-[box-shadow,border-color] duration-300',
          scrolled ? 'border-transparent shadow-[0_18px_40px_-22px_rgba(21,35,61,0.22)]' : 'border-line/70',
        )}
      >
        <div className="container-site flex h-[76px] items-center justify-between gap-6 sm:h-[82px]">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-9">
              {NAV.map((item) =>
                item.children ? (
                  <Dropdown key={item.label} item={item} active={isActive(pathname, item)} />
                ) : (
                  <li key={item.label}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive: a }) => cx('link-underline py-2 text-[1.05rem] text-ink transition-colors hover:text-deep xl:text-lg', a && 'font-medium text-deep')}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="flex items-center gap-2 xs:gap-3 xl:gap-6">
            <NavLink
              to="/get-involved"
              className={({ isActive: a }) => cx('link-underline hidden py-2 font-display text-[1.05rem] font-semibold text-deep xl:inline', a && 'text-coral-dark')}
            >
              Become a Volunteer
            </NavLink>
            <Button to="/donate" variant="sun" className="whitespace-nowrap !min-h-[48px] !px-4 !text-[0.95rem] xs:!px-5 xs:!text-base sm:!px-6">
              Donate Now
            </Button>
            <MenuToggle open={menuOpen} onClick={() => setMenuOpen((o) => !o)} />
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto bg-white sm:top-[82px] lg:hidden"
          >
            <nav aria-label="Mobile" className="container-site flex min-h-full flex-col pb-10 pt-4">
              <ul className="divide-y divide-line border-b border-line">
                {[...NAV, { label: 'Get Involved', to: '/get-involved' }].map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.45, ease: EASE }}
                  >
                    {'children' in item && item.children ? (
                      <>
                        <button
                          type="button"
                          className="flex w-full items-center justify-between py-4 text-left font-display text-2xl font-semibold text-ink"
                          aria-expanded={openSub === item.label}
                          onClick={() => setOpenSub((s) => (s === item.label ? null : item.label))}
                        >
                          {item.label}
                          <ChevronDown className={cx('h-6 w-6 transition-transform', openSub === item.label && 'rotate-180')} aria-hidden />
                        </button>
                        <AnimatePresence initial={false}>
                          {openSub === item.label && (
                            <motion.ul
                              initial={{ height: 0 }}
                              animate={{ height: 'auto' }}
                              exit={{ height: 0 }}
                              transition={{ duration: 0.35, ease: EASE }}
                              className="overflow-hidden"
                            >
                              {item.children.map((c) => (
                                <li key={c.to + c.label}>
                                  <NavLink to={c.to} end className={({ isActive: a }) => cx('block py-2.5 pl-4 text-lg text-ink-soft', a && 'font-semibold text-deep')}>
                                    {c.label}
                                  </NavLink>
                                </li>
                              ))}
                              <li className="h-3" />
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive: a }) => cx('block py-4 font-display text-2xl font-semibold text-ink', a && 'text-deep underline decoration-sun decoration-4 underline-offset-8')}
                      >
                        {item.label}
                      </NavLink>
                    )}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <Button to="/donate" variant="sun">Donate Now</Button>
                <Button to="/partners#enquiry" variant="outline">Partner With Us</Button>
              </div>
              <div className="mt-auto space-y-3 pt-10 text-ink-soft">
                <a href={FOUNDATION_INFO.contact.phoneHref} className="flex items-center gap-3">
                  <Phone className="h-4 w-4" aria-hidden /> {FOUNDATION_INFO.contact.phone}
                </a>
                <a href={`mailto:${FOUNDATION_INFO.contact.email}`} className="flex items-center gap-3">
                  <Mail className="h-4 w-4" aria-hidden /> {FOUNDATION_INFO.contact.email}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
