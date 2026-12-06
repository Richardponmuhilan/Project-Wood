import { useEffect } from 'react';

/** "/Project-Wood/" and "/Project-Wood" (or "/about/" and "/about") are the same page. */
const normalisePath = (path: string) => path.replace(/\/+$/, '') || '/';

/**
 * Clicking a link to the page you are already on (logo or "Home" on the Home
 * page, "Services" on Services, footer links…) does not change the route, so
 * the route-transition scroll reset never runs. This listener scrolls back to
 * the top in that case.
 *
 * It listens in the capture phase so it sees the URL *before* React Router
 * navigates; cross-page links and in-page #anchors are left untouched.
 */
export function useSamePageScrollTop() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.('a');
      if (!anchor || !anchor.href || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      const here = window.location;
      const samePage =
        url.origin === here.origin &&
        normalisePath(url.pathname) === normalisePath(here.pathname) &&
        url.search === here.search &&
        !url.hash;
      if (!samePage) return;

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
}
