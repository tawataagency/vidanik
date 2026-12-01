import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/brand';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/format';

export function SearchOverlay() {
  const navigate = useNavigate();
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => inputRef.current?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const normalized = query.trim().toLowerCase();
  const results = normalized
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(normalized) ||
          p.englishModel.toLowerCase().includes(normalized) ||
          p.categoryLabel.toLowerCase().includes(normalized) ||
          p.brandName.toLowerCase().includes(normalized)
      )
    : [];

  const handleSelect = (id: string) => {
    setIsSearchOpen(false);
    setQuery('');
    navigate(`/product/${id}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی محلی محصولات"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center p-3 sm:p-8"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className="w-full max-w-xl bg-[var(--brand-surface)] text-[var(--brand-text)] rounded-3xl shadow-2xl border border-[var(--brand-border)] overflow-hidden mt-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-3.5 border-b border-[var(--brand-border)] flex items-center gap-2.5">
          <Search className="w-5 h-5 text-[var(--brand-primary)] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="نام سرویس قابلمه، ظروف پذیرایی، پلاسکو یا نظم‌دهنده را بنویسید..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="پاک کردن عبارت"
              className="p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="بستن جستجو"
            className="px-2.5 py-1.5 rounded-xl bg-[var(--brand-surface-alt)] text-xs font-semibold cursor-pointer"
          >
            بستن
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto">
          {!normalized ? (
            <div className="p-5">
              <p className="text-xs font-bold text-[var(--brand-muted)] mb-3">
                جستجوی سریع در {BRAND.persianName}
              </p>
              <div className="flex flex-wrap gap-2">
                {BRAND.searchKeywords.map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => setQuery(kw)}
                    className="px-3 py-1.5 rounded-xl bg-[var(--brand-surface-alt)] hover:bg-[var(--brand-primary-soft)] hover:text-[var(--brand-primary)] text-xs font-medium transition-colors cursor-pointer"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-bold text-[var(--brand-text)]">
                نتیجه‌ای برای «{query}» پیدا نشد
              </p>
              <p className="text-xs text-[var(--brand-muted)] mt-1">
                کلمه دیگری مثل قابلمه، چینی، پلاسکو یا بانکه را امتحان کنید.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--brand-border)]">
              {results.map((item) => {
                const firstVar = item.variants[0];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className="w-full p-3.5 flex items-center gap-3 hover:bg-[var(--brand-surface-alt)] transition-colors text-right cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-14 h-14 rounded-xl bg-[#F5F6F8] p-1.5 object-contain shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-bold line-clamp-1">
                        <bdi>{item.title}</bdi>
                      </p>
                      <p className="text-[11px] text-[var(--brand-muted)] mt-0.5">
                        {item.categoryLabel} · <bdi dir="ltr">{item.englishModel}</bdi>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-extrabold tabular-nums">
                        <bdi>{formatPrice(firstVar.price)}</bdi> تومان
                      </span>
                      <ArrowLeft className="w-4 h-4 text-slate-400" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
