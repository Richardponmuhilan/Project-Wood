import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  as?: 'h1' | 'h2';
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  size?: 'lg' | 'md';
  className?: string;
  id?: string;
}

/** Eyebrow label + Playfair heading + editorial hairline divider. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  as: Heading = 'h2',
  tone = 'light',
  align = 'left',
  size = 'lg',
  className = '',
  id,
}: SectionHeaderProps) {
  const dark = tone === 'dark';
  const centered = align === 'center';

  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <div className={`flex items-center gap-4 ${centered ? 'justify-center' : ''}`}>
        <span aria-hidden="true" className="h-px w-10 bg-bronze" />
        <p className={`eyebrow ${dark ? 'text-mist' : 'text-stone'}`}>{eyebrow}</p>
      </div>
      <Heading
        id={id}
        className={`mt-6 text-balance ${size === 'lg' ? 'display-lg' : 'display-md'} ${dark ? 'text-ivory' : 'text-ink'}`}
      >
        {title}
      </Heading>
      {description && (
        <div
          className={`body-lg mt-6 max-w-measure ${centered ? 'mx-auto' : ''} ${dark ? 'text-mist' : 'text-stone'}`}
        >
          {description}
        </div>
      )}
    </Reveal>
  );
}
