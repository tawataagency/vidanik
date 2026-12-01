import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { X, LayoutGrid, Sparkles, Flame, BookOpen, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { BrandLogo } from './BrandLogo';

export function MobileMenuDrawer() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    activeCategory,
    setActiveCategory,
    setIsPreviewInfoOpen,
  } = useStore();

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  if (!isMobileMenuOpen) return null;

  const navigateAndScroll = (sectionId?: string) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      if (sectionId) {
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    } else if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const selectCategory = (catId: CategoryId) => {
    setActiveCategory(catId);
    navigateAndScroll('catalog-section');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="منوی فروشگاه آشپزخانه زیبا"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex justify-start"
      onClick={() => setIsMobileMenuOpen(false)}
    >
      <aside
        className="w-80 max-w-[85vw] bg-[var(--brand-surface)] text-[var(--brand-text)] h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 bg-[var(--brand-dark)] text-white flex items-center justify-between">
          <BrandLogo tone="light" compact />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="بستن منو"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <p className="text-xs font-bold text-[var(--brand-muted)] mb-2.5 flex items-center gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>دسته‌بندی محصولات</span>
            </p>
            <div className="space-y-1.5">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectCategory(cat.id)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-right text-xs font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-[var(--brand-primary)] text-white'
                        : 'bg-[var(--brand-surface-alt)] hover:bg-[var(--brand-primary-soft)] text-[var(--brand-text)]'
                    }`}
                  >
                    <span>{cat.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[var(--brand-border)] pt-4 space-y-1.5">
            <button
              type="button"
              onClick={() => navigateAndScroll('special-offers-section')}
              className="w-full px-3.5 py-2.5 rounded-xl hover:bg-[var(--brand-surface-alt)] text-right text-xs font-semibold flex items-center gap-2.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[var(--brand-primary)]" />
              <span>پیشنهادهای ویژه</span>
            </button>
            <button
              type="button"
              onClick={() => navigateAndScroll('bestsellers-section')}
              className="w-full px-3.5 py-2.5 rounded-xl hover:bg-[var(--brand-surface-alt)] text-right text-xs font-semibold flex items-center gap-2.5 cursor-pointer"
            >
              <Flame className="w-4 h-4 text-[var(--brand-primary)]" />
              <span>پرفروش‌ترین‌ها</span>
            </button>
            <button
              type="button"
              onClick={() => navigateAndScroll('magazine-section')}
              className="w-full px-3.5 py-2.5 rounded-xl hover:bg-[var(--brand-surface-alt)] text-right text-xs font-semibold flex items-center gap-2.5 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[var(--brand-primary)]" />
              <span>مجله آشپزخانه زیبا</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsPreviewInfoOpen(true);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl hover:bg-[var(--brand-surface-alt)] text-right text-xs font-semibold flex items-center gap-2.5 cursor-pointer"
            >
              <Info className="w-4 h-4 text-[var(--brand-primary)]" />
              <span>درباره این پیش‌نمایش</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
