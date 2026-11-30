import { useState } from 'react';
import { User } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3ECF8] via-[#FAF7F2] to-[#E6F4F1] text-[#5B21B6] p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <User className="w-8 h-8 opacity-75 mb-1.5" aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-xs font-medium text-[#1E1B2E] text-center">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
