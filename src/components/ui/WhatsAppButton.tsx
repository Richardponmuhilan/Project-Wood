import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, defaultWhatsAppMessage, WHATSAPP_UNCONFIGURED_NOTE } from '../../lib/whatsapp';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  tone?: 'light' | 'dark';
  block?: boolean;
  className?: string;
}

/**
 * Safe WhatsApp deep link. When no valid number is configured in
 * siteConfig.ts it renders a clear, non-interactive informational state
 * instead of a broken or fake link.
 */
export function WhatsAppButton({
  message = defaultWhatsAppMessage,
  label = 'Chat on WhatsApp',
  tone = 'light',
  block = false,
  className = '',
}: WhatsAppButtonProps) {
  const url = buildWhatsAppUrl(message);
  const dark = tone === 'dark';
  const shared = `inline-flex min-h-[48px] items-center gap-3 rounded-none border px-6 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] ${
    block ? 'w-full justify-center' : ''
  } ${className}`;

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${shared} transition-colors duration-500 ease-architectural ${
          dark
            ? 'border-ivory/40 text-ivory hover:border-bronze hover:bg-bronze/15'
            : 'border-ink/30 text-ink hover:border-bronze hover:text-bronze-dark'
        }`}
      >
        <MessageCircle aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
        {label}
        <span className="sr-only"> (opens WhatsApp in a new tab)</span>
      </a>
    );
  }

  return (
    <div className={block ? 'w-full' : 'inline-block'}>
      <span
        role="note"
        aria-label={`${label} — unavailable: ${WHATSAPP_UNCONFIGURED_NOTE}`}
        className={`${shared} cursor-default border-dashed ${
          dark ? 'border-ivory/25 text-mist' : 'border-ink/25 text-stone'
        }`}
      >
        <MessageCircle aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
        {label}
      </span>
      <p className={`mt-2 text-[0.72rem] leading-relaxed ${dark ? 'text-mist/80' : 'text-stone'}`}>
        {WHATSAPP_UNCONFIGURED_NOTE}
      </p>
    </div>
  );
}
