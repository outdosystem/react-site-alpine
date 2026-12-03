import { useState } from 'react';
import { Truck } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-[#071D35] text-white p-6 overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(201,45,53,0.35) 0%, transparent 55%, rgba(255,255,255,0.08) 100%)',
          }}
        />
        <Truck className="w-10 h-10 text-[#C92D35] mb-3 relative z-10" aria-hidden="true" />
        <p className="font-display text-sm font-semibold tracking-tight text-white/90 text-center relative z-10">
          {fallbackTitle || 'AlpineEldSolutions Fleet Visual'}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#071D35] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
