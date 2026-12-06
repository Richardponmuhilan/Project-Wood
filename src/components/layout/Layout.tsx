import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '../navigation/Navbar';
import { Footer } from './Footer';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useSamePageScrollTop } from '../../hooks/useSamePageScrollTop';

/** Compact consultation bar for small screens, shown after the visitor scrolls past the fold. */
function ConsultationBar() {
  const { pathname } = useLocation();
  const scrollY = useScrollPosition();
  const visible = pathname !== '/contact' && scrollY > 640;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t hairline-dark bg-ink lg:hidden"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="container-editorial flex items-center justify-between gap-4 py-3">
            <p className="hidden text-[0.8rem] font-light text-mist xs:block">Planning a kitchen or home interior?</p>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-bronze px-5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-bronze-dark xs:w-auto"
            >
              Book a Consultation
              <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useSamePageScrollTop();
  const heroUnderNav = pathname === '/';

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-[80] bg-ink px-5 py-3 text-sm text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar overlayOnTop={heroUnderNav} />
      <main id="main" tabIndex={-1} className={`flex-1 focus:outline-none ${heroUnderNav ? '' : 'pt-[var(--nav-height)]'}`}>
        {children}
      </main>
      <ConsultationBar />
      <Footer />
    </div>
  );
}
