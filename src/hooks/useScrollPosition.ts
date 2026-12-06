import { useEffect, useState } from 'react';

/** Current vertical scroll offset, throttled to animation frames. */
export function useScrollPosition(): number {
  const [y, setY] = useState(() => (typeof window === 'undefined' ? 0 : window.scrollY));

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setY(window.scrollY);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return y;
}
