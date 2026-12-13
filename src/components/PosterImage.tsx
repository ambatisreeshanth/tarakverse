import { useState } from 'react';
import { Clapperboard } from 'lucide-react';

interface PosterImageProps {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  className?: string;
  eager?: boolean;
}

export function PosterImage({
  src,
  alt,
  title,
  subtitle,
  className = '',
  eager = false,
}: PosterImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-light-primary via-light-secondary to-light-on-surface text-light-on-primary flex flex-col justify-between p-5 ${className}`}
      >
        <div className="flex items-center justify-between opacity-80">
          <span className="font-mono text-mono-sm tracking-wider">TARAKVERSE ARCHIVE</span>
          <Clapperboard className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-headline text-headline-sm leading-tight">{title}</span>
          {subtitle && (
            <span className="font-mono text-mono-sm opacity-80">{subtitle}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
