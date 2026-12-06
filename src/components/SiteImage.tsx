import { useState } from 'react';
import { Globe2 } from 'lucide-react';

interface SiteImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  sizes?: string;
}

const OPTIMIZED_WEBP_MAP: Record<string, { srcSet: string; width: number; height: number }> = {
  '/assets/aistudio/Untitled_design_f7cea248.png': {
    srcSet: '/assets/optimized/founder-640.webp 640w, /assets/optimized/founder-960.webp 960w',
    width: 1280,
    height: 769,
  },
  '/assets/aistudio/E-Commerce_Trainer_Seminar_Poster_6eaac9cd.png': {
    srcSet:
      '/assets/optimized/about-seminar-1-640.webp 640w, /assets/optimized/about-seminar-1-1100.webp 1100w',
    width: 1672,
    height: 941,
  },
  '/assets/aistudio/E-Commerce_Training_Seminar_Banner_765254eb.png': {
    srcSet:
      '/assets/optimized/about-seminar-2-640.webp 640w, /assets/optimized/about-seminar-2-1100.webp 1100w',
    width: 1672,
    height: 941,
  },
  '/assets/aistudio/E-Commerce_Training_with_Khurram_Mirza__1__943e9bce.png': {
    srcSet:
      '/assets/optimized/about-seminar-3-640.webp 640w, /assets/optimized/about-seminar-3-1100.webp 1100w',
    width: 1672,
    height: 941,
  },
  '/assets/aistudio/E-Commerce_Training_with_Khurram_Mirza__2__44e8d7c1.png': {
    srcSet:
      '/assets/optimized/about-seminar-4-640.webp 640w, /assets/optimized/about-seminar-4-1100.webp 1100w',
    width: 1672,
    height: 941,
  },
  '/src/assets/images/hero_ecommerce_agency_1796460800269.jpg': {
    srcSet:
      '/assets/optimized/hero_ecommerce_agency_1796460800269-480.webp 480w, /assets/optimized/hero_ecommerce_agency_1796460800269-900.webp 900w',
    width: 1200,
    height: 750,
  },
  '/src/assets/images/project_alibaba_logistics_1796460799425.jpg': {
    srcSet:
      '/assets/optimized/project_alibaba_logistics_1796460799425-480.webp 480w, /assets/optimized/project_alibaba_logistics_1796460799425-900.webp 900w',
    width: 1200,
    height: 800,
  },
  '/src/assets/images/project_amazon_brand_1796460799154.jpg': {
    srcSet:
      '/assets/optimized/project_amazon_brand_1796460799154-480.webp 480w, /assets/optimized/project_amazon_brand_1796460799154-900.webp 900w',
    width: 1200,
    height: 800,
  },
  '/src/assets/images/project_shopify_store_1796460799566.jpg': {
    srcSet:
      '/assets/optimized/project_shopify_store_1796460799566-480.webp 480w, /assets/optimized/project_shopify_store_1796460799566-900.webp 900w',
    width: 1200,
    height: 800,
  },
  '/src/assets/images/training_university_seminar_1796460800062.jpg': {
    srcSet:
      '/assets/optimized/training_university_seminar_1796460800062-480.webp 480w, /assets/optimized/training_university_seminar_1796460800062-900.webp 900w',
    width: 1200,
    height: 800,
  },
};

export function SiteImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 45vw',
}: SiteImageProps) {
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

  const optimized = OPTIMIZED_WEBP_MAP[src];

  if (optimized) {
    return (
      <picture className="contents">
        <source type="image/webp" srcSet={optimized.srcSet} sizes={sizes} />
        <img
          src={src}
          alt={alt}
          width={optimized.width}
          height={optimized.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
