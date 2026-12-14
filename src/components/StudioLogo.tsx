interface StudioLogoProps {
  size?: 'header' | 'footer' | 'mobile' | 'fallback';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<StudioLogoProps['size']>, string> = {
  header: 'h-7 sm:h-8 w-auto',
  footer: 'h-7 w-auto',
  mobile: 'h-6 w-auto',
  fallback: 'h-10 w-auto opacity-90',
};

export function StudioLogo({ size = 'header', className = '' }: StudioLogoProps) {
  return (
    <img
      src="/assets/brand/horizon-mark.png"
      alt=""
      aria-hidden="true"
      width={135}
      height={62}
      decoding="async"
      className={`${SIZE_CLASSES[size]} object-contain shrink-0 select-none ${className}`.trim()}
    />
  );
}
