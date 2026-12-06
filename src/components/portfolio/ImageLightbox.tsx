import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { resolveImage, type MediaKey } from '../../config/mediaAssets';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface ImageLightboxProps {
  images: MediaKey[];
  index: number;
  title: string;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Distraction-free full-screen viewer with keyboard navigation. */
export function ImageLightbox({ images, index, title, onIndexChange, onClose }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useFocusTrap(dialogRef, { active: true, onEscape: onClose, initialFocusRef: closeRef });

  const count = images.length;
  const go = (delta: number) => onIndexChange((index + delta + count) % count);
  const image = resolveImage(images[index], 'feature');

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onIndexChange((index + 1) % count);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onIndexChange((index - 1 + count) % count);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, count, onIndexChange]);

  // Preload neighbours for instant navigation.
  useEffect(() => {
    [1, -1].forEach((d) => {
      const img = new Image();
      img.src = resolveImage(images[(index + d + count) % count], 'feature').src;
    });
  }, [index, images, count]);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — image viewer`}
      tabIndex={-1}
      className="fixed inset-0 z-[80] flex flex-col bg-ink text-ivory"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex h-[72px] shrink-0 items-center justify-between gap-4 border-b hairline-dark px-5 md:px-10">
        <p className="truncate text-[0.7rem] font-medium uppercase tracking-[0.2em] text-mist">{title}</p>
        <div className="flex items-center gap-5">
          <p className="font-display text-lg tabular-nums" aria-live="polite">
            {pad(index + 1)} <span className="text-mist">/ {pad(count)}</span>
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="-mr-2 flex h-11 w-11 items-center justify-center transition-colors hover:text-bronze"
          >
            <X aria-hidden="true" strokeWidth={1.5} className="h-6 w-6" />
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-6 md:px-24 md:py-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={image.src}
            src={image.src}
            srcSet={image.srcSet}
            sizes="100vw"
            alt={image.alt}
            className="max-h-full max-w-full object-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-ink text-ivory transition-colors hover:border-bronze hover:text-bronze md:left-6"
            >
              <ChevronLeft aria-hidden="true" strokeWidth={1.5} className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-ink text-ivory transition-colors hover:border-bronze hover:text-bronze md:right-6"
            >
              <ChevronRight aria-hidden="true" strokeWidth={1.5} className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      <p className="shrink-0 border-t hairline-dark px-5 py-4 text-center text-[0.78rem] font-light text-mist md:px-10">
        {image.alt} <span className="mx-2 text-bronze">·</span> Illustrative reference image
      </p>
    </motion.div>
  );
}
