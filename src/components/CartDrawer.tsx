import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById, DEFAULT_FEATURED_PRODUCT_ID } from '../data/products';
import { BRAND } from '../data/brand';
import { formatPrice, toPersianDigits } from '../utils/format';

export function CartDrawer() {
  const navigate = useNavigate();
  const {
    cart,
    totalCartItems,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`سبد خرید ${BRAND.persianName}`}
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex justify-end"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-[var(--brand-surface)] text-[var(--brand-text)] h-full shadow-2xl flex flex-col border-r border-[var(--brand-border)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--brand-border)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold">سبد خرید</h2>
              <p className="text-[11px] text-[var(--brand-muted)] tabular-nums">
                {totalCartItems === 0
                  ? 'سبد شما خالی است'
                  : `${toPersianDigits(totalCartItems)} عدد کالا انتخاب شده`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="بستن سبد خرید"
            className="w-9 h-9 rounded-xl hover:bg-[var(--brand-surface-alt)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12">
              <div className="w-16 h-16 rounded-2xl bg-[var(--brand-surface-alt)] text-slate-400 flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-bold text-[var(--brand-text)]">
                سبد خرید شما در حال حاضر خالی است
              </h3>
              <p className="text-xs text-[var(--brand-muted)] mt-1.5 leading-relaxed">
                کالاهای مورد نظر خود را از صفحه اصلی یا صفحه جزئیات محصول انتخاب و به سبد اضافه کنید.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate(`/product/${DEFAULT_FEATURED_PRODUCT_ID}`);
                }}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span>مشاهده سرویس قابلمه و تابه</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          ) : (
            cart.map((entry) => {
              const product = getProductById(entry.productId);
              const variant = product?.variants.find((v) => v.id === entry.variantId);
              if (!product || !variant) return null;

              return (
                <div
                  key={`${entry.productId}-${entry.variantId}`}
                  className="bg-[var(--brand-background)] rounded-2xl border border-[var(--brand-border)] p-3 flex gap-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate(`/product/${product.id}`);
                    }}
                    className="w-20 h-20 rounded-xl bg-white p-1.5 shrink-0 flex items-center justify-center border border-[var(--brand-border)]/70 cursor-pointer"
                  >
                    <img
                      src={variant.image}
                      alt={product.title}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsCartOpen(false);
                          navigate(`/product/${product.id}`);
                        }}
                        className="text-xs font-bold text-[var(--brand-text)] hover:text-[var(--brand-primary)] text-right line-clamp-2 leading-snug cursor-pointer"
                      >
                        <bdi>{product.title}</bdi>
                      </button>

                      <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[var(--brand-muted)]">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: variant.colorHex }}
                        />
                        <span className="truncate">{variant.label}</span>
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center rounded-xl border border-[var(--brand-border)] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(entry.productId, entry.variantId, entry.quantity + 1)
                          }
                          disabled={entry.quantity >= variant.stock}
                          aria-label="افزایش تعداد"
                          className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-[var(--brand-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold tabular-nums">
                          {toPersianDigits(entry.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(entry.productId, entry.variantId, entry.quantity - 1)
                          }
                          aria-label="کاهش تعداد"
                          className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-[var(--brand-primary)] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="text-left">
                          <bdi className="text-xs font-extrabold tabular-nums">
                            {formatPrice(variant.price)}
                          </bdi>
                          <span className="text-[10px] text-[var(--brand-muted)] mr-1">
                            تومان
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(entry.productId, entry.variantId)}
                          aria-label="حذف کالا از سبد"
                          className="w-7 h-7 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-[var(--brand-border)] bg-[var(--brand-surface)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--brand-muted)]">
                جمع مبلغ ({toPersianDigits(totalCartItems)} کالا)
              </span>
              <div>
                <bdi className="text-base font-extrabold text-[var(--brand-text)] tabular-nums">
                  {formatPrice(cartSubtotal)}
                </bdi>
                <span className="text-xs text-[var(--brand-muted)] mr-1">تومان</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  showToast('این پیش‌نمایش بدون درگاه پرداخت واقعی است.');
                }}
                className="flex-1 py-3 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                ثبت نمونه سفارش (پیشنمایش)
              </button>
              <button
                type="button"
                onClick={clearCart}
                className="px-3.5 py-3 rounded-xl border border-[var(--brand-border)] hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                پاک کردن
              </button>
            </div>
            <p className="text-[10px] text-[var(--brand-muted)] text-center">
              {BRAND.previewNotice}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
