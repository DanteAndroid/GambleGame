import { useCallback, useEffect, useRef, useState } from 'react';

interface CoverImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  className?: string;
  ariaHidden?: boolean;
  onError?: () => void;
}

/**
 * Smooth opacity-only cover image with instant paint for cached resources
 * and explicit intrinsic dimensions to prevent Cumulative Layout Shift (CLS).
 * Never promotes permanent GPU layers (no will-change / translate3d).
 */
export function CoverImage({
  src,
  alt,
  width = 256,
  height = 364,
  loading = 'lazy',
  fetchPriority,
  className = '',
  ariaHidden,
  onError,
}: CoverImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const isLoaded = loadedSrc === src;

  const syncIfComplete = useCallback(
    (el: HTMLImageElement | null) => {
      imgRef.current = el;
      if (el && el.complete && el.naturalWidth > 0) {
        setLoadedSrc(src);
      }
    },
    [src]
  );

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoadedSrc(src);
    }
  }, [src]);

  return (
    <img
      ref={syncIfComplete}
      src={src}
      alt={alt}
      width={width}
      height={height}
      aria-hidden={ariaHidden}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setLoadedSrc(src)}
      onError={onError}
      className={`cover-fade-img ${isLoaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
}
