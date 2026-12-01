import { useEffect } from 'react';
import { Calendar, Clock, User, ChevronLeft, X } from 'lucide-react';
import { MAGAZINE_ARTICLES } from '../data/articles';
import { BRAND } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { SectionHeader } from './SectionHeader';

export function MagazineSection() {
  const { activeArticleId, setActiveArticleId } = useStore();

  const featured = MAGAZINE_ARTICLES.find((a) => a.featured) ?? MAGAZINE_ARTICLES[0];
  const compactList = MAGAZINE_ARTICLES.filter((a) => a.id !== featured.id);
  const selectedArticle = MAGAZINE_ARTICLES.find((a) => a.id === activeArticleId) ?? null;

  useEffect(() => {
    if (!selectedArticle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticleId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedArticle, setActiveArticleId]);

  return (
    <section id="magazine-section" className="py-10 sm:py-12">
      <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          title={`مجله ${BRAND.shortPersianName}`}
          subtitle="راهنمای انتخاب و نگهداری لوازم آشپزخانه"
          actionLabel="مطالعه مقاله شاخص"
          onAction={() => setActiveArticleId(featured.id)}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Featured Large Article Card (Right in RTL) */}
          <article className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setActiveArticleId(featured.id)}
              className="group relative w-full h-[300px] sm:h-[380px] lg:h-full min-h-[320px] rounded-3xl overflow-hidden text-right shadow-md cursor-pointer block"
            >
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-white">
                <h3 className="text-base sm:text-xl font-extrabold leading-snug [text-wrap:balance]">
                  {featured.title}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-200">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>{featured.author}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{featured.dateLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{featured.readTime}</span>
                  </span>
                </div>
              </div>
            </button>
          </article>

          {/* Compact Article List (Left in RTL) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-3.5">
            {compactList.map((article) => (
              <article key={article.id}>
                <button
                  type="button"
                  onClick={() => setActiveArticleId(article.id)}
                  className="group w-full bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50 p-3 sm:p-3.5 flex items-stretch gap-3.5 text-right shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <h3 className="text-xs sm:text-sm font-bold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--brand-muted)]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <User className="w-3 h-3" />
                          <span>{article.author}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{article.dateLabel}</span>
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[var(--brand-primary)] font-semibold">
                        <span>مطالعه</span>
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  <div className="relative w-28 sm:w-36 h-24 rounded-xl overflow-hidden bg-[#F5F6F8] shrink-0">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveArticleId(null)}
        >
          <div
            className="bg-[var(--brand-surface)] text-[var(--brand-text)] rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-[var(--brand-border)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-[#0f172a]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover opacity-90"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => setActiveArticleId(null)}
                aria-label="بستن مقاله"
                className="absolute top-3 left-3 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--brand-muted)] mb-2">
                <span>{selectedArticle.author}</span>
                <span>·</span>
                <span>{selectedArticle.dateLabel}</span>
                <span>·</span>
                <span>زمان مطالعه: {selectedArticle.readTime}</span>
              </div>
              <h3 className="text-lg font-extrabold leading-snug mb-3">
                {selectedArticle.title}
              </h3>
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                {selectedArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
