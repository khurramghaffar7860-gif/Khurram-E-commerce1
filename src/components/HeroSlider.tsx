import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideItem {
  id: string;
  src: string;
  webpSrcSet: string;
  alt: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 'slide-1',
    src: '/assets/aistudio/E-Commerce_Growth_Solutions_Banner_6a67df04.png',
    webpSrcSet:
      '/assets/optimized/slide-1-640.webp 640w, /assets/optimized/slide-1-1024.webp 1024w, /assets/optimized/slide-1-1672.webp 1672w',
    alt: 'Khurram Mirza E-Commerce & Digital Solutions — We Build Your Brand, You Grow Your Business',
  },
  {
    id: 'slide-2',
    src: '/assets/aistudio/E-Commerce_Training_with_Khurram_Mirza_1bc28a8d.png',
    webpSrcSet:
      '/assets/optimized/slide-2-640.webp 640w, /assets/optimized/slide-2-1024.webp 1024w, /assets/optimized/slide-2-1672.webp 1672w',
    alt: 'Learn E-Commerce from an Experienced Trainer — Khurram Mirza, University of the Punjab, 3,000+ Students Trained',
  },
  {
    id: 'slide-3',
    src: '/assets/aistudio/Launch_Your_Global_Marketplace_Business_28c1b9d6.png',
    webpSrcSet:
      '/assets/optimized/slide-3-640.webp 640w, /assets/optimized/slide-3-1024.webp 1024w, /assets/optimized/slide-3-1672.webp 1672w',
    alt: 'Launch Your Business on Global Marketplaces — Amazon, Shopify, Alibaba, Etsy, and eBay',
  },
];

const AUTO_ROTATE_MS = 3000;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  // Load only Slide 1 initially; Slides 2 and 3 load progressively to avoid simultaneous downloads
  const [unlockedSlides, setUnlockedSlides] = useState<boolean[]>([true, false, false]);
  const touchStartX = useRef<number | null>(null);

  const unlockSlide = useCallback((idx: number) => {
    setUnlockedSlides((prev) => {
      if (prev[idx]) return prev;
      const next = [...prev];
      next[idx] = true;
      return next;
    });
  }, []);

  const goToIndex = useCallback(
    (idx: number) => {
      unlockSlide(idx);
      unlockSlide((idx + 1) % SLIDES.length);
      setActiveIndex(idx);
    },
    [unlockSlide]
  );

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => {
      const nextIdx = (prev + 1) % SLIDES.length;
      unlockSlide(nextIdx);
      unlockSlide((nextIdx + 1) % SLIDES.length);
      return nextIdx;
    });
  }, [unlockSlide]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => {
      const prevIdx = (prev - 1 + SLIDES.length) % SLIDES.length;
      unlockSlide(prevIdx);
      return prevIdx;
    });
  }, [unlockSlide]);

  // Fallback timer so Slide 2 is ready before the first 3000ms transition even if Slide 1 loads slowly
  useEffect(() => {
    const t = window.setTimeout(() => unlockSlide(1), 1200);
    return () => window.clearTimeout(t);
  }, [unlockSlide]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      goToNext();
    }, AUTO_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext]);

  const handleSlideLoad = (idx: number) => {
    const nextIdx = idx + 1;
    if (nextIdx < SLIDES.length) {
      unlockSlide(nextIdx);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      goToNext();
    } else {
      goToPrev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured E-Commerce Solutions and Training Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full bg-[#021647] overflow-hidden select-none border-b border-navy-800"
    >
      {/* Aspect-locked 1672x941 full-width viewport with zero distortion, side bars, or layout shift */}
      <div className="relative w-full aspect-[1672/941]">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const isUnlocked = unlockedSlides[idx];
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out will-change-[opacity] transform-gpu ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {isUnlocked && (
                <picture className="w-full h-full block">
                  <source type="image/webp" srcSet={slide.webpSrcSet} sizes="100vw" />
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    width={1672}
                    height={941}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding={idx === 0 ? 'sync' : 'async'}
                    fetchPriority={idx === 0 ? 'high' : 'low'}
                    referrerPolicy="no-referrer"
                    onLoad={() => handleSlideLoad(idx)}
                    className="w-full h-full object-cover object-center block"
                  />
                </picture>
              )}
            </div>
          );
        })}

        {/* Previous Slide Button */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous slide"
          className="absolute left-2 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full bg-navy-950/60 hover:bg-navy-950/90 text-white border border-white/25 backdrop-blur-sm shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" aria-hidden="true" />
        </button>

        {/* Next Slide Button */}
        <button
          type="button"
          onClick={goToNext}
          aria-label="Next slide"
          className="absolute right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full bg-navy-950/60 hover:bg-navy-950/90 text-white border border-white/25 backdrop-blur-sm shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" aria-hidden="true" />
        </button>

        {/* Bottom Center Dot Indicators */}
        <div
          role="tablist"
          aria-label="Slide navigation"
          className="absolute bottom-2 sm:bottom-3.5 lg:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-navy-950/55 backdrop-blur-sm border border-white/15"
        >
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1} of ${SLIDES.length}`}
                onClick={() => goToIndex(idx)}
                className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                  isActive
                    ? 'w-5 sm:w-7 bg-amber-400'
                    : 'w-2 sm:w-2.5 bg-white/60 hover:bg-white'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
