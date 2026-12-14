import { useEffect, useState } from 'react';
import { StudioLogo } from './StudioLogo';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  eager?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Horizon Soft Pixel',
  eager = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-[#181a1f] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <StudioLogo size="fallback" className="mb-3" />
        <span className="text-xs font-medium text-zinc-400">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
