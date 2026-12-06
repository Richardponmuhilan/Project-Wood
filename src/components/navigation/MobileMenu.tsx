import { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, X } from 'lucide-react';
import { BrandLockup } from '../../assets/BrandLockup';
import { InstagramGlyph } from '../../assets/InstagramGlyph';
import { locationLine, siteConfig } from '../../config/siteConfig';
import { consultationLink, mainNavigation } from '../../data/navigation';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { Button } from '../ui/Button';
import { WhatsAppButton } from '../ui/WhatsAppButton';

const ease = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useFocusTrap(panelRef, { active: true, onEscape: onClose, initialFocusRef: closeRef });

  return (
    <motion.div
      ref={panelRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      tabIndex={-1}
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink text-ivory lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease }}
    >
      <div className="container-editorial flex h-[var(--nav-height)] shrink-0 items-center justify-between border-b hairline-dark">
        <BrandLockup tone="dark" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-ivory"
        >
          <X aria-hidden="true" strokeWidth={1.5} className="h-6 w-6" />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-editorial flex-1 py-10 sm:py-14">
        <ul className="border-t hairline-dark">
          {mainNavigation.map((item, index) => (
            <motion.li
              key={item.to}
              className="border-b hairline-dark"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.08 + index * 0.06 }}
            >
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex min-h-[64px] items-baseline justify-between gap-4 py-4 font-display text-[2.1rem] leading-none tracking-display transition-colors duration-500 sm:text-5xl ${
                    isActive ? 'text-bronze' : 'text-ivory hover:text-bronze'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-sans text-[0.68rem] tracking-[0.2em] text-mist">0{index + 1}</span>
              </NavLink>
            </motion.li>
          ))}
        </ul>

        <motion.div
          className="mt-10 space-y-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease, delay: 0.45 }}
        >
          <p className="flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-mist">
            <MapPin aria-hidden="true" strokeWidth={1.5} className="h-4 w-4 text-bronze" />
            {locationLine}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <Button to={consultationLink.to} onClick={onClose} variant="primary" arrow block className="sm:w-auto">
              {consultationLink.label}
            </Button>
            <WhatsAppButton tone="dark" label="WhatsApp" />
          </div>
          <a
            href={siteConfig.socials.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-3 text-sm text-mist transition-colors hover:text-ivory"
          >
            <InstagramGlyph />
            {siteConfig.socials.instagramHandle}
            <span className="sr-only"> on Instagram (opens in a new tab)</span>
          </a>
        </motion.div>
      </nav>
    </motion.div>
  );
}
