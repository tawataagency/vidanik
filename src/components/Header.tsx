import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Menu,
  User,
  Home,
  LayoutGrid,
  ChevronDown,
  Sparkles,
  Flame,
  BookOpen,
  HelpCircle,
  X,
} from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { toPersianDigits, formatPrice } from '../utils/format';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    totalCartItems,
    setIsCartOpen,
    setIsSearchOpen,
    setIsMobileMenuOpen,
    setIsPreviewInfoOpen,
    activeCategory,
    setActiveCategory,
    hasOpenOverlay,
  } = useStore();

  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isCatDropdownOpen, setIsCatDropdownOpen] = useState(false);
  const [keywordIdx, setKeywordIdx] = useState(0);

  const searchBoxRef = useRef<HTMLDivElement>(null);
  const catMenuRef = useRef<HTMLDivElement>(null);

  // Rotate suggested keyword only when user hasn't typed anything and no modal is open
  useEffect(() => {
    if (query.trim().length > 0 || hasOpenOverlay) return;
    const interval = window.setInterval(() => {
      setKeywordIdx((prev) => (prev + 1) % BRAND.searchKeywords.length);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [query, hasOpenOverlay]);

  // Close popovers on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setIsCatDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const matchedProducts = normalizedQuery
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(normalizedQuery) ||
          p.englishModel.toLowerCase().includes(normalizedQuery) ||
          p.categoryLabel.toLowerCase().includes(normalizedQuery) ||
          p.brandName.toLowerCase().includes(normalizedQuery)
      )
    : [];

  const goHomeAndScroll = (sectionId?: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      if (sectionId) {
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (catId: CategoryId) => {
    setActiveCategory(catId);
    setIsCatDropdownOpen(false);
    goHomeAndScroll('catalog-section');
  };

  const handleOpenProduct = (productId: string) => {
    setIsSearchFocused(false);
    setQuery('');
    navigate(`/product/${productId}`);
  };

  const isHomeActive = location.pathname === '/' && activeCategory === 'all';
  const isProductPage = location.pathname.startsWith('/product/');

  return (
    <>
      {/* Desktop Header */}
      <header className="hidden md:block relative z-30">
        <div className="bg-[var(--brand-dark)] text-white pb-6 pt-3.5 px-4 lg:px-8">
          <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-6">
            {/* Brand Zone (Right in RTL) */}
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                goHomeAndScroll();
              }}
              className="cursor-pointer focus-visible:outline-white rounded-xl py-1"
              aria-label={`${BRAND.persianName} - صفحه اصلی`}
            >
              <BrandLogo tone="light" />
            </button>

            {/* Local Search Bar (Center) */}
            <div ref={searchBoxRef} className="relative flex-1 max-w-2xl">
              <div className="relative flex items-center bg-[#EDEDEF] text-[var(--brand-text)] rounded-xl h-11 px-3.5 border border-transparent focus-within:border-[var(--brand-primary)] transition-colors">
                <Search className="w-5 h-5 text-slate-500 shrink-0 ml-2.5" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setIsSearchFocused(true);
                  }}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder=" "
                  aria-label="جستجوی محصولات آشپزخانه زیبا"
                  className="w-full bg-transparent text-sm text-[var(--brand-text)] placeholder:text-transparent focus:outline-none z-10"
                />
                {!query && (
                  <span
                    className="pointer-events-none absolute right-11 top-1/2 -translate-y-1/2 text-xs sm:text-sm text-slate-500 flex items-center gap-1.5"
                    aria-hidden="true"
                  >
                    <span>جستجو در</span>
                    <span className="font-semibold text-[var(--brand-primary)]">
                      {BRAND.searchKeywords[keywordIdx]}
                    </span>
                  </span>
                )}
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="پاک کردن متن جستجو"
                    className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer shrink-0 z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Instant Local Search Dropdown */}
              {isSearchFocused && (
                <div className="absolute top-[calc(100%+8px)] inset-x-0 bg-[var(--brand-surface)] text-[var(--brand-text)] rounded-2xl shadow-2xl border border-[var(--brand-border)] overflow-hidden z-50">
                  {!normalizedQuery ? (
                    <div className="p-4">
                      <p className="text-xs font-semibold text-[var(--brand-muted)] mb-2.5">
                        جستجوهای پیشنهادی
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {BRAND.searchKeywords.map((kw) => (
                          <button
                            key={kw}
                            type="button"
                            onClick={() => setQuery(kw)}
                            className="px-3 py-1.5 rounded-lg bg-[var(--brand-surface-alt)] hover:bg-[var(--brand-primary-soft)] hover:text-[var(--brand-primary)] text-xs font-medium transition-colors cursor-pointer"
                          >
                            {kw}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : matchedProducts.length === 0 ? (
                    <div className="p-6 text-center">
                      <p className="text-sm font-semibold text-[var(--brand-text)]">
                        محصولی مطابق با «{query}» پیدا نشد
                      </p>
                      <p className="text-xs text-[var(--brand-muted)] mt-1">
                        عبارت ساده‌تری مثل قابلمه، ظروف، پلاسکو یا نظم‌دهنده را امتحان کنید.
                      </p>
                    </div>
                  ) : (
                    <div className="max-h-80 overflow-y-auto divide-y divide-[var(--brand-border)]">
                      {matchedProducts.map((item) => {
                        const firstVar = item.variants[0];
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleOpenProduct(item.id)}
                            className="w-full flex items-center gap-3 p-3 hover:bg-[var(--brand-surface-alt)] transition-colors text-right cursor-pointer"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-12 h-12 rounded-xl object-contain bg-[#F5F6F8] p-1 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-[var(--brand-text)] truncate">
                                <bdi>{item.title}</bdi>
                              </p>
                              <p className="text-xs text-[var(--brand-muted)] mt-0.5">
                                {item.categoryLabel} · <bdi dir="ltr">{item.englishModel}</bdi>
                              </p>
                            </div>
                            <div className="text-left shrink-0">
                              <bdi className="text-sm font-bold text-[var(--brand-text)] tabular-nums">
                                {formatPrice(firstVar.price)}
                              </bdi>
                              <span className="text-[11px] text-[var(--brand-muted)] mr-1">
                                تومان
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Account/Preview & Cart Actions (Left in RTL) */}
            <div className="flex items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => setIsPreviewInfoOpen(true)}
                className="flex items-center gap-2.5 text-right hover:text-slate-200 transition-colors cursor-pointer"
              >
                <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] text-slate-400">پیشنمایش برند</span>
                  <span className="text-xs font-semibold whitespace-nowrap">راهنما و برندینگ</span>
                </span>
              </button>

              <div className="w-px h-7 bg-white/15" aria-hidden="true" />

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label={`باز کردن سبد خرید (${toPersianDigits(totalCartItems)} کالا)`}
                className="flex items-center gap-2.5 text-right hover:text-slate-200 transition-colors cursor-pointer"
              >
                <span className="relative w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[var(--brand-primary)] text-white text-[11px] font-bold flex items-center justify-center tabular-nums shadow">
                    {toPersianDigits(totalCartItems)}
                  </span>
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] text-slate-400">سبد خرید</span>
                  <span className="text-xs font-semibold whitespace-nowrap">
                    {totalCartItems === 0
                      ? 'خالی است'
                      : `${toPersianDigits(totalCartItems)} کالا`}
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Floating Overlapping Nav Bar */}
        <div className="max-w-[1380px] mx-auto px-4 lg:px-8 -mt-4">
          <nav
            aria-label="منوی اصلی فروشگاه"
            className="bg-[var(--brand-dark-elevated)] text-white rounded-2xl shadow-lg px-5 py-2.5 flex items-center justify-between gap-4 border border-white/10"
          >
            <div className="flex items-center gap-1 lg:gap-4 flex-wrap">
              {/* Categories Dropdown */}
              <div ref={catMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsCatDropdownOpen((v) => !v)}
                  aria-expanded={isCatDropdownOpen}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs lg:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4 text-[var(--brand-primary)]" />
                  <span>دسته‌بندی‌ها</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      isCatDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isCatDropdownOpen && (
                  <div className="absolute top-[calc(100%+10px)] right-0 w-64 bg-[var(--brand-surface)] text-[var(--brand-text)] rounded-2xl shadow-2xl border border-[var(--brand-border)] p-2 z-50">
                    {CATEGORIES.map((cat) => {
                      const active = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleSelectCategory(cat.id)}
                          className={`w-full text-right px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between cursor-pointer ${
                            active
                              ? 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] font-bold'
                              : 'hover:bg-[var(--brand-surface-alt)] text-[var(--brand-text)]'
                          }`}
                        >
                          <span>{cat.title}</span>
                          {active && <span className="text-[10px]">فعال</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => goHomeAndScroll('special-offers-section')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs lg:text-sm text-slate-200 hover:text-white hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-slate-400" />
                <span>پیشنهادهای ویژه</span>
              </button>

              <button
                type="button"
                onClick={() => goHomeAndScroll('bestsellers-section')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs lg:text-sm text-slate-200 hover:text-white hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5 text-slate-400" />
                <span>پرفروش‌ترین‌ها</span>
              </button>

              <button
                type="button"
                onClick={() => goHomeAndScroll('magazine-section')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs lg:text-sm text-slate-200 hover:text-white hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                <span>مجله {BRAND.shortPersianName}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsPreviewInfoOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs lg:text-sm text-slate-200 hover:text-white hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                <span>درباره پیش‌نمایش</span>
              </button>
            </div>

            <span className="hidden xl:inline-block text-xs text-slate-300 whitespace-nowrap shrink-0">
              {BRAND.slogan}
            </span>
          </nav>
        </div>
      </header>

      {/* Mobile Floating Top Pill Header (Homepage & non-PDP) */}
      {!isProductPage && (
        <header className="md:hidden sticky top-2 z-30 px-3 pt-1">
        <div className="relative h-14 bg-[var(--brand-dark)] text-white rounded-2xl shadow-lg px-3 flex items-center justify-between border border-white/10">
          {/* Right in RTL: Hamburger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="باز کردن منوی دسته‌بندی‌ها"
            className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* True Horizontal Center Logo */}
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              goHomeAndScroll();
            }}
            aria-label={`${BRAND.persianName} - بازگشت به خانه`}
            className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center cursor-pointer"
          >
            <BrandLogo tone="light" compact />
          </button>

          {/* Left in RTL: Quick Search */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="جستجوی محلی محصولات"
            className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </header>
      )}

      {/* Mobile Bottom Fixed Navigation Pill (Homepage & non-PDP) */}
      {!isProductPage && (
        <nav
          aria-label="ناوبری پایین موبایل"
          className="md:hidden fixed bottom-3 inset-x-3 z-40 mx-auto max-w-md"
        >
        <div className="h-16 bg-[var(--brand-dark)]/95 backdrop-blur-md text-white rounded-2xl shadow-2xl border border-white/10 px-2 flex items-center justify-around">
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              goHomeAndScroll();
            }}
            aria-label="خانه"
            className={`flex flex-col items-center justify-center gap-0.5 w-12 h-11 rounded-xl transition-colors cursor-pointer ${
              isHomeActive ? 'text-[var(--brand-primary)]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px]">خانه</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="جستجو"
            className="flex flex-col items-center justify-center gap-0.5 w-12 h-11 rounded-xl text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
            <span className="text-[10px]">جستجو</span>
          </button>

          {/* Centered Prominent Cart Button with Attached Badge */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`سبد خرید (${toPersianDigits(totalCartItems)} کالا)`}
            className="relative w-12 h-12 rounded-full bg-white/15 hover:bg-white/20 text-white flex items-center justify-center shadow-inner transition-colors cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[var(--brand-primary)] text-white text-[11px] font-bold flex items-center justify-center tabular-nums shadow">
              {toPersianDigits(totalCartItems)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="دسته‌ها"
            className="flex flex-col items-center justify-center gap-0.5 w-12 h-11 rounded-xl text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <LayoutGrid className="w-5 h-5" />
            <span className="text-[10px]">دسته‌ها</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPreviewInfoOpen(true)}
            aria-label="پیشنمایش"
            className="flex flex-col items-center justify-center gap-0.5 w-12 h-11 rounded-xl text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <User className="w-5 h-5" />
            <span className="text-[10px]">برند</span>
          </button>
        </div>
      </nav>
      )}
    </>
  );
}
