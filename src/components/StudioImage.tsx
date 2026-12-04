import {useEffect, useState} from 'react';

interface StudioImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  eager?: boolean;
  width?: number;
  height?: number;
}

const DEFAULT_BACKUP_PHOTO =
  'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=1200&q=80';

export function StudioImage({
  src,
  fallbackSrc = DEFAULT_BACKUP_PHOTO,
  alt,
  className = '',
  eager = false,
  width,
  height,
}: StudioImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [triedFallback, setTriedFallback] = useState(false);
  const [localRetries, setLocalRetries] = useState(0);

  useEffect(() => {
    setCurrentSrc(src);
    setTriedFallback(false);
    setLocalRetries(0);
  }, [src]);

  const isLocalAsset = currentSrc.startsWith('/');

  function handleError() {
    if (src.startsWith('/') && localRetries < 2) {
      const nextRetry = localRetries + 1;
      setLocalRetries(nextRetry);
      window.setTimeout(() => {
        const sep = src.includes('?') ? '&' : '?';
        setCurrentSrc(`${src}${sep}retry=${nextRetry}`);
      }, 350 * nextRetry);
      return;
    }

    if (!triedFallback && fallbackSrc && currentSrc !== fallbackSrc) {
      setTriedFallback(true);
      setCurrentSrc(fallbackSrc);
    } else if (!src.startsWith('/') && currentSrc !== DEFAULT_BACKUP_PHOTO) {
      setCurrentSrc(DEFAULT_BACKUP_PHOTO);
    }
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      referrerPolicy={isLocalAsset ? undefined : 'no-referrer'}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={handleError}
      className={`${className} transition-transform duration-500 ease-out`}
    />
  );
}
