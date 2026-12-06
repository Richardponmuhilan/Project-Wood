import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { MediaKey } from '../../config/mediaAssets';
import { locationLine } from '../../config/siteConfig';
import { EditorialImage } from './EditorialImage';

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  /** Small right-column annotation; defaults to the studio location. */
  aside?: ReactNode;
  imageKey?: MediaKey;
  imageCaption?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

/** Editorial header used at the top of every inner page (renders the page h1). */
export function PageHeader({ eyebrow, title, intro, aside, imageKey, imageCaption }: PageHeaderProps) {
  return (
    <header className="bg-ivory">
      <div className="container-editorial pb-14 pt-16 md:pb-20 md:pt-24 lg:pt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="eyebrow flex items-center gap-4 text-stone">
              <span aria-hidden="true" className="h-px w-10 bg-bronze" />
              {eyebrow}
            </p>
            <h1 className="display-xl mt-7 max-w-[16ch] text-balance text-ink">{title}</h1>
          </motion.div>
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
          >
            <div className="text-[1rem] font-light leading-[1.8] text-stone">{intro}</div>
            <div className="mt-6 border-t hairline pt-4 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-stone">
              {aside ?? locationLine}
            </div>
          </motion.div>
        </div>
      </div>

      {imageKey && (
        <motion.div
          className="container-editorial"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease, delay: 0.25 }}
        >
          <EditorialImage
            imageKey={imageKey}
            variant="hero"
            aspect="aspect-[4/3] md:aspect-[21/9]"
            priority
            sizes="(min-width: 1440px) 1380px, 100vw"
          />
          {imageCaption && <p className="mt-4 text-xs text-stone">{imageCaption}</p>}
        </motion.div>
      )}
    </header>
  );
}
