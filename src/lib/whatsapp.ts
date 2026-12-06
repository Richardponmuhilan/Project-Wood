import { siteConfig } from '../config/siteConfig';

/**
 * Returns the configured WhatsApp number as digits only, or null when it is
 * missing or not a plausible international number (10–15 digits).
 * Spaces, "+", "-" and brackets are tolerated and stripped.
 */
export function getWhatsAppNumber(raw: string = siteConfig.contact.whatsappNumber): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !/^[+\d\s()-]+$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15 ? digits : null;
}

export const isWhatsAppConfigured = () => getWhatsAppNumber() !== null;

export const defaultWhatsAppMessage =
  "Hello Yahweh Kitchens & Interiors, I'd like to discuss an interior project.";

/**
 * Builds a https://wa.me link. Returns null when no valid number is
 * configured, so callers can render an informational state instead of a
 * broken or fake link.
 */
export function buildWhatsAppUrl(message: string = defaultWhatsAppMessage): string | null {
  const number = getWhatsAppNumber();
  if (!number) return null;
  const text = message.trim();
  return text ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : `https://wa.me/${number}`;
}

export const WHATSAPP_UNCONFIGURED_NOTE = 'WhatsApp number configurable in siteConfig.ts';
