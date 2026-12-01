const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatPrice(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  const formatted = rounded.toLocaleString('en-US');
  return toPersianDigits(formatted);
}

export function computeDiscountPercent(originalPrice: number, finalPrice: number): number {
  if (!originalPrice || originalPrice <= finalPrice) return 0;
  return Math.round(((originalPrice - finalPrice) / originalPrice) * 100);
}
