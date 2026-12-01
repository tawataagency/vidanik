import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'pot'
  | 'utensils'
  | 'basket'
  | 'chef'
  | 'boxes'
  | 'coffee'
  | 'sparkles'
  | 'droplets';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-cookware',
    title: 'ست جهیزیه',
    icon: 'pot',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس قابلمه لعابی مدل لاجورد',
        caption: 'ترکیب رنگ آبی لاجوردی و دسته‌های استیل برای آشپزخانه‌ای زیبا و کاربردی.',
        accentLabel: 'پخت‌وپز روزمره',
        targetProductId: 'ziba-cookware-cobalt',
        gradientClass: 'from-[#08162e] via-[#0a3d86] to-[#0b1b36]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و تعداد پارچه در صفحه کالا',
        caption: 'در بخش جزئیات محصول می‌توانید نسخه ۶ پارچه یا ۱۰ پارچه و وضعیت موجودی را ببینید.',
        accentLabel: 'تنوع جهیزیه',
        targetProductId: 'ziba-cookware-cobalt',
        gradientClass: 'from-[#0b1b36] via-[#12284c] to-[#0a3d86]',
      },
    ],
  },
  {
    id: 'story-serving',
    title: 'ظروف پذیرایی',
    icon: 'utensils',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'سرویس چینی سفید حاشیه سرمه‌ای',
        caption: 'مناسب میز پذیرایی مهمانی و استفاده روزمره خانواده در ست‌های ۱۸ و ۳۰ پارچه.',
        accentLabel: 'میز پذیرایی',
        targetProductId: 'ziba-dinnerware-18pc',
        gradientClass: 'from-[#0c1b33] via-[#15366b] to-[#0b1b36]',
      },
    ],
  },
  {
    id: 'story-plasko',
    title: 'پلاسکو رنگی',
    icon: 'basket',
    slides: [
      {
        id: 'st-3-1',
        headline: 'آبکش، لگن و سبدهای یخچال',
        caption: 'مواد اولیه بدون BPA با تهویه مناسب برای نگهداری میوه و سبزیجات تازه.',
        accentLabel: 'پلاسکو کاربردی',
        targetProductId: 'ziba-plasko-colander',
        gradientClass: 'from-[#092136] via-[#0f4c5c] to-[#0b1b36]',
      },
    ],
  },
  {
    id: 'story-utensils',
    title: 'ابزار چوبی',
    icon: 'chef',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست ۷ تکه سیلیکون و چوب راش',
        caption: 'همراه با استند سرامیکی رومیزی برای محافظت از پوشش قابلمه‌های نچسب.',
        accentLabel: 'ابزار آشپزی',
        targetProductId: 'ziba-utensils-beech',
        gradientClass: 'from-[#0b1b36] via-[#163a70] to-[#091529]',
      },
    ],
  },
  {
    id: 'story-organizers',
    title: 'نظم کابینت',
    icon: 'boxes',
    slides: [
      {
        id: 'st-5-1',
        headline: 'بانکه‌های وکیوم شفاف چیدمانی',
        caption: 'نگهداری تمیز حبوبات، پاستا و غلات با درپوش واشر‌دار ضدنفوذ رطوبت.',
        accentLabel: 'نظم‌دهی منزل',
        targetProductId: 'ziba-pantry-8pc',
        gradientClass: 'from-[#081833] via-[#0e346b] to-[#0b1b36]',
      },
    ],
  },
  {
    id: 'story-tea',
    title: 'چای و دمنوش',
    icon: 'coffee',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست فلاسک دوجداره و قوری پیرکس',
        caption: 'همراهی همیشگی برای عصرانه خانوادگی و پذیرایی گرم از مهمانان.',
        accentLabel: 'سرو نوشیدنی',
        targetProductId: 'ziba-tea-flask',
        gradientClass: 'from-[#0b1b36] via-[#1d4682] to-[#0c1b33]',
      },
    ],
  },
  {
    id: 'story-spice',
    title: 'استند ادویه',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-7-1',
        headline: 'قفسه دوطبقه با بانکه‌های شیشه‌ای',
        caption: 'دسترسی سریع به ادویه‌های پرمصرف روی کانتر آشپزخانه.',
        accentLabel: 'چیدمان کانتر',
        targetProductId: 'ziba-spice-rack',
        gradientClass: 'from-[#091d36] via-[#123d6b] to-[#0b1b36]',
      },
    ],
  },
  {
    id: 'story-sink',
    title: 'کنار سینک',
    icon: 'droplets',
    slides: [
      {
        id: 'st-8-1',
        headline: 'آبچکان رومیزی دوطبقه کم‌جا',
        caption: 'مجهز به سینی جمع‌آوری آب و جاقاشقی جداگانه برای آشپزخانه‌های امروزی.',
        accentLabel: 'ملزومات منزل',
        targetProductId: 'ziba-dish-rack',
        gradientClass: 'from-[#081c30] via-[#0f6b5c] to-[#0b1b36]',
      },
    ],
  },
];
