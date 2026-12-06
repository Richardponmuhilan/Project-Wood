import { siteConfig } from '../config/siteConfig';

interface BrandLockupProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

/**
 * Architectural text lockup. If a logo file is configured in siteConfig.brand,
 * the image is rendered instead.
 */
export function BrandLockup({ tone = 'light', size = 'md' }: BrandLockupProps) {
  const onDark = tone === 'dark';
  const logo = onDark ? siteConfig.brand.logoOnDarkSrc || siteConfig.brand.logoSrc : siteConfig.brand.logoSrc;

  if (logo) {
    return (
      <img
        src={logo}
        alt={siteConfig.brand.logoAlt}
        width={436}
        height={100}
        decoding="async"
        className={size === 'sm' ? 'h-8 w-auto' : 'h-8 w-auto md:h-9'}
      />
    );
  }

  return (
    <span className="inline-flex flex-col items-start leading-none">
      <span
        className={`border px-2.5 pb-1.5 pt-2 font-display tracking-[0.2em] ${
          size === 'sm' ? 'text-[1.15rem]' : 'text-[1.3rem] lg:text-[1.45rem]'
        } ${onDark ? 'border-ivory/30 text-ivory' : 'border-ink/25 text-ink'}`}
      >
        {siteConfig.shortName}
      </span>
      <span
        className={`mt-1.5 text-[0.52rem] font-semibold uppercase tracking-[0.32em] ${
          onDark ? 'text-mist' : 'text-stone'
        }`}
      >
        Kitchens &amp; Interiors
      </span>
    </span>
  );
}
