import { useEffect, useState } from 'react';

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
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="mb-3 opacity-80" aria-hidden="true">
          <rect x="2" y="2" width="9" height="9" fill="#E5A93B" />
          <rect x="13" y="2" width="9" height="9" fill="#52525B" />
          <rect x="2" y="13" width="9" height="9" fill="#3F3F46" />
          <rect x="13" y="13" width="9" height="9" fill="#A1A1AA" />
        </svg>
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
