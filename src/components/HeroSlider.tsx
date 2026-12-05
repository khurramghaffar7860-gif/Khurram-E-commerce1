import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideItem {
  id: string;
  src: string;
  alt: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 'slide-1',
    src: '/assets/aistudio/E-Commerce_Growth_Solutions_Banner_6a67df04.png',
    alt: 'Khurram Mirza E-Commerce & Digital Solutions — We Build Your Brand, You Grow Your Business',
  },
  {
    id: 'slide-2',
    src: '/assets/aistudio/E-Commerce_Training_with_Khurram_Mirza_1bc28a8d.png',
    alt: 'Learn E-Commerce from an Experienced Trainer — Khurram Mirza, University of the Punjab, 3,000+ Students Trained',
  },
  {
    id: 'slide-3',
    src: '/assets/aistudio/Launch_Your_Global_Marketplace_Business_28c1b9d6.png',
    alt: 'Launch Your Business on Global Marketplaces — Amazon, Shopify, Alibaba, Etsy, and eBay',
  },
];

const AUTO_ROTATE_MS = 3000;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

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
      {/* Aspect-locked 1672x941 full-width viewport with zero distortion, side bars, or cropping */}
      <div className="relative w-full aspect-[1672/941]">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${
                isActive
                  ? 'opacity-100 scale-100 z-10'
                  : 'opacity-0 scale-[1.015] z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center block"
              />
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
                onClick={() => setActiveIndex(idx)}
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
