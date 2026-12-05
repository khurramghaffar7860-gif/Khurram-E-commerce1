import { useState } from 'react';
import { Globe2 } from 'lucide-react';

interface SiteImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SiteImage({ src, alt, className = '', fallbackTitle }: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-blue-900 text-slate-200 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Globe2 className="w-8 h-8 text-blue-400 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-300 max-w-[20ch] leading-snug">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
