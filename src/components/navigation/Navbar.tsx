import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLockup } from '../../assets/BrandLockup';
import { siteConfig } from '../../config/siteConfig';
import { consultationLink, mainNavigation } from '../../data/navigation';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { MobileMenu } from './MobileMenu';

interface NavbarProps {
  /** Render transparent with light text while at the top of a full-bleed hero. */
  overlayOnTop?: boolean;
}

export function Navbar({ overlayOnTop = false }: NavbarProps) {
  const scrollY = useScrollPosition();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  const transparent = overlayOnTop && scrollY < 40 && !menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ease-architectural ${
          transparent ? 'border-transparent bg-transparent' : 'hairline bg-ivory'
        }`}
      >
        <div className="container-editorial flex h-[var(--nav-height)] items-center justify-between gap-6">
          <Link
            to="/"
            aria-label={`${siteConfig.businessName} — Home`}
            className="relative z-10 -my-2 inline-flex min-h-[44px] items-center py-2"
          >
            <BrandLockup tone={transparent ? 'dark' : 'light'} />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {mainNavigation.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `relative inline-flex min-h-[44px] items-center text-[0.74rem] font-medium uppercase tracking-[0.18em] transition-colors duration-500 ${
                        transparent
                          ? isActive
                            ? 'text-ivory'
                            : 'text-ivory/75 hover:text-ivory'
                          : isActive
                            ? 'text-ink'
                            : 'text-stone hover:text-bronze-dark'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-rule"
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-2 h-px bg-bronze"
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to={consultationLink.to}
              className={`hidden min-h-[46px] items-center px-6 text-[0.7rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 lg:inline-flex ${
                transparent
                  ? 'border border-ivory/45 text-ivory hover:border-bronze hover:bg-bronze'
                  : 'bg-ink text-ivory hover:bg-bronze-dark'
              }`}
            >
              {consultationLink.label}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className={`-mr-2 flex h-11 w-11 flex-col items-end justify-center gap-[7px] p-2 lg:hidden ${
                transparent ? 'text-ivory' : 'text-ink'
              }`}
            >
              <span aria-hidden="true" className="block h-px w-7 bg-current" />
              <span aria-hidden="true" className="block h-px w-[18px] bg-current" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>{menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}</AnimatePresence>
    </>
  );
}
