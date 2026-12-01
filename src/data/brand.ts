export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  shortPersianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'ziba-kitchen',
  persianName: 'آشپزخانه زیبا (نوروزی)',
  shortPersianName: 'آشپزخانه زیبا',
  latinName: 'VIDA NIK',
  domainTitle: 'لوازم آشپزخانه، ظروف پذیرایی، پلاسکو و نظم‌دهنده',
  slogan: 'خانه‌ای زیباتر، کیفیت بالا، قیمت مناسب',
  description:
    'پیش‌نمایش فروشگاه اینترنتی آشپزخانه زیبا (نوروزی) برای عرضه لوازم آشپزخانه، ظروف پذیرایی، محصولات پلاسکو، ابزار آشپزی و نظم‌دهنده‌های کاربردی منزل؛ مناسب خانواده‌ها، زوج‌های جوان و خریداران جهیزیه.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و مشخصات درج‌شده نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/748623790_18543043711072688_4095333454290614891_n_ee24ffd9.jpg`,
  palette: {
    primary: '#0a3d86',
    primaryHover: '#072e66',
    primarySoft: 'rgba(10, 61, 134, 0.1)',
    secondary: '#0f6b5c',
    background: '#f6f8fb',
    surface: '#ffffff',
    surfaceAlt: '#edf2f8',
    text: '#0c1b33',
    muted: '#52647d',
    border: '#dce4f0',
    dark: '#0b1b36',
    darkElevated: '#12284c',
  },
  searchKeywords: [
    'سرویس قابلمه',
    'ظروف پذیرایی',
    'سبد پلاسکو',
    'ست کفگیر چوبی',
    'نظم‌دهنده یخچال',
    'استند ادویه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
