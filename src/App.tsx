import { lazy, Suspense, type ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Layout } from './components/layout/Layout';
import { PageTransition } from './components/layout/PageTransition';
import Home from './pages/Home';

// Inner pages are split into their own chunks; Contact carries the form + validation libraries.
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

const routes: Array<{ path: string; element: ReactNode }> = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/services', element: <Services /> },
  { path: '/projects', element: <Projects /> },
  { path: '/contact', element: <Contact /> },
  { path: '*', element: <NotFound /> },
];

/** Quiet placeholder while a page chunk loads — keeps the footer from jumping up. */
const PageFallback = () => <div aria-busy="true" className="min-h-screen bg-ivory" />;

export default function App() {
  const location = useLocation();
  // "/about/" (served from about/index.html on static hosts) and "/about" are the same page.
  const pageKey = location.pathname.replace(/\/+$/, '') || '/';

  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        {/* Scroll restoration: reset to top once the outgoing page has faded out.
            Hash targets (e.g. /services#modular-kitchens) are handled by the page itself. */}
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
          <Routes location={location} key={pageKey}>
            {routes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={
                  <PageTransition>
                    <Suspense fallback={<PageFallback />}>{route.element}</Suspense>
                  </PageTransition>
                }
              />
            ))}
          </Routes>
        </AnimatePresence>
      </Layout>
    </MotionConfig>
  );
}
