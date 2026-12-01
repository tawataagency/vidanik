import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { toPersianDigits } from '../utils/format';
import { SectionHeader } from './SectionHeader';
import { useStore } from '../context/StoreContext';

export function BestSellersGrid() {
  const { setActiveCategory } = useStore();

  const rankedProducts = [...PRODUCTS]
    .filter((p) => typeof p.bestSellerRank === 'number')
    .sort((a, b) => (a.bestSellerRank ?? 99) - (b.bestSellerRank ?? 99))
    .slice(0, 9);

  return (
    <section id="bestsellers-section" className="py-8 sm:py-10">
      <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          title="پرفروش‌ترین محصولات"
          subtitle="برگزیده‌های لوازم آشپزخانه، پذیرایی و پلاسکو"
          actionLabel="مشاهده همه"
          onAction={() => {
            setActiveCategory('all');
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Desktop 3x3 grid; Mobile horizontal column-packed scroller with next-column peek */}
        <div className="grid grid-flow-col auto-cols-[84%] sm:grid-flow-row sm:grid-cols-2 lg:grid-cols-3 grid-rows-3 sm:grid-rows-none gap-3 sm:gap-4 overflow-x-auto sm:overflow-visible no-scrollbar pb-2">
          {rankedProducts.map((product, index) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50 px-3.5 py-2.5 flex items-center gap-3 shadow-xs hover:shadow-md transition-all"
            >
              <span className="w-8 text-center text-2xl font-extrabold text-[var(--brand-primary)] tabular-nums shrink-0">
                {toPersianDigits(index + 1)}
              </span>

              <span
                className="w-px h-9 bg-[var(--brand-border)] shrink-0"
                aria-hidden="true"
              />

              <span className="flex-1 min-w-0 text-xs sm:text-sm font-medium text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors line-clamp-2 leading-snug">
                <bdi>{product.title}</bdi>
              </span>

              <div className="w-14 h-14 rounded-xl bg-[#F5F6F8] p-1.5 shrink-0 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
