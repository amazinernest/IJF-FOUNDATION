import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { WhatsAppWidget } from './components/layout/WhatsAppWidget';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage'));
const ProgramDetailPage = lazy(() => import('./pages/ProgramDetailPage'));
const ImpactPage = lazy(() => import('./pages/ImpactPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const DonatePage = lazy(() => import('./pages/DonatePage'));
const DonateVerifyPage = lazy(() => import('./pages/DonateVerifyPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const GetInvolvedPage = lazy(() => import('./pages/GetInvolvedPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

/** Scroll to top on navigation, or to the #hash target when one is given. */
const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      let tries = 0;
      const seek = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) el.scrollIntoView({ block: 'start' });
        else if (tries++ < 20) window.setTimeout(seek, 60);
      };
      seek();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

const PageFallback = () => (
  <div className="grid min-h-[110vh] place-items-start justify-center pt-[30vh]" role="status" aria-label="Loading page">
    <span className="h-10 w-10 animate-spin rounded-full border-2 border-line border-t-deep" />
  </div>
);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        key={location.pathname}
        tabIndex={-1}
        className="flex-1 outline-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Suspense fallback={<PageFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/programs/:slug" element={<ProgramDetailPage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/donate/verify" element={<DonateVerifyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/get-involved" element={<GetInvolvedPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.main>
    </AnimatePresence>
  );
};

export const App: React.FC = () => (
  <BrowserRouter>
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <div className="flex min-h-screen flex-col">
        <Header />
        <AnimatedRoutes />
        <Footer />
        <WhatsAppWidget />
      </div>
    </MotionConfig>
  </BrowserRouter>
);

export default App;
