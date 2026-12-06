import { useEffect } from 'react';
import { siteConfig, siteOrigin } from '../config/siteConfig';

interface DocumentMeta {
  /** Page-specific title. The business name is appended automatically. */
  title: string;
  description: string;
  /** Route path, e.g. "/about" — used for canonical and og:url. */
  path: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

/** Updates document title, description, Open Graph tags and canonical URL. */
export function useDocumentMeta({ title, description, path }: DocumentMeta) {
  useEffect(() => {
    const fullTitle = `${title} | ${siteConfig.businessName}`;
    const url = `${siteOrigin}${path === '/' ? '/' : path}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertCanonical(url);
  }, [title, description, path]);
}
