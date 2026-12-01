import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, SquareArrowOutUpRight } from 'lucide-react';
import type { Product } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice, computeDiscountPercent, toPersianDigits } from '../utils/format';

interface ProductCardProps {
  product: Product;
  highlight?: boolean;
  onBeforeNavigate?: () => boolean;
}

export function ProductCard({
  product,
  highlight = false,
  onBeforeNavigate,
}: ProductCardProps) {
  const navigate = useNavigate();
  const { addToCart, wishlistIds, toggleWishlist } = useStore();

  const defaultVariant =
    product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const isAvailable = totalStock > 0;
  const isWishlisted = wishlistIds.includes(product.id);

  const discountPercent = defaultVariant.originalPrice
    ? computeDiscountPercent(defaultVariant.originalPrice, defaultVariant.price)
    : 0;

  // Unique color swatches from variants
  const uniqueColors = Array.from(
    new Map(product.variants.map((v) => [v.colorHex, v])).values()
  ).slice(0, 4);

  const productPath = `/product/${product.id}`;

  const handleLinkClick = (e: React.MouseEvent) => {
    if (onBeforeNavigate && !onBeforeNavigate()) {
      e.preventDefault();
    }
  };

  const handleActionClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (product.hasVariants) {
      navigate(productPath);
      return;
    }
    if (!isAvailable) return;
    addToCart(product.id, defaultVariant.id, 1);
  };

  const actionLabel = product.hasVariants
    ? `انتخاب تنوع و مشاهده ${product.title}`
    : isAvailable
      ? `افزودن سریع ${product.title} به سبد خرید`
      : `${product.title} ناموجود است`;

  const actionTooltip = product.hasVariants
    ? 'مشاهده و انتخاب نسخه'
    : isAvailable
      ? 'افزودن به سبد خرید'
      : 'ناموجود';

  return (
    <article
      className={`relative bg-[var(--brand-surface)] rounded-[20px] p-3.5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        highlight
          ? 'ring-2 ring-[var(--brand-primary)] border border-transparent'
          : 'border border-[var(--brand-border)]'
      }`}
    >
      {/* Top Action Strip: Special Tag + Wishlist */}
      <div className="relative mb-2">
        {product.specialBadge && (
          <span className="absolute top-1.5 right-1.5 z-10 px-2 py-0.5 rounded-lg bg-[var(--brand-primary)] text-white text-[10px] font-bold">
            {product.specialBadge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          aria-pressed={isWishlisted}
          className={`absolute top-1.5 left-1.5 z-10 w-8 h-8 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] text-[var(--brand-primary)]'
              : 'bg-white/90 border-[var(--brand-border)] text-slate-400 hover:text-[var(--brand-primary)]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Color Swatches Indicator on Side */}
        {uniqueColors.length > 0 && (
          <div
            className="absolute top-11 right-1.5 z-10 flex flex-col gap-1 bg-white/90 backdrop-blur-xs rounded-full p-1 border border-[var(--brand-border)]/70"
            aria-label="رنگ‌های موجود"
          >
            {uniqueColors.map((v) => (
              <span
                key={v.id}
                title={v.colorName}
                className="w-2.5 h-2.5 rounded-full border border-black/15"
                style={{ backgroundColor: v.colorHex }}
              />
            ))}
          </div>
        )}

        {/* Product Image Link */}
        <Link
          to={productPath}
          onClick={handleLinkClick}
          className="block w-full aspect-square rounded-2xl bg-[#F5F6F8] p-3 overflow-hidden"
        >
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-contain transition-transform duration-300 hover:scale-[1.03]"
            referrerPolicy="no-referrer"
          />
        </Link>
      </div>

      {/* Title & Clean Stock Status */}
      <div className="flex flex-col gap-1.5 mb-2">
        <Link
          to={productPath}
          onClick={handleLinkClick}
          className="text-[13px] sm:text-sm font-semibold text-[var(--brand-text)] hover:text-[var(--brand-primary)] transition-colors leading-snug line-clamp-2 min-h-[2.55rem]"
        >
          <bdi>{product.title}</bdi>
        </Link>

        <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--brand-muted)]">
          <span>{product.categoryLabel}</span>
          <span
            className={
              isAvailable ? 'text-[var(--brand-secondary)] font-medium' : 'text-rose-600 font-medium'
            }
          >
            {isAvailable ? 'موجود' : 'ناموجود'}
          </span>
        </div>
      </div>

      {/* Bottom Price & Compact Icon Action Bar (Strictly Separated) */}
      <div className="flex items-end justify-between gap-2 pt-2.5 mt-auto border-t border-[var(--brand-border)]/70 min-h-[58px]">
        <div className="min-w-0 flex-1 flex flex-col justify-end gap-1">
          {discountPercent > 0 && defaultVariant.originalPrice && (
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-1.5 py-0.5 rounded-md bg-[var(--brand-primary)] text-white text-[10px] font-bold leading-none tabular-nums">
                %{toPersianDigits(discountPercent)}
              </span>
              <bdi className="text-[11px] text-[var(--brand-muted)] line-through tabular-nums leading-none">
                {formatPrice(defaultVariant.originalPrice)}
              </bdi>
            </div>
          )}

          <div className="flex items-baseline gap-1 flex-wrap">
            <bdi className="text-sm sm:text-[15px] font-extrabold text-[var(--brand-text)] tabular-nums leading-none">
              {formatPrice(defaultVariant.price)}
            </bdi>
            <span className="text-[11px] font-medium text-[var(--brand-muted)] shrink-0 leading-none">
              تومان
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleActionClick}
          disabled={!product.hasVariants && !isAvailable}
          aria-label={actionLabel}
          title={actionTooltip}
          className="w-10 h-10 shrink-0 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white disabled:opacity-45 disabled:hover:bg-[var(--brand-primary-soft)] disabled:hover:text-[var(--brand-primary)] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <SquareArrowOutUpRight className="w-[18px] h-[18px]" strokeWidth={1.8} />
        </button>
      </div>
    </article>
  );
}
