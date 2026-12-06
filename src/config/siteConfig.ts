/**
 * ============================================================================
 *  YAHWEH KITCHENS & INTERIORS — CENTRAL SITE CONFIGURATION
 * ============================================================================
 *  Single source of truth for every business detail shown on the website.
 *
 *  Anything wrapped in [square brackets] is a PLACEHOLDER awaiting
 *  confirmation from the studio. Replace the value, then flip the matching
 *  `is…Confirmed` flag to `true` so the UI stops styling it as a placeholder.
 * ============================================================================
 */

/** Prefix for files in /public so they resolve under any deploy sub-path. */
const publicPath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export interface SiteConfig {
  businessName: string;
  shortName: string;
  tagline: string;
  existingDomain: string;
  brand: {
    /** Path to a logo file in /public, e.g. "/brand/yahweh-logo.svg". Leave empty to use the text lockup. */
    logoSrc: string;
    /** Use a light (ivory) version of the logo on dark surfaces such as the footer and mobile menu. */
    logoOnDarkSrc: string;
    logoAlt: string;
  };
  location: {
    city: string;
    state: string;
    country: string;
    addressPlaceholder: string;
    isAddressConfirmed: boolean;
    /** Google Maps "Embed a map" src URL. Leave empty to show the framed placeholder. */
    googleMapsEmbedUrl: string;
  };
  contact: {
    phoneDisplay: string;
    /** tel: link, e.g. "tel:+917373215306". Leave empty to render the number as plain text. */
    phoneHref: string;
    /** Digits only including country code, e.g. "917373215306". Leave empty to disable WhatsApp links. */
    whatsappNumber: string;
    emailDisplay: string;
    /** mailto: link. Leave empty to render the email as plain text. */
    emailHref: string;
    isPhoneConfirmed: boolean;
    isContactConfirmed: boolean;
  };
  socials: {
    instagramUrl: string;
    instagramHandle: string;
    youtubeUrl: string;
  };
  pocMetadata: {
    isConceptDemo: boolean;
    disclaimerShort: string;
    disclaimerFull: string;
  };
}

export const siteConfig: SiteConfig = {
  businessName: 'Yahweh Kitchens & Interiors',
  shortName: 'YAHWEH',
  tagline: 'Kitchens & Interior Architecture',
  existingDomain: 'https://www.yahwehkitchens.in/',

  brand: {
    // Vector wordmarks based on the studio's boxed YAHWEH emblem.
    // Charcoal + bronze for the ivory header; ivory + orange for dark surfaces.
    logoSrc: publicPath('brand/yahweh-logo-dark.svg'),
    logoOnDarkSrc: publicPath('brand/yahweh-logo-light.svg'),
    logoAlt: 'Yahweh Kitchens & Interiors',
  },

  location: {
    city: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    country: 'India',
    addressPlaceholder: '[Street Address Placeholder — Tiruchirappalli, Tamil Nadu, India]',
    isAddressConfirmed: false,
    googleMapsEmbedUrl: '',
  },

  contact: {
    // Source: public enquiry number listed on instagram.com/yahwehkitchens
    phoneDisplay: '+91 73732 15306',
    phoneHref: 'tel:+917373215306',
    // Confirmed WhatsApp line — same as the public enquiry number above.
    whatsappNumber: '917373215306',
    emailDisplay: '[hello@yahwehkitchens.in — Placeholder]',
    emailHref: '',
    isPhoneConfirmed: true,
    isContactConfirmed: false,
  },

  socials: {
    instagramUrl: 'https://www.instagram.com/yahwehkitchens/',
    instagramHandle: '@yahwehkitchens',
    youtubeUrl: '',
  },

  pocMetadata: {
    isConceptDemo: true,
    disclaimerShort:
      'Independent Design & Technical Concept Prepared for Yahweh Kitchens & Interiors',
    disclaimerFull:
      'This website is an independent proof of concept created to demonstrate digital brand presentation. Project imagery and sample entries shown are illustrative architectural references pending integration of client photography and finalized studio details.',
  },
};

/** Canonical site origin without trailing slash — used for SEO tags. */
export const siteOrigin = siteConfig.existingDomain.replace(/\/+$/, '');

export const locationLine = `${siteConfig.location.city}, ${siteConfig.location.state}`;
