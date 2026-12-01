import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  ZoomIn,
  X,
  Check,
  ChevronDown,
  MessageSquareOff,
  ArrowRight,
  PackageCheck,
  AlertCircle,
  Menu,
  Search,
  User,
  Images,
} from 'lucide-react';
import { getProductById, PRODUCTS, DEFAULT_FEATURED_PRODUCT_ID } from '../data/products';
import { BRAND } from '../data/brand';
import { useStore } from '../context/StoreContext';
import {
  formatPrice,
  computeDiscountPercent,
  toPersianDigits,
} from '../utils/format';
import { SectionHeader } from '../components/SectionHeader';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { AdvantagesAndFooter } from '../components/AdvantagesAndFooter';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    recordProductView,
    addToCart,
    totalCartItems,
    setIsCartOpen,
    setIsSearchOpen,
    setIsMobileMenuOpen,
    setIsPreviewInfoOpen,
    wishlistIds,
    toggleWishlist,
    setActiveCategory,
  } = useStore();

  const product = getProductById(id);

  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const mobileGalleryRef = useRef<HTMLDivElement>(null);

  // Sync variant & view history when product changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!product) return;
    recordProductView(product.id);
    const defaultVar =
      product.variants.find((v) => v.stock > 0) ?? product.variants[0];
    setSelectedVariantId(defaultVar.id);
    setActiveImageIdx(0);
    setQuantity(1);
    setOpenFaqIdx(0);
    setIsZoomOpen(false);
  }, [product, recordProductView]);

  // Close zoom lightbox on Escape
  useEffect(() => {
    if (!isZoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isZoomOpen]);

  if (!product) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="max-w-md bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-8 shadow-sm">
          <AlertCircle className="w-12 h-12 text-[var(--brand-primary)] mx-auto mb-4" />
          <h1 className="text-lg font-extrabold text-[var(--brand-text)]">
            محصول مورد نظر پیدا نشد
          </h1>
          <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-2 leading-relaxed">
            ممکن است شناسه محصول تغییر کرده باشد. می‌توانید به صفحه اصلی بازگردید یا سرویس قابلمه لاجورد را بررسی کنید.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-2.5 justify-center">
            <Link
              to="/"
              className="px-4 py-2.5 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold"
            >
              بازگشت به صفحه اصلی
            </Link>
            <Link
              to={`/product/${DEFAULT_FEATURED_PRODUCT_ID}`}
              className="px-4 py-2.5 rounded-xl border border-[var(--brand-border)] text-xs font-bold"
            >
              مشاهده سرویس قابلمه لاجورد
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const isOutOfStock = activeVariant.stock <= 0;
  const maxStock = Math.max(1, activeVariant.stock);

  const discountPercent = activeVariant.originalPrice
    ? computeDiscountPercent(activeVariant.originalPrice, activeVariant.price)
    : 0;

  const galleryImages = Array.from(
    new Set([activeVariant.image, ...product.gallery, ...product.variants.map((v) => v.image)])
  );

  const safeImageIdx = Math.min(activeImageIdx, Math.max(0, galleryImages.length - 1));
  const activeImage = galleryImages[safeImageIdx] ?? activeVariant.image;
  const isWishlisted = wishlistIds.includes(product.id);

  // Deduplicated colors and option values for clean reference-aligned selectors
  const uniqueColorVariants = Array.from(
    new Map(product.variants.map((v) => [v.colorHex, v])).values()
  );
  const matchingOptionVariants = product.variants.filter(
    (v) => v.colorHex === activeVariant.colorHex
  );
  const hasMultipleOptions =
    new Set(product.variants.map((v) => v.optionValue)).size > 1;

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.categoryId === product.categoryId || p.isSpecialOffer)
  ).slice(0, 6);

  const handleSelectVariant = (variantId: string) => {
    const nextVar = product.variants.find((v) => v.id === variantId);
    if (!nextVar) return;
    setSelectedVariantId(nextVar.id);
    setActiveImageIdx(0);
    setQuantity((prev) =>
      nextVar.stock <= 0 ? 1 : Math.min(prev, nextVar.stock)
    );
  };

  const handleSelectColor = (colorHex: string) => {
    const sameOptionMatch = product.variants.find(
      (v) => v.colorHex === colorHex && v.optionValue === activeVariant.optionValue
    );
    const fallbackMatch =
      product.variants.find((v) => v.colorHex === colorHex && v.stock > 0) ??
      product.variants.find((v) => v.colorHex === colorHex);
    if (sameOptionMatch) {
      handleSelectVariant(sameOptionMatch.id);
    } else if (fallbackMatch) {
      handleSelectVariant(fallbackMatch.id);
    }
  };

  const handleAdd = () => {
    if (isOutOfStock) return;
    const safeQty = Math.min(activeVariant.stock, Math.max(1, quantity));
    const ok = addToCart(product.id, activeVariant.id, safeQty);
    if (ok) {
      setIsCartOpen(true);
    }
  };

  const handleMobileGalleryScroll = () => {
    const el = mobileGalleryRef.current;
    if (!el || galleryImages.length <= 1) return;
    const itemWidth = el.clientWidth * 0.85;
    if (itemWidth <= 0) return;
    const rawIdx = Math.round(Math.abs(el.scrollLeft) / itemWidth);
    setActiveImageIdx(Math.min(galleryImages.length - 1, Math.max(0, rawIdx)));
  };

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <main>
      {/* Mobile Reference Floating Top Controls (Over Gallery) */}
      <div className="md:hidden relative px-3 pt-3">
        <div className="absolute top-5 inset-x-5 z-20 flex items-center justify-between gap-2 pointer-events-none">
          {/* Right in RTL: Back + Hamburger */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={goBack}
              aria-label="بازگشت"
              className="w-11 h-11 rounded-2xl bg-[var(--brand-dark)]/90 backdrop-blur-md text-white flex items-center justify-center shadow-lg border border-white/10 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="منوی فروشگاه"
              className="w-11 h-11 rounded-2xl bg-[var(--brand-dark)]/90 backdrop-blur-md text-white flex items-center justify-center shadow-lg border border-white/10 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Left in RTL: Search + Brand Info + Cart */}
          <div className="pointer-events-auto h-11 px-3 rounded-2xl bg-[var(--brand-dark)]/90 backdrop-blur-md text-white flex items-center gap-3 shadow-lg border border-white/10">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`سبد خرید (${toPersianDigits(totalCartItems)} کالا)`}
              className="relative flex items-center justify-center p-1 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--brand-primary)] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {toPersianDigits(totalCartItems)}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setIsPreviewInfoOpen(true)}
              aria-label="اطلاعات پیش‌نمایش برند"
              className="p-1 cursor-pointer"
            >
              <User className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="جستجوی محلی"
              className="p-1 cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Reference Swipe Gallery with Side Peek & Counter Pill */}
        <div className="relative">
          <div
            ref={mobileGalleryRef}
            onScroll={handleMobileGalleryScroll}
            className="flex items-stretch gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory"
          >
            {galleryImages.map((imgSrc, idx) => (
              <div
                key={`mob-${imgSrc}-${idx}`}
                className="w-[86%] shrink-0 snap-start aspect-square rounded-[26px] bg-[#F1F3F6] p-6 pt-16 flex items-center justify-center relative border border-[var(--brand-border)]/70"
              >
                <img
                  src={imgSrc}
                  alt={product.title}
                  onClick={() => {
                    setActiveImageIdx(idx);
                    setIsZoomOpen(true);
                  }}
                  className="w-full h-full object-contain cursor-zoom-in"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

          {/* Wishlist & Zoom subtle bottom-right controls */}
          <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
              aria-pressed={isWishlisted}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center shadow-xs cursor-pointer ${
                isWishlisted
                  ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] text-[var(--brand-primary)]'
                  : 'bg-white/90 border-[var(--brand-border)] text-slate-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              aria-label="بزرگنمایی تصویر"
              className="w-9 h-9 rounded-xl bg-white/90 border border-[var(--brand-border)] text-slate-600 flex items-center justify-center shadow-xs cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Reference Image Counter & Progress Pill */}
          <div
            className="absolute bottom-3 left-3 z-10 px-2.5 py-1.5 rounded-xl bg-black/65 backdrop-blur-xs text-white text-[11px] font-bold flex items-center gap-2"
            aria-label={`تصویر ${toPersianDigits(safeImageIdx + 1)} از ${toPersianDigits(
              galleryImages.length
            )}`}
          >
            <Images className="w-3.5 h-3.5" />
            <span className="tabular-nums">{toPersianDigits(galleryImages.length)}</span>
            <span className="w-px h-3 bg-white/30" aria-hidden="true" />
            <span className="w-10 h-1.5 rounded-full bg-white/30 overflow-hidden inline-block">
              <span
                className="block h-full bg-white rounded-full transition-all duration-200"
                style={{
                  width: `${((safeImageIdx + 1) / Math.max(1, galleryImages.length)) * 100}%`,
                }}
              />
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-6 sm:space-y-10">
        {/* Desktop Breadcrumb Navigation */}
        <nav
          aria-label="مسیر راهنمای محصول"
          className="hidden md:flex items-center gap-1.5 text-xs text-[var(--brand-muted)] overflow-x-auto no-scrollbar whitespace-nowrap"
        >
          <Link to="/" className="hover:text-[var(--brand-primary)] transition-colors">
            خانه
          </Link>
          <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
          <button
            type="button"
            onClick={() => {
              setActiveCategory(product.categoryId);
              navigate('/');
              window.setTimeout(() => {
                document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
          >
            {product.categoryLabel}
          </button>
          <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[var(--brand-text)] font-semibold truncate">
            <bdi>{product.title}</bdi>
          </span>
        </nav>

        {/* Main PDP Two-Column Contiguous Module */}
        <section className="bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-4 sm:p-6 lg:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Desktop & Tablet Gallery Column */}
            <div className="hidden md:block lg:col-span-5 lg:sticky lg:top-6 space-y-3">
              <div className="relative aspect-square rounded-2xl bg-[#F5F6F8] p-6 flex items-center justify-center overflow-hidden border border-[var(--brand-border)]/70 group">
                <img
                  src={activeImage}
                  alt={product.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105 cursor-zoom-in"
                  onClick={() => setIsZoomOpen(true)}
                  referrerPolicy="no-referrer"
                />

                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  aria-label="بزرگنمایی تصویر محصول"
                  className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-white/90 hover:bg-white text-[var(--brand-text)] border border-[var(--brand-border)] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                  aria-pressed={isWishlisted}
                  className={`absolute top-3 left-3 w-10 h-10 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] text-[var(--brand-primary)]'
                      : 'bg-white/90 border-[var(--brand-border)] text-slate-500 hover:text-[var(--brand-primary)]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Thumbnail Strip */}
              {galleryImages.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
                  {galleryImages.map((imgSrc, i) => {
                    const isSelected = safeImageIdx === i;
                    return (
                      <button
                        key={`${imgSrc}-${i}`}
                        type="button"
                        onClick={() => setActiveImageIdx(i)}
                        aria-label={`تصویر ${toPersianDigits(i + 1)}`}
                        className={`w-16 h-16 rounded-xl bg-[#F5F6F8] p-1.5 border-2 shrink-0 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[var(--brand-primary)]'
                            : 'border-[var(--brand-border)] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={imgSrc}
                          alt=""
                          className="w-full h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Product Details & Variant Selection Column */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div>
                <h1 className="text-lg sm:text-2xl lg:text-[26px] font-extrabold text-[var(--brand-text)] leading-snug">
                  <bdi>{product.title}</bdi>
                </h1>

                {/* Reference English Model Subtitle + Hairline Divider */}
                <div className="mt-2 pb-3 border-b border-[var(--brand-border)] flex items-center justify-between gap-2 text-xs text-[var(--brand-muted)]">
                  <span>{product.categoryLabel}</span>
                  <bdi dir="ltr" className="font-medium text-slate-500">
                    {product.englishModel}
                  </bdi>
                </div>

                <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-3 leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              {/* Circular Color Selector matching Mobile PDP Reference */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <span className="font-bold text-[var(--brand-text)]">انتخاب رنگ:</span>
                  <span className="font-semibold text-[var(--brand-primary)]">
                    {activeVariant.colorName}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {uniqueColorVariants.map((variant) => {
                    const selected = variant.colorHex === activeVariant.colorHex;
                    const isLightSwatch =
                      variant.colorHex.toLowerCase() === '#cbd5e1' ||
                      variant.colorHex.toLowerCase() === '#e2e8f0';
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => handleSelectColor(variant.colorHex)}
                        aria-label={`انتخاب رنگ ${variant.colorName}`}
                        aria-pressed={selected}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer border border-black/15 ${
                          selected
                            ? 'ring-2 ring-[var(--brand-primary)] ring-offset-2 ring-offset-[var(--brand-surface)] scale-105'
                            : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: variant.colorHex }}
                      >
                        {selected && (
                          <Check
                            className={`w-4 h-4 ${
                              isLightSwatch ? 'text-slate-900' : 'text-white drop-shadow'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Variant Option Selector (when multiple options exist) */}
              {hasMultipleOptions && (
                <div className="space-y-2.5 pt-2 border-t border-[var(--brand-border)]/70">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[var(--brand-text)]">
                      {activeVariant.optionGroupLabel}:
                    </span>
                    <span className="text-[var(--brand-muted)]">
                      <bdi>{activeVariant.optionValue}</bdi>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(matchingOptionVariants.length > 1
                      ? matchingOptionVariants
                      : product.variants
                    ).map((variant) => {
                      const selected = variant.id === activeVariant.id;
                      const out = variant.stock <= 0;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => handleSelectVariant(variant.id)}
                          className={`p-3 rounded-2xl border-2 text-right transition-all flex items-center justify-between gap-2 cursor-pointer ${
                            selected
                              ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)]'
                              : 'border-[var(--brand-border)] bg-[var(--brand-background)] hover:border-slate-300'
                          } ${out ? 'opacity-70' : ''}`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[var(--brand-text)] truncate">
                              <bdi>{variant.optionValue}</bdi>
                            </p>
                            <p className="text-[11px] text-[var(--brand-muted)] truncate">
                              {variant.colorName}
                            </p>
                          </div>

                          <div className="text-left shrink-0">
                            {out ? (
                              <span className="text-[11px] font-bold text-rose-600">ناموجود</span>
                            ) : (
                              <span className="text-xs font-bold text-[var(--brand-text)] tabular-nums">
                                <bdi>{formatPrice(variant.price)}</bdi>
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Stock Status Indicator */}
              <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-4 rounded-2xl bg-[var(--brand-background)] border border-[var(--brand-border)]">
                <div className="flex items-center gap-2 text-xs">
                  <PackageCheck
                    className={`w-4 h-4 shrink-0 ${
                      isOutOfStock ? 'text-rose-600' : 'text-[var(--brand-secondary)]'
                    }`}
                  />
                  {isOutOfStock ? (
                    <span className="font-bold text-rose-600">
                      این نسخه در حال حاضر ناموجود است
                    </span>
                  ) : (
                    <span className="font-semibold text-[var(--brand-secondary)] tabular-nums">
                      موجود در انبار نمونه ({toPersianDigits(activeVariant.stock)} عدد)
                    </span>
                  )}
                </div>

                {discountPercent > 0 && activeVariant.originalPrice && (
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-[var(--brand-primary)] text-white text-[11px] font-bold tabular-nums">
                      %{toPersianDigits(discountPercent)} تخفیف
                    </span>
                    <bdi className="text-xs text-[var(--brand-muted)] line-through tabular-nums">
                      {formatPrice(activeVariant.originalPrice)}
                    </bdi>
                  </div>
                )}
              </div>

              {/* Desktop / Tablet Purchase Module (Mobile uses Sticky Dark Bottom Purchase Bar) */}
              <div className="hidden md:block bg-[var(--brand-background)] rounded-2xl border border-[var(--brand-border)] p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[var(--brand-muted)]">
                    قیمت نهایی نسخه انتخاب‌شده
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <bdi className="text-2xl font-extrabold text-[var(--brand-text)] tabular-nums">
                      {formatPrice(activeVariant.price)}
                    </bdi>
                    <span className="text-xs font-semibold text-[var(--brand-muted)]">
                      تومان
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[var(--brand-border)]">
                  {/* Quantity Stepper */}
                  <div className="inline-flex items-center justify-center rounded-xl border border-[var(--brand-border)] bg-white px-2 h-12 w-36 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(maxStock, q + 1))}
                      disabled={isOutOfStock || quantity >= activeVariant.stock}
                      aria-label="افزایش تعداد"
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 hover:bg-[var(--brand-surface-alt)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Plus className="w-4 h-4" />
                    </button>

                    <span className="text-sm font-extrabold tabular-nums px-2">
                      {toPersianDigits(isOutOfStock ? 0 : quantity)}
                    </span>

                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={isOutOfStock || quantity <= 1}
                      aria-label="کاهش تعداد"
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 hover:bg-[var(--brand-surface-alt)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    disabled={isOutOfStock}
                    className="flex-1 h-12 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] disabled:bg-slate-300 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>
                      {isOutOfStock ? 'ناموجود — انتخاب نسخه دیگر' : 'افزودن به سبد خرید'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Back to Store Link */}
              <div>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-muted)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>بازگشت به فهرست فروشگاه</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Overview & Technical Specs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-5 bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] mb-3">
              معرفی محصول
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-7">
              {product.fullDescription}
            </p>
          </section>

          <section className="lg:col-span-7 bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] mb-4">
              مشخصات کالا (نمونه)
            </h2>
            <dl className="divide-y divide-[var(--brand-border)]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm"
                >
                  <dt className="sm:w-44 text-[var(--brand-muted)] font-medium shrink-0">
                    {spec.label}
                  </dt>
                  <dd className="font-semibold text-[var(--brand-text)] tabular-nums">
                    <bdi>{spec.value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {/* FAQs & Empty Reviews State */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] mb-4">
              پرسش‌های متداول محصول
            </h2>
            {product.faqs.length === 0 ? (
              <p className="text-xs sm:text-sm text-[var(--brand-muted)]">
                پرسش متداولی برای این کالا ثبت نشده است.
              </p>
            ) : (
              <div className="space-y-2.5">
                {product.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-background)] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-4 py-3 flex items-center justify-between gap-3 text-right text-xs sm:text-sm font-bold text-[var(--brand-text)] cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="px-4 pb-3.5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-[var(--brand-border)]/70">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="lg:col-span-5 bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-5 sm:p-6 flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-[var(--brand-surface-alt)] text-slate-400 flex items-center justify-center mb-3">
              <MessageSquareOff className="w-6 h-6" strokeWidth={1.6} />
            </div>
            <h2 className="text-base font-extrabold text-[var(--brand-text)]">
              دیدگاه کاربران
            </h2>
            <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1.5 leading-relaxed max-w-xs">
              هنوز دیدگاهی برای این محصول در پیش‌نمایش ثبت نشده است.
            </p>
          </section>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="pt-2">
            <SectionHeader
              title="محصولات مرتبط"
              subtitle={`گزینه‌های هم‌رده در فروشگاه ${BRAND.shortPersianName}`}
              actionLabel="مشاهده فروشگاه"
              onAction={() => navigate('/')}
            />
            <HorizontalProductCarousel products={relatedProducts} />
          </section>
        )}
      </div>

      {/* Mobile Reference Floating Dark Sticky Bottom Purchase Bar */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-40 mx-auto max-w-md">
        <div className="h-16 bg-[var(--brand-dark)]/95 backdrop-blur-md text-white rounded-2xl shadow-2xl border border-white/10 px-3 flex items-center justify-between gap-2.5">
          {/* Right in RTL: Quantity Stepper Capsule */}
          <div className="h-11 rounded-xl bg-white/15 px-1.5 flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(maxStock, q + 1))}
              disabled={isOutOfStock || quantity >= activeVariant.stock}
              aria-label="افزایش تعداد"
              className="w-8 h-8 rounded-lg border border-white/25 flex items-center justify-center text-white hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <Plus className="w-4 h-4" />
            </button>

            <span className="w-6 text-center text-sm font-extrabold tabular-nums">
              {toPersianDigits(isOutOfStock ? 0 : quantity)}
            </span>

            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={isOutOfStock || quantity <= 1}
              aria-label="کاهش تعداد"
              className="w-8 h-8 rounded-lg border border-white/25 flex items-center justify-center text-white hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          {/* Center: Prominent Primary Add-to-Cart Icon Button */}
          <button
            type="button"
            onClick={handleAdd}
            disabled={isOutOfStock}
            aria-label={isOutOfStock ? 'ناموجود' : 'افزودن به سبد خرید'}
            title={isOutOfStock ? 'ناموجود' : 'افزودن به سبد خرید'}
            className="w-12 h-11 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] disabled:bg-slate-600 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>

          {/* Left in RTL: Price & Unit */}
          <div className="min-w-0 flex-1 flex flex-col items-end justify-center text-left">
            {isOutOfStock ? (
              <span className="text-xs font-bold text-rose-400">ناموجود</span>
            ) : (
              <>
                {discountPercent > 0 && activeVariant.originalPrice && (
                  <bdi className="text-[10px] text-slate-400 line-through tabular-nums leading-none mb-0.5">
                    {formatPrice(activeVariant.originalPrice)}
                  </bdi>
                )}
                <div className="flex items-baseline gap-1 flex-wrap justify-end">
                  <bdi className="text-sm sm:text-base font-extrabold text-white tabular-nums leading-none">
                    {formatPrice(activeVariant.price)}
                  </bdi>
                  <span className="text-[10px] text-slate-300 shrink-0 leading-none">
                    تومان
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Image Zoom Lightbox Modal */}
      {isZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`بزرگنمایی تصویر ${product.title}`}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-3xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              aria-label="بستن بزرگنمایی"
              className="absolute top-3 left-3 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeImage}
              alt={product.title}
              className="w-full max-h-[75vh] object-contain mx-auto"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}

      <AdvantagesAndFooter />
    </main>
  );
}
