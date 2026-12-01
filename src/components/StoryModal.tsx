import { useEffect, useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ChevronRight, ChevronLeft, ArrowUpLeft } from 'lucide-react';
import { STORIES } from '../data/stories';
import { BRAND } from '../data/brand';
import { getProductById } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export function StoryModal() {
  const navigate = useNavigate();
  const { activeStoryId, setActiveStoryId } = useStore();

  const [slideIdx, setSlideIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerStoryIdRef = useRef<string | null>(null);
  const savedScrollYRef = useRef(0);

  const storyIndex = STORIES.findIndex((s) => s.id === activeStoryId);
  const currentStory = storyIndex >= 0 ? STORIES[storyIndex] : null;
  const currentSlide = currentStory ? currentStory.slides[slideIdx] ?? currentStory.slides[0] : null;
  const linkedProduct = currentSlide ? getProductById(currentSlide.targetProductId) : undefined;

  const closeModal = useCallback(() => {
    const returnStoryId = lastTriggerStoryIdRef.current;
    setActiveStoryId(null);
    window.requestAnimationFrame(() => {
      if (returnStoryId) {
        const trigger = document.querySelector<HTMLButtonElement>(
          `[data-story-trigger="${returnStoryId}"]`
        );
        trigger?.focus();
      }
    });
  }, [setActiveStoryId]);

  useEffect(() => {
    if (!activeStoryId) return;
    lastTriggerStoryIdRef.current = activeStoryId;
    savedScrollYRef.current = window.scrollY;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeStoryId]);

  useEffect(() => {
    setSlideIdx(0);
    setProgress(0);
  }, [activeStoryId]);

  const goNext = useCallback(() => {
    if (!currentStory) return;
    if (slideIdx < currentStory.slides.length - 1) {
      setSlideIdx((prev) => prev + 1);
      setProgress(0);
    } else if (storyIndex < STORIES.length - 1) {
      setActiveStoryId(STORIES[storyIndex + 1].id);
    } else {
      closeModal();
    }
  }, [currentStory, slideIdx, storyIndex, setActiveStoryId, closeModal]);

  const goPrev = useCallback(() => {
    if (!currentStory) return;
    if (slideIdx > 0) {
      setSlideIdx((prev) => prev - 1);
      setProgress(0);
    } else if (storyIndex > 0) {
      setActiveStoryId(STORIES[storyIndex - 1].id);
    }
  }, [currentStory, slideIdx, storyIndex, setActiveStoryId]);

  // Escape & arrow keyboard support
  useEffect(() => {
    if (!activeStoryId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowLeft') {
        goNext();
      } else if (e.key === 'ArrowRight') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeStoryId, closeModal, goNext, goPrev]);

  // Auto progress bar (pauses if reduced motion is enabled)
  useEffect(() => {
    if (!activeStoryId || !currentStory) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      return;
    }

    setProgress(0);
    const durationMs = 5500;
    const stepMs = 50;
    const increment = (stepMs / durationMs) * 100;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          goNext();
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [activeStoryId, slideIdx, currentStory, goNext]);

  if (!currentStory || !currentSlide) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`استوری ${currentStory.title}`}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={closeModal}
    >
      <div
        className={`relative w-full max-w-[400px] h-[640px] max-h-[90dvh] rounded-3xl overflow-hidden bg-gradient-to-br ${currentSlide.gradientClass} text-white shadow-2xl border border-white/15 flex flex-col justify-between p-5`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Progress Bars & Header */}
        <div>
          <div className="flex items-center gap-1.5 mb-4" dir="ltr">
            {currentStory.slides.map((s, idx) => {
              const fillWidth =
                idx < slideIdx ? 100 : idx === slideIdx ? progress : 0;
              return (
                <div
                  key={s.id}
                  className="flex-1 h-1 rounded-full bg-white/25 overflow-hidden"
                >
                  <div
                    className="h-full bg-white transition-[width] duration-75 ease-linear"
                    style={{ width: `${fillWidth}%` }}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-full bg-white p-0.5 border border-white/25 flex items-center justify-center shrink-0 overflow-hidden">
                {BRAND.logoUrl ? (
                  <img
                    src={BRAND.logoUrl}
                    alt={BRAND.persianName}
                    className="w-full h-full object-contain rounded-full"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="text-xs font-bold text-[var(--brand-primary)]">آ</span>
                )}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{currentStory.title}</p>
                <p className="text-[11px] text-slate-300 truncate">{currentSlide.accentLabel}</p>
              </div>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeModal}
              aria-label="بستن نمایشگر استوری"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center Visual & Product Showcase */}
        <div className="my-auto flex flex-col items-center text-center px-2">
          {linkedProduct && (
            <div className="w-48 h-48 rounded-3xl bg-white p-4 shadow-xl mb-5 flex items-center justify-center">
              <img
                src={linkedProduct.image}
                alt={linkedProduct.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          <h3 className="text-xl font-extrabold leading-snug">{currentSlide.headline}</h3>
          <p className="text-sm text-slate-200 mt-2 leading-relaxed">{currentSlide.caption}</p>
        </div>

        {/* Bottom Controls + Product CTA */}
        <div className="space-y-3">
          {linkedProduct && (
            <button
              type="button"
              onClick={() => {
                setActiveStoryId(null);
                navigate(`/product/${linkedProduct.id}`);
              }}
              className="w-full bg-white text-[var(--brand-text)] hover:bg-slate-100 rounded-2xl p-3 flex items-center justify-between gap-3 shadow-lg transition-colors cursor-pointer"
            >
              <div className="text-right min-w-0">
                <p className="text-xs font-bold truncate">
                  <bdi>{linkedProduct.title}</bdi>
                </p>
                <p className="text-xs text-[var(--brand-primary)] font-bold mt-0.5 tabular-nums">
                  <bdi>{formatPrice(linkedProduct.variants[0].price)}</bdi> تومان
                </p>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold shrink-0">
                <span>مشاهده</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </span>
            </button>
          )}

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={goPrev}
              disabled={storyIndex === 0 && slideIdx === 0}
              aria-label="استوری قبلی"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 text-xs font-medium transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
              <span>قبلی</span>
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="استوری بعدی"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors cursor-pointer"
            >
              <span>بعدی</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
