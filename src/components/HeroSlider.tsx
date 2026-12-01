import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/banners';
import { BRAND } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { toPersianDigits } from '../utils/format';

export function HeroSlider() {
  const navigate = useNavigate();
  const { setActiveCategory, hasOpenOverlay } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;

  const goTo = useCallback(
    (idx: number) => {
      setActiveIdx(((idx % slideCount) + slideCount) % slideCount);
    },
    [slideCount]
  );

  // Pause when offscreen or tab inactive
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (slideCount <= 1 || isPaused || hasOpenOverlay || !isInView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setActiveIdx((prev) => (prev + 1) % slideCount);
      }
    }, 5500);

    return () => window.clearInterval(timer);
  }, [slideCount, isPaused, hasOpenOverlay, isInView]);

  const handleSlideAction = (slide: (typeof HERO_SLIDES)[number]) => {
    if (slide.targetProductId) {
      navigate(`/product/${slide.targetProductId}`);
    } else if (slide.targetCategory) {
      setActiveCategory(slide.targetCategory);
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(delta) > 40) {
        // In RTL, swiping right/left feels natural in either direction
        if (delta > 0) {
          goTo(activeIdx + 1);
        } else {
          goTo(activeIdx - 1);
        }
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const current = HERO_SLIDES[activeIdx];

  return (
    <section
      ref={containerRef}
      aria-label={`بنر اصلی فروشگاه ${BRAND.persianName}`}
      className="relative hero-geo-pattern pb-6 sm:pb-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className="relative rounded-[26px] sm:rounded-[32px] overflow-hidden shadow-xl h-[250px] sm:h-[340px] lg:h-[400px] bg-[#08162e] select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Active Slide Visuals & Gradient Scrim */}
          <div
            className={`absolute inset-0 bg-gradient-to-l ${current.gradientBg} transition-colors duration-500`}
          />
          <img
            src={current.image}
            alt={current.title}
            className="absolute inset-y-0 left-0 w-full sm:w-[64%] h-full object-cover object-center opacity-85 transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />
          {/* Scrim ensuring WCAG AA contrast for right-aligned Persian copy */}
          <div
            className="absolute inset-0 bg-gradient-to-l from-[#08162e]/95 via-[#08162e]/78 to-transparent sm:via-[#08162e]/65"
            aria-hidden="true"
          />

          {/* Slide Text & CTA Content (Real HTML) */}
          <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-16 max-w-xl text-white">
            <span className="text-[11px] sm:text-xs font-semibold text-sky-300 tracking-wide mb-2">
              {current.eyebrow}
            </span>
            <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold leading-tight [text-wrap:balance]">
              {current.title}
            </h1>
            <p className="text-xs sm:text-sm lg:text-base text-slate-200 mt-2.5 sm:mt-3 leading-relaxed line-clamp-2 sm:line-clamp-none">
              {current.subtitle}
            </p>
            <div className="mt-4 sm:mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSlideAction(current)}
                className="px-5 py-2.5 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-950/30 transition-colors cursor-pointer whitespace-nowrap"
              >
                {current.ctaLabel}
              </button>
              <span className="hidden sm:inline-block text-[11px] text-slate-300">
                {toPersianDigits(activeIdx + 1)} / {toPersianDigits(slideCount)}
              </span>
            </div>
          </div>

          {/* Desktop Prev / Next Slide Controls */}
          {slideCount > 1 && (
            <>
              <button
                type="button"
                onClick={() => goTo(activeIdx - 1)}
                aria-label="اسلاید قبلی"
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/35 hover:bg-black/55 text-white items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIdx + 1)}
                aria-label="اسلاید بعدی"
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/35 hover:bg-black/55 text-white items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Reference Curved Bottom White Pagination Notch */}
          {slideCount > 1 && (
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 bg-[var(--brand-background)] rounded-t-2xl px-4 py-2 flex items-center gap-1.5 shadow-sm"
              role="tablist"
              aria-label="انتخاب اسلاید بنر"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`اسلاید ${toPersianDigits(idx + 1)}: ${slide.title}`}
                    onClick={() => goTo(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'w-5 bg-[var(--brand-primary)]'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
