import { useState } from 'react';
import { Gift } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  preserveAspect?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
  preserveAspect = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#EADFC8] bg-gradient-to-br from-[#FFF8E7] via-white to-[#F5C542]/15 p-6 text-center ${aspectClassName} ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C51F30]/10 text-[#C51F30]">
          <Gift className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="max-w-xs text-sm font-medium text-[#202020]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={`block w-full ${preserveAspect ? 'h-auto object-contain' : 'object-cover'} ${className}`}
    />
  );
}
