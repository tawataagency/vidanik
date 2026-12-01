import { Link } from 'react-router-dom';
import { PackageOpen, ArrowLeft } from 'lucide-react';
import { getProductById, DEFAULT_FEATURED_PRODUCT_ID } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { SectionHeader } from './SectionHeader';

export function RecentlyViewedSection() {
  const { recentViewIds, setActiveCategory } = useStore();
  const recentProducts = recentViewIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="py-8 sm:py-10">
      <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          title="بازدیدهای اخیر"
          subtitle="بر اساس مشاهده‌های شما در این پیش‌نمایش"
          actionLabel="مشاهده محصولات"
          onAction={() => {
            setActiveCategory('all');
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {recentProducts.length === 0 ? (
          <div className="bg-[var(--brand-surface)] rounded-2xl border border-dashed border-[var(--brand-border)] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[var(--brand-surface-alt)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                <PackageOpen className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[var(--brand-text)]">
                  هنوز محصولی را مشاهده نکرده‌اید
                </h3>
                <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1">
                  با باز کردن صفحه هر کالا، فهرست بازدیدهای اخیر شما به‌صورت خودکار در اینجا ذخیره می‌شود.
                </p>
              </div>
            </div>

            <Link
              to={`/product/${DEFAULT_FEATURED_PRODUCT_ID}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>مشاهده سرویس قابلمه لاجورد</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {recentProducts.map((product) => {
              const firstVar = product.variants[0];
              return (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="group bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50 p-3 flex flex-col justify-between transition-all hover:shadow-sm"
                >
                  <div className="aspect-square rounded-xl bg-[#F5F6F8] p-2.5 mb-2.5 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-xs font-semibold text-[var(--brand-text)] line-clamp-2 leading-snug mb-1.5">
                    <bdi>{product.title}</bdi>
                  </p>
                  <p className="text-xs font-bold text-[var(--brand-primary)] tabular-nums mt-auto">
                    <bdi>{formatPrice(firstVar.price)}</bdi>{' '}
                    <span className="text-[10px] font-normal text-[var(--brand-muted)]">
                      تومان
                    </span>
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
