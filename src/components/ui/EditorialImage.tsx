import { useEffect, useRef, useState } from 'react';
import { resolveImage, type ImageVariant, type MediaKey } from '../../config/mediaAssets';

interface EditorialImageProps {
  imageKey: MediaKey;
  variant?: ImageVariant;
  /** Tailwind aspect-ratio class(es), e.g. "aspect-[4/5] lg:aspect-[16/10]". Use "" when the parent sizes the frame. */
  aspect?: string;
  /** Above-the-fold hero image: eager load + high fetch priority. */
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  /** Zoom subtly when an ancestor with the `group` class is hovered. */
  zoomOnHover?: boolean;
  /** Override the registry alt text. Pass "" for decorative images. */
  alt?: string;
}

/**
 * Aspect-ratio locked, lazy-loaded image with a soft fade-in and an
 * architectural fallback frame when the image cannot be loaded.
 */
export function EditorialImage({
  imageKey,
  variant = 'feature',
  aspect = 'aspect-[4/5]',
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  className = '',
  imgClassName = '',
  zoomOnHover = false,
  alt,
}: EditorialImageProps) {
  const image = resolveImage(imageKey, variant);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const imgRef = useRef<HTMLImageElement>(null);
  const altText = alt ?? image.alt;

  // Cached images may finish loading before React attaches onLoad.
  useEffect(() => {
    setStatus('loading');
    const img = imgRef.current;
    if (img?.complete) setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
  }, [image.src]);

  return (
    <div className={`relative overflow-hidden bg-sand ${aspect} ${className}`}>
      {status === 'error' ? (
        <div
          role={altText ? 'img' : undefined}
          aria-label={altText || undefined}
          className="absolute inset-0 flex items-center justify-center bg-sand p-6"
        >
          <div className="absolute inset-3 border border-bronze/45 sm:inset-4" aria-hidden="true" />
          <div className="relative max-w-xs text-center">
            <span aria-hidden="true" className="mx-auto mb-4 block h-px w-8 bg-bronze" />
            <p className="eyebrow text-[0.6rem] text-bronze-dark">Image unavailable</p>
            {altText && <p className="mt-3 font-display text-base italic leading-snug text-stone">{altText}</p>}
          </div>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={image.src}
          srcSet={image.srcSet}
          sizes={image.srcSet ? sizes : undefined}
          alt={altText}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'auto' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-architectural ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${zoomOnHover ? 'group-hover:scale-[1.03] group-focus-visible:scale-[1.03]' : ''} ${imgClassName}`}
          style={zoomOnHover ? { transitionDuration: '700ms, 900ms' } : undefined}
        />
      )}
    </div>
  );
}
