import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../data/products';
import { ProductCard } from './ProductCard';

interface HorizontalProductCarouselProps {
  products: Product[];
  highlightFirst?: boolean;
  promoBanner?: React.ReactNode;
  arrowTone?: 'light' | 'dark';
}

export function HorizontalProductCarousel({
  products,
  highlightFirst = false,
  promoBanner,
  arrowTone = 'light',
}: HorizontalProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerDownX = useRef<number | null>(null);
  const didDrag = useRef(false);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(340, el.clientWidth * 0.72);
    // In RTL, negative scrollLeft moves forward (leftward) and positive moves backward (rightward)
    el.scrollBy({
      left: direction === 'next' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerDownX.current = e.clientX;
    didDrag.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (pointerDownX.current === null) return;
    if (Math.abs(e.clientX - pointerDownX.current) > 8) {
      didDrag.current = true;
    }
  };

  const handlePointerUp = () => {
    pointerDownX.current = null;
    window.setTimeout(() => {
      didDrag.current = false;
    }, 60);
  };

  const allowNavigate = () => !didDrag.current;

  return (
    <div className="relative group/carousel">
      {/* Desktop Navigation Arrows */}
      {products.length > 2 && (
        <>
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            aria-label="محصولات قبلی"
            className={`hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full items-center justify-center shadow-lg transition-all cursor-pointer ${
              arrowTone === 'dark'
                ? 'bg-white text-[var(--brand-dark)] hover:bg-slate-100'
                : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border border-[var(--brand-border)] hover:border-[var(--brand-primary)]'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollTrack('next')}
            aria-label="محصولات بعدی"
            className={`hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full items-center justify-center shadow-lg transition-all cursor-pointer ${
              arrowTone === 'dark'
                ? 'bg-white text-[var(--brand-dark)] hover:bg-slate-100'
                : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border border-[var(--brand-border)] hover:border-[var(--brand-primary)]'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </>
      )}

      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2 px-1"
      >
        {promoBanner && (
          <div className="w-[180px] sm:w-[220px] shrink-0 snap-start flex">
            {promoBanner}
          </div>
        )}

        {products.map((product, idx) => (
          <div
            key={product.id}
            className="w-[215px] sm:w-[245px] lg:w-[252px] shrink-0 snap-start flex"
          >
            <div className="w-full flex [&>article]:w-full">
              <ProductCard
                product={product}
                highlight={highlightFirst && idx === 0}
                onBeforeNavigate={allowNavigate}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
