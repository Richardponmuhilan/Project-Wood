import { motion } from 'framer-motion';
import { EditorialImage } from '../ui/EditorialImage';
import { Button } from '../ui/Button';

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
});

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative flex min-h-[88vh] items-end overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0">
        <EditorialImage imageKey="heroLiving" variant="hero" aspect="" className="h-full w-full" priority sizes="100vw" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/50"
        />
      </div>

      <div className="container-editorial relative w-full pb-10 pt-[calc(var(--nav-height)+5rem)] md:pb-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.p {...rise(0.1)} className="eyebrow flex items-center gap-4 text-ivory/80">
              <span aria-hidden="true" className="h-px w-10 bg-bronze" />
              Tiruchirappalli • Tamil Nadu
            </motion.p>
            <motion.h1 {...rise(0.2)} id="hero-title" className="display-xl mt-7 max-w-[14ch] text-balance text-ivory">
              Spaces Designed Around the Way <em className="font-normal italic text-[#E3CBB2]">You</em> Live.
            </motion.h1>
          </div>
          <motion.div {...rise(0.4)} className="lg:col-span-4 lg:pb-3">
            <p className="max-w-md text-[1.02rem] font-light leading-[1.8] text-ivory/85">
              Thoughtfully designed kitchens and interiors that bring together functionality, craftsmanship and timeless
              aesthetics.
            </p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <Button to="/projects" variant="primary" arrow>
                Explore Our Projects
              </Button>
              <Button to="/contact" variant="outline-light">
                Start Your Project
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-14 flex flex-col gap-4 border-t hairline-dark pt-6 text-[0.68rem] uppercase tracking-[0.2em] text-ivory/70 md:mt-20 md:flex-row md:items-center md:justify-between"
        >
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            <li>Modular Kitchens</li>
            <li>Home Interiors</li>
            <li>Commercial Spaces</li>
          </ul>
          <p className="normal-case tracking-normal text-ivory/55">Image: illustrative interior reference</p>
        </motion.div>
      </div>
    </section>
  );
}
