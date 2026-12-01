import type { CategoryId } from './categories';

import heroKitchenImg from '../assets/images/hero_kitchen_collection_1796138598859.jpg';
import cookwareImg from '../assets/images/product_cast_cookware_1796138598937.jpg';
import servingDinnerwareImg from '../assets/images/product_serving_dinnerware_1796138599666.jpg';
import cookingUtensilsImg from '../assets/images/product_cooking_utensils_1796138599328.jpg';
import pantryOrganizersImg from '../assets/images/product_pantry_organizers_1796138601128.jpg';
import plaskoBasketImg from '../assets/images/product_plasko_basket_set_1796138602013.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface KitchenCollectionCard {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-kitchen-home',
    eyebrow: 'آشپزخانه زیبا (نوروزی) · ویژه منزل و جهیزیه',
    title: 'لوازم آشپزخانه به سبک خانه‌ای زیباتر',
    subtitle:
      'مجموعه منتخب ظروف پذیرایی چینی، سرویس پخت‌وپز لعاب‌دار و نظم‌دهنده‌های کاربردی با قیمت مناسب',
    ctaLabel: 'مشاهده سرویس پخت‌وپز',
    targetProductId: 'ziba-cookware-cobalt',
    image: heroKitchenImg,
    gradientBg: 'from-[#08162e] via-[#0b2550] to-[#0a3d86]',
  },
  {
    id: 'slide-serving',
    eyebrow: 'چیدمان شکیل میز مهمانی',
    title: 'ظروف پذیرایی چینی لبه‌سرمه‌ای',
    subtitle:
      'سرویس ۱۸ و ۳۰ پارچه با لعاب براق و طراحی ساده برای دورهمی‌های خانوادگی و جهیزیه عروس',
    ctaLabel: 'بررسی سرویس پذیرایی',
    targetProductId: 'ziba-dinnerware-18pc',
    image: servingDinnerwareImg,
    gradientBg: 'from-[#0b1b36] via-[#12284c] to-[#1d4682]',
  },
  {
    id: 'slide-organizers',
    eyebrow: 'آرامش و نظم در کابینت و یخچال',
    title: 'بانکه‌های وکیوم و سبدهای پلاسکو',
    subtitle:
      'تفکیک حبوبات، ادویه، میوه و سبزیجات با ظروف شفاف قفل‌دار و سبدهای تهویه‌دار',
    ctaLabel: 'مشاهده نظم‌دهنده‌ها',
    targetCategory: 'organizers',
    image: pantryOrganizersImg,
    gradientBg: 'from-[#081b2e] via-[#0f3b4c] to-[#0a3d86]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-cookware',
    tag: 'پخت‌وپز روزمره',
    title: 'قابلمه و تابه لعابی',
    subtitle: 'پوشش نچسب و شست‌وشوی آسان',
    categoryId: 'cookware',
    image: cookwareImg,
    surfaceGradient: 'from-[#081833] via-[#0a2d66] to-[#0a3d86]',
  },
  {
    id: 'quad-serving',
    tag: 'سرو و مهمانی',
    title: 'ظروف پذیرایی چینی',
    subtitle: 'مناسب خانواده و جهیزیه',
    categoryId: 'serving',
    image: servingDinnerwareImg,
    surfaceGradient: 'from-[#0b1f3a] via-[#133566] to-[#1c4b8f]',
  },
  {
    id: 'quad-plasko',
    tag: 'کاربردی و سبک',
    title: 'محصولات پلاسکو',
    subtitle: 'آبکش، لگن و سبدهای بدون BPA',
    categoryId: 'plasko',
    image: plaskoBasketImg,
    surfaceGradient: 'from-[#0a2438] via-[#0e425e] to-[#0f6b5c]',
  },
  {
    id: 'quad-organizers',
    tag: 'چیدمان آشپزخانه',
    title: 'بانکه و نظم‌دهنده',
    subtitle: 'مرتب‌سازی کابینت و یخچال',
    categoryId: 'organizers',
    image: pantryOrganizersImg,
    surfaceGradient: 'from-[#0b1b36] via-[#162d54] to-[#0a3d86]',
  },
];

export const KITCHEN_COLLECTIONS_ROW_1: KitchenCollectionCard[] = [
  { id: 'kc-1', name: 'سرویس پخت‌وپز', subtitle: 'قابلمه و تابه سرامیکی' },
  { id: 'kc-2', name: 'ظروف پذیرایی', subtitle: 'چینی ۶ و ۱۲ نفره' },
  { id: 'kc-3', name: 'محصولات پلاسکو', subtitle: 'آبکش، لگن و سبد میوه' },
  { id: 'kc-4', name: 'ست جهیزیه', subtitle: 'چیدمان هماهنگ زوج‌های جوان' },
  { id: 'kc-5', name: 'نظم‌دهنده یخچال', subtitle: 'سبدهای تفکیک تهویه‌دار' },
  { id: 'kc-6', name: 'بانکه وکیوم', subtitle: 'نگهداری حبوبات و پاستا' },
];

export const KITCHEN_COLLECTIONS_ROW_2: KitchenCollectionCard[] = [
  { id: 'kc-7', name: 'ابزار چوب راش', subtitle: 'کفگیر، ملاقه و لیسک نسوز' },
  { id: 'kc-8', name: 'تخته برش بامبو', subtitle: 'همراه ست چاقوی آشپزخانه' },
  { id: 'kc-9', name: 'استند ادویه', subtitle: 'بانکه شیشه‌ای درچوبی' },
  { id: 'kc-10', name: 'چای و دمنوش', subtitle: 'فلاسک دوجداره و قوری پیرکس' },
  { id: 'kc-11', name: 'آبچکان کنار سینک', subtitle: 'طراحی دوطبقه کم‌جا' },
  { id: 'kc-12', name: 'ظروف پیک‌نیک', subtitle: 'لانچ‌باکس واشر‌دار' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-utensils',
    title: 'ابزار آشپزی و آماده‌سازی غذا',
    subtitle: 'ست‌های سیلیکونی دسته چوب راش، چاقو و تخته بامبو',
    categoryId: 'utensils',
    image: cookingUtensilsImg,
  },
  {
    id: 'spot-plasko',
    title: 'محصولات پلاسکو و نظم‌دهی روزمره',
    subtitle: 'ست آبکش و لگن، سبدهای یخچال و ظروف غذای دردار',
    categoryId: 'plasko',
    image: plaskoBasketImg,
  },
];
