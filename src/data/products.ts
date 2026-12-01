import type { CategoryId } from './categories';

import cookwareImg from '../assets/images/product_cast_cookware_1796138598937.jpg';
import servingDinnerwareImg from '../assets/images/product_serving_dinnerware_1796138599666.jpg';
import cookingUtensilsImg from '../assets/images/product_cooking_utensils_1796138599328.jpg';
import pantryOrganizersImg from '../assets/images/product_pantry_organizers_1796138601128.jpg';
import plaskoBasketImg from '../assets/images/product_plasko_basket_set_1796138602013.jpg';
import teaFlaskSvg from '../assets/images/product_tea_flask_set.svg';
import knifeBoardSvg from '../assets/images/product_knife_board_set.svg';
import spiceRackSvg from '../assets/images/product_spice_rack.svg';
import dishRackSvg from '../assets/images/product_dish_rack.svg';
import thermosLunchboxSvg from '../assets/images/product_thermos_lunchbox.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const DEFAULT_FEATURED_PRODUCT_ID = 'ziba-cookware-cobalt';

export const PRODUCTS: Product[] = [
  {
    id: 'ziba-cookware-cobalt',
    title: 'سرویس قابلمه و تابه لعابی سرامیکی ۶ پارچه مدل لاجورد',
    englishModel: 'VIDA NIK Ceramic Cookware Set',
    brandName: 'آشپزخانه زیبا',
    categoryId: 'cookware',
    categoryLabel: 'قابلمه و پخت‌وپز',
    image: cookwareImg,
    gallery: [cookwareImg, cookingUtensilsImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'منتخب جهیزیه',
    bestSellerRank: 1,
    shortDescription:
      'سرویس پخت‌وپز با پوشش نچسب سرامیکی، دستگیره‌های استیل مقاوم در برابر حرارت و پخش یکنواخت گرما.',
    fullDescription:
      'این محصول نمونه برای نمایش انتخاب رنگ و تعداد پارچه سرویس‌های پخت‌وپز در فروشگاه آشپزخانه زیبا (نوروزی) طراحی شده است. پوشش داخلی صاف، شست‌وشوی آسان و طراحی هماهنگ با آشپزخانه مدرن از ویژگی‌های نمونه این مدل است.',
    variants: [
      {
        id: 'cookware-cobalt-6pc',
        label: 'آبی لاجوردی · سرویس ۶ پارچه',
        colorName: 'آبی لاجوردی',
        colorHex: '#0a3d86',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۶ پارچه (۲ قابلمه + ۱ تابه)',
        price: 5850000,
        originalPrice: 6400000,
        stock: 8,
        image: cookwareImg,
      },
      {
        id: 'cookware-slate-6pc',
        label: 'خاکستری سنگی · سرویس ۶ پارچه',
        colorName: 'خاکستری سنگی',
        colorHex: '#475569',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۶ پارچه (۲ قابلمه + ۱ تابه)',
        price: 5750000,
        originalPrice: 6400000,
        stock: 5,
        image: cookwareImg,
      },
      {
        id: 'cookware-cobalt-10pc',
        label: 'آبی لاجوردی · سرویس ۱۰ پارچه جهیزیه',
        colorName: 'آبی لاجوردی',
        colorHex: '#1e3a8a',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۰ پارچه کامل جهیزیه',
        price: 8900000,
        stock: 0,
        image: cookwareImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه و پوشش', value: 'آلیاژ ضخیم با پوشش لعاب سرامیکی (نمونه)' },
      { label: 'سایز قابلمه‌ها', value: 'قطر ۲۰ و ۲۴ سانتی‌متر همراه تابه ۲۶ سانتی‌متر' },
      { label: 'جنس دستگیره و درپوش', value: 'استیل ضدزنگ پرچ‌شده با قپه فلزی' },
      { label: 'نوع اجاق سازگار', value: 'گازی، برقی و سرامیکی' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی دستی با ابر نرم یا ماشین ظرفشویی' },
    ],
    faqs: [
      {
        question: 'آیا قاشق فلزی به پوشش این سرویس آسیب می‌زند؟',
        answer: 'برای حفظ دوام پوشش داخلی، استفاده از ابزارهای چوبی یا سیلیکونی در پخت‌وپز روزمره توصیه می‌شود.',
      },
      {
        question: 'تفاوت سرویس ۶ پارچه و ۱۰ پارچه در چیست؟',
        answer: 'در نسخه ۱۰ پارچه نمونه، علاوه بر قابلمه ۲۰ و ۲۴، قابلمه ۲۸ سانتی‌متری و شیرجوش نیز قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'ziba-dinnerware-18pc',
    title: 'سرویس غذاخوری و پذیرایی چینی لبه‌سرمه‌ای مدل صدف',
    englishModel: 'VIDA NIK Porcelain Dinnerware',
    brandName: 'آشپزخانه زیبا',
    categoryId: 'serving',
    categoryLabel: 'ظروف پذیرایی و سرو',
    image: servingDinnerwareImg,
    gallery: [servingDinnerwareImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 2,
    shortDescription:
      'سرویس چینی سفید لعاب براق با حاشیه سرمه‌ای ظریف شامل بشقاب پلوخوری، خورشت‌خوری، کاسه و دیس بیضی.',
    fullDescription:
      'چیدمان میز پذیرایی با ظروف چینی ساده و خط دور سرمه‌ای، جلوه‌ای آرام و مرتب به مهمانی‌ها و استفاده روزمره خانواده می‌دهد. این محصول نمونه در دو نسخه ۶ نفره و ۱۲ نفره تعریف شده است.',
    variants: [
      {
        id: 'dinner-navy-18pc',
        label: 'سفید حاشیه سرمه‌ای · ۱۸ پارچه (۶ نفره)',
        colorName: 'سفید و سرمه‌ای',
        colorHex: '#0f2d5e',
        optionGroupLabel: 'ظرفیت سرویس',
        optionValue: '۱۸ پارچه · ۶ نفره',
        price: 4250000,
        originalPrice: 4800000,
        stock: 10,
        image: servingDinnerwareImg,
      },
      {
        id: 'dinner-navy-30pc',
        label: 'سفید حاشیه سرمه‌ای · ۳۰ پارچه مهمانی',
        colorName: 'سفید و سرمه‌ای',
        colorHex: '#1e3a8a',
        optionGroupLabel: 'ظرفیت سرویس',
        optionValue: '۳۰ پارچه · ۱۲ نفره با دیس',
        price: 7450000,
        stock: 4,
        image: servingDinnerwareImg,
      },
    ],
    specs: [
      { label: 'جنس ظروف', value: 'چینی سفید لعاب براق مقاوم در برابر خط‌وخش قاشق (نمونه)' },
      { label: 'اقلام سرویس ۶ نفره', value: '۶ پلوخوری، ۶ خورشت‌خوری، ۶ کاسه و ۱ دیس بیضی' },
      { label: 'قابلیت مایکروویو', value: 'بله، فاقد نوار فلزی برای گرم‌کردن ایمن غذا' },
      { label: 'شست‌وشو', value: 'قابل شست‌وشو در ماشین ظرفشویی' },
    ],
    faqs: [
      {
        question: 'آیا رنگ حاشیه لبه‌ها در ماشین ظرفشویی کمرنگ می‌شود؟',
        answer: 'در طراحی نمونه لعاب زیرین، خط حاشیه زیر لایه محافظ شیشه‌ای قرار دارد تا در شست‌وشوی معمول ثابت بماند.',
      },
    ],
  },
  {
    id: 'ziba-utensils-beech',
    title: 'ست ابزار آشپزی ۷ تکه سیلیکونی دسته چوب راش با استند سرامیکی',
    englishModel: 'VIDA NIK Kitchen Utensils 7pc',
    brandName: 'آشپزخانه زیبا',
    categoryId: 'utensils',
    categoryLabel: 'ابزار و ملزومات آشپزی',
    image: cookingUtensilsImg,
    gallery: [cookingUtensilsImg, cookwareImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کفگیر، ملاقه، صافی، لیسک و هم‌زن با سری سیلیکون نسوز و دسته چوب طبیعی همراه ظرف نگهدارنده رومیزی.',
    fullDescription:
      'یک مجموعه کامل و خوش‌دست برای کنار اجاق گاز که از خط‌افتادن قابلمه‌های نچسب جلوگیری می‌کند و تمام ابزارهای پرمصرف آشپزی را در یک استند سرامیکی مرتب نگه می‌دارد.',
    variants: [
      {
        id: 'utensils-navy-7pc',
        label: 'سرمه‌ای و چوب راش · ۷ تکه با استند',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#152e59',
        optionGroupLabel: 'بسته ابزار',
        optionValue: '۷ تکه + استند سرامیکی',
        price: 1650000,
        originalPrice: 1920000,
        stock: 15,
        image: cookingUtensilsImg,
      },
      {
        id: 'utensils-sage-7pc',
        label: 'سبز سدری و چوب راش · ۷ تکه با استند',
        colorName: 'سبز سدری',
        colorHex: '#0f6b5c',
        optionGroupLabel: 'بسته ابزار',
        optionValue: '۷ تکه + استند سرامیکی',
        price: 1650000,
        stock: 7,
        image: cookingUtensilsImg,
      },
    ],
    specs: [
      { label: 'جنس سری ابزار', value: 'سیلیکون گرید غذایی مقاوم تا دمای ۲۳۰ درجه (نمونه)' },
      { label: 'جنس دسته', value: 'چوب راش طبیعی پرداخت‌شده' },
      { label: 'ظرف نگهدارنده', value: 'استند سرامیکی سفید با وزن متعادل' },
      { label: 'نگهداری', value: 'شست‌وشوی دستی سریع برای حفظ کیفیت دسته چوبی' },
    ],
    faqs: [
      {
        question: 'آیا دسته‌های چوبی قابل شست‌وشو در ماشین ظرفشویی هستند؟',
        answer: 'برای جلوگیری از تغییر رنگ یا ترک چوب طبیعی، شست‌وشوی دستی با آب ولرم و خشک‌کردن سریع توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'ziba-pantry-8pc',
    title: 'ست ۸ عددی بانکه و نظم‌دهنده وکیوم حبوبات و پاستا',
    englishModel: 'VIDA NIK Modular Pantry Set',
    brandName: 'آشپزخانه زیبا',
    categoryId: 'organizers',
    categoryLabel: 'نظم‌دهنده کابینت و یخچال',
    image: pantryOrganizersImg,
    gallery: [pantryOrganizersImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ظروف شفاف ماژولار با قابلیت چیدمان روی هم و درپوش قفل‌دار ضدنفوذ رطوبت برای حبوبات، غلات و ادویه.',
    fullDescription:
      'بانکه‌های شفاف چیدمانی به شما کمک می‌کنند فضای داخل کابینت و قفسه آشپزخانه را به‌صورت منظم تفکیک کنید و موجودی حبوبات و ماکارونی را در یک نگاه ببینید.',
    variants: [
      {
        id: 'pantry-navy-8pc',
        label: 'درپوش سرمه‌ای · ست ۸ عددی ترکیبی',
        colorName: 'سرمه‌ای و شفاف',
        colorHex: '#0a3d86',
        optionGroupLabel: 'چیدمان ست',
        optionValue: '۸ عددی (۵۰۰ تا ۲۴۰۰ میلی‌لیتر)',
        price: 2180000,
        originalPrice: 2550000,
        stock: 14,
        image: pantryOrganizersImg,
      },
      {
        id: 'pantry-white-8pc',
        label: 'درپوش سفید · ست ۸ عددی ترکیبی',
        colorName: 'سفید و شفاف',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'چیدمان ست',
        optionValue: '۸ عددی (۵۰۰ تا ۲۴۰۰ میلی‌لیتر)',
        price: 2180000,
        stock: 9,
        image: pantryOrganizersImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'پلیمر شفاف گرید غذایی فاقد BPA (نمونه)' },
      { label: 'مکانیزم درپوش', value: 'گیره قفل‌شونده با واشر سیلیکونی هوابند' },
      { label: 'حجم‌ها', value: '۲ ظرف ۲۴۰۰ سی‌سی، ۴ ظرف ۱۲۰۰ سی‌سی، ۲ ظرف ۵۰۰ سی‌سی' },
      { label: 'طراحی بدنه', value: 'لبه فرورفته روی درپوش برای چیدمان پایدار' },
    ],
    faqs: [
      {
        question: 'آیا ظرف بزرگ‌تر برای اسپاگتی بلند مناسب است؟',
        answer: 'بله، مخزن ۲۴۰۰ میلی‌لیتری با طول ۳۰ سانتی‌متر برای نگهداری اسپاگتی و ماکارونی بدون شکستن طراحی شده است.',
      },
    ],
  },
  {
    id: 'ziba-plasko-colander',
    title: 'ست آبکش و لگن دوتایی به همراه سبدهای نظم‌دهنده یخچال پلاسکو',
    englishModel: 'VIDA NIK Plasko Wash & Fridge Set',
    brandName: 'آشپزخانه زیبا',
    categoryId: 'plasko',
    categoryLabel: 'محصولات پلاسکو',
    image: plaskoBasketImg,
    gallery: [plaskoBasketImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'مجموعه کاربردی پلاسکو شامل آبکش و کاسه شست‌وشوی میوه به همراه ۴ سبد دسته‌دار شیاردار برای یخچال و کابینت.',
    fullDescription:
      'محصولی سبک، مقاوم و بسیار پرکاربرد برای شست‌وشوی سبزیجات و مرتب‌سازی کشوهای یخچال؛ ساخته شده از مواد اولیه بهداشتی بدون بو و با لبه‌های خوش‌دست.',
    variants: [
      {
        id: 'plasko-slate-6pc',
        label: 'آبی یخی و سفید · ست ۶ تکه کامل',
        colorName: 'آبی یخی و سفید',
        colorHex: '#6488b4',
        optionGroupLabel: 'محتویات بسته',
        optionValue: 'آبکش و لگن + ۴ سبد یخچال',
        price: 1120000,
        originalPrice: 1350000,
        stock: 22,
        image: plaskoBasketImg,
      },
      {
        id: 'plasko-white-6pc',
        label: 'سفید یکدست · ست ۶ تکه کامل',
        colorName: 'سفید یکدست',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'محتویات بسته',
        optionValue: 'آبکش و لگن + ۴ سبد یخچال',
        price: 1090000,
        stock: 11,
        image: plaskoBasketImg,
      },
    ],
    specs: [
      { label: 'جنس محصول', value: 'پلاستیک فشرده گرید غذایی BPA-Free (نمونه)' },
      { label: 'اقلام آبکشی', value: '۱ لگن بزرگ ۴ لیتری + ۱ آبکش مشبک هم‌سایز' },
      { label: 'سبدهای نظم‌دهنده', value: '۴ عدد سبد تهویه‌دار با درپوش یا دسته تاشو' },
      { label: 'کاربرد', value: 'شست‌وشوی میوه و سبزی، نگهداری داخل یخچال و فریزر' },
    ],
    faqs: [
      {
        question: 'آیا سبدها برای نگهداری میوه در یخچال تهویه هوا دارند؟',
        answer: 'بله، شیارهای کناری و پایه‌های کوچک کف سبد باعث گردش هوا و جلوگیری از جمع‌شدن رطوبت می‌شوند.',
      },
    ],
  },
  {
    id: 'ziba-tea-flask',
    title: 'ست فلاسک دوجداره ۱.۲ لیتری و قوری دمنوش پیرکس',
    englishModel: 'VIDA NIK Tea & Infusion Set',
    brandName: 'آشپزخانه زیبا',
    categoryId: 'cookware',
    categoryLabel: 'قابلمه و پخت‌وپز',
    image: teaFlaskSvg,
    gallery: [teaFlaskSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'فلاسک استیل دوجداره با بدنه آبی مات و قوری شیشه‌ای دارای صافی استیل برای دم‌آوری چای و دمنوش.',
    fullDescription:
      'ترکیبی کاربردی برای میز پذیرایی و استفاده روزمره خانواده؛ فلاسک دوجداره دمای آب جوش یا چای را برای چند ساعت حفظ می‌کند و قوری پیرکس برای دم‌آوری دمنوش‌های گیاهی مناسب است.',
    variants: [
      {
        id: 'tea-cobalt-1200',
        label: 'آبی لاجوردی · ۱.۲ لیتر همراه قوری',
        colorName: 'آبی لاجوردی',
        colorHex: '#0a3d86',
        optionGroupLabel: 'ظرفیت فلاسک',
        optionValue: '۱.۲ لیتر + قوری ۶۰۰ میلی‌لیتر',
        price: 1890000,
        originalPrice: 2150000,
        stock: 9,
        image: teaFlaskSvg,
      },
      {
        id: 'tea-navy-1500',
        label: 'سرمه‌ای تیره · ۱.۵ لیتر همراه قوری',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#0f172a',
        optionGroupLabel: 'ظرفیت فلاسک',
        optionValue: '۱.۵ لیتر + قوری ۸۰۰ میلی‌لیتر',
        price: 2190000,
        stock: 6,
        image: teaFlaskSvg,
      },
    ],
    specs: [
      { label: 'جنس محفظه فلاسک', value: 'دوجداره وکیوم استیل ۳۰۴ (نمونه)' },
      { label: 'جنس قوری', value: 'شیشه مقاوم در برابر شوک حرارتی با صافی استیل' },
      { label: 'نگهداری دما', value: 'حفظ گرما تا ۸ ساعت در دمای محیط (نمونه)' },
    ],
    faqs: [
      {
        question: 'آیا قوری پیرکس روی شعله‌پخش‌کن قابل استفاده است؟',
        answer: 'در طراحی نمونه شیشه بوروسیلیکات، استفاده روی شعله بسیار ملایم همراه شعله‌پخش‌کن امکان‌پذیر است.',
      },
    ],
  },
  {
    id: 'ziba-knife-board',
    title: 'ست چاقوی سرآشپز ۳ عددی با پایه و تخته برش بامبو',
    englishModel: 'VIDA NIK Prep Knife & Bamboo Set',
    brandName: 'آشپزخانه زیبا',
    categoryId: 'utensils',
    categoryLabel: 'ابزار و ملزومات آشپزی',
    image: knifeBoardSvg,
    gallery: [knifeBoardSvg],
    hasVariants: false,
    bestSellerRank: 7,
    shortDescription:
      'تخته برش ضخیم چوب بامبو همراه با ۳ چاقوی کاربردی استیل ضدزنگ و استند رومیزی جمع‌وجور.',
    fullDescription:
      'این مجموعه برای آماده‌سازی سریع سبزیجات، گوشت و نان روی کانتر آشپزخانه طراحی شده است. تخته بامبو رطوبت کمی جذب می‌کند و به تیغه چاقوها آسیب نمی‌زند.',
    variants: [
      {
        id: 'knife-board-std',
        label: 'پایه سرمه‌ای و بامبو طبیعی',
        colorName: 'سرمه‌ای و بامبو',
        colorHex: '#0a3d86',
        optionGroupLabel: 'اقلام مجموعه',
        optionValue: 'تخته بامبو + ۳ چاقو + پایه',
        price: 1480000,
        originalPrice: 1750000,
        stock: 13,
        image: knifeBoardSvg,
      },
    ],
    specs: [
      { label: 'جنس تخته برش', value: 'چوب بامبوی فشرده ضدآب (ابعاد ۳۴×۲۴ سانتی‌متر)' },
      { label: 'تیغه چاقوها', value: 'استیل ضدزنگ شامل سرآشپز، سانتوکو و پوست‌کن' },
      { label: 'نگهداری تخته', value: 'شست‌وشوی دستی و چرب‌کردن دوره‌ای با روغن خوراکی' },
    ],
    faqs: [
      {
        question: 'آیا تخته بامبو در ماشین ظرفشویی قرار می‌گیرد؟',
        answer: 'خیر، بخار و دمای بالای ماشین ظرفشویی باعث تاب‌برداشتن چوب بامبو می‌شود؛ با دستمال مرطوب یا ابر بشویید.',
      },
    ],
  },
  {
    id: 'ziba-spice-rack',
    title: 'استند ادویه دوطبقه رومیزی به همراه ۷ بانکه شیشه‌ای درچوبی',
    englishModel: 'VIDA NIK 2-Tier Spice Rack',
    brandName: 'آشپزخانه زیبا',
    categoryId: 'organizers',
    categoryLabel: 'نظم‌دهنده کابینت و یخچال',
    image: spiceRackSvg,
    gallery: [spiceRackSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'قفسه دوطبقه فلزی و چوبی با ۴ ظرف ادویه درچوبی و ۳ بانکه بلند حبوبات یا چای و قهوه.',
    fullDescription:
      'راه‌حلی جمع‌وجور برای مرتب‌کردن ادویه‌جات پرمصرف کنار اجاق گاز یا روی اپن آشپزخانه؛ بانکه‌های شیشه‌ای شفاف طعم و عطر ادویه را بهتر حفظ می‌کنند.',
    variants: [
      {
        id: 'spice-rack-std',
        label: 'سرمه‌ای و چوب طبیعی · ۷ ظرف شیشه‌ای',
        colorName: 'سرمه‌ای و چوب',
        colorHex: '#1e3a8a',
        optionGroupLabel: 'ظرفیت استند',
        optionValue: '۲ طبقه · ۷ بانکه شیشه‌ای',
        price: 1390000,
        stock: 16,
        image: spiceRackSvg,
      },
    ],
    specs: [
      { label: 'جنس استند', value: 'فریم فلزی رنگ کوره‌ای + طبقات چوبی' },
      { label: 'جنس بانکه‌ها', value: 'شیشه شفاف همراه درپوش واشر‌دار' },
      { label: 'ابعاد تقریبی', value: 'عرض ۳۲ × عمق ۱۴ × ارتفاع ۲۸ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا بانکه‌ها به‌صورت جداگانه هم قابل شست‌وشو هستند؟',
        answer: 'بله، تمام ظروف شیشه‌ای بدون درپوش چوبی در ماشین ظرفشویی قابل شست‌وشو هستند.',
      },
    ],
  },
  {
    id: 'ziba-dish-rack',
    title: 'آبچکان رومیزی دوطبقه کنار سینک با سینی آبریز و جاقاشقی',
    englishModel: 'VIDA NIK 2-Tier Dish Rack',
    brandName: 'آشپزخانه زیبا',
    categoryId: 'organizers',
    categoryLabel: 'نظم‌دهنده کابینت و یخچال',
    image: dishRackSvg,
    gallery: [dishRackSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'آبچکان جمع‌وجور دوطبقه با سینی جمع‌آوری آب و جاقاشقی کناری، مناسب آشپزخانه‌های کوچک و مدرن.',
    fullDescription:
      'ظرفیت مناسب برای خشک‌کردن بشقاب، کاسه، لیوان و قاشق‌چنگال بدون اشغال فضای زیاد روی صفحه کابینت؛ سینی زیرین از خیس‌شدن سطح جلوگیری می‌کند.',
    variants: [
      {
        id: 'dish-rack-cobalt',
        label: 'مشکی و آبی لاجوردی · دوطبقه',
        colorName: 'مشکی و آبی لاجوردی',
        colorHex: '#0a3d86',
        optionGroupLabel: 'مدل و اندازه',
        optionValue: 'دوطبقه ۴۲×۲۸ سانتی‌متر',
        price: 1740000,
        originalPrice: 1990000,
        stock: 7,
        image: dishRackSvg,
      },
      {
        id: 'dish-rack-slate',
        label: 'طوسی و سفید · یک‌طبقه کم‌جا',
        colorName: 'طوسی و سفید',
        colorHex: '#64748b',
        optionGroupLabel: 'مدل و اندازه',
        optionValue: 'یک‌طبقه ۳۸×۲۵ سانتی‌متر',
        price: 1290000,
        stock: 11,
        image: dishRackSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'فلز با پوشش ضدزنگ و سینی پلیمری مقاوم (نمونه)' },
      { label: 'بخش‌های مجزا', value: 'جای بشقاب، طبقه لیوان و کاسه + سبد قاشق و چنگال' },
      { label: 'سینی تخلیه', value: 'سینی قابل جداسازی برای شست‌وشوی سریع' },
    ],
    faqs: [],
  },
  {
    id: 'ziba-picnic-lunchbox',
    title: 'ست ظرف غذای دوطبقه واشر‌دار پلاسکو مناسب منزل و پیک‌نیک',
    englishModel: 'VIDA NIK LockBox 2-Tier',
    brandName: 'آشپزخانه زیبا',
    categoryId: 'plasko',
    categoryLabel: 'محصولات پلاسکو',
    image: thermosLunchboxSvg,
    gallery: [thermosLunchboxSvg],
    hasVariants: false,
    shortDescription:
      'ظرف غذای دوطبقه با قفل ایمن جانبی، دسته تاشو و واشر سیلیکونی ضدنشت برای محل کار، سفر و پیک‌نیک.',
    fullDescription:
      'طراحی سبک و مقاوم برای جابه‌جایی غذای خانگی یا نگهداری مواد غذایی پخته در یخچال بدون انتقال بو.',
    variants: [
      {
        id: 'lunchbox-2tier',
        label: 'آبی لاجوردی و سبز سدری · دوطبقه',
        colorName: 'آبی و سبز سدری',
        colorHex: '#0f6b5c',
        optionGroupLabel: 'ظرفیت کل',
        optionValue: '۱.۶ لیتر (دوطبقه مجزا)',
        price: 680000,
        stock: 24,
        image: thermosLunchboxSvg,
      },
    ],
    specs: [
      { label: 'متریال', value: 'پلی‌پروپیلن گرید غذایی BPA-Free (نمونه)' },
      { label: 'ویژگی درپوش', value: 'قفل دوقلوی جانبی همراه واشر سیلیکونی' },
      { label: 'قابلیت مایکروویو', value: 'بدنه قابل استفاده در مایکروویو بدون درپوش' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
