interface ConceptBadgeProps {
  label?: string;
  /** "overlay" sits on top of photography; "inline" sits on page surfaces. */
  variant?: 'overlay' | 'inline' | 'dark';
  className?: string;
}

/** Discreet marker that the content is an illustrative concept, not a completed project. */
export function ConceptBadge({ label = 'Illustrative Concept', variant = 'inline', className = '' }: ConceptBadgeProps) {
  const styles = {
    overlay: 'bg-ivory text-ink',
    inline: 'border border-bronze/40 text-bronze-dark',
    dark: 'border border-ivory/25 text-mist',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-hair px-2.5 py-1.5 text-[0.62rem] font-semibold uppercase leading-none tracking-[0.18em] ${styles} ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-bronze" />
      {label}
    </span>
  );
}
