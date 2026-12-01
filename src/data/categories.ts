export type CategoryId =
  | 'all'
  | 'cookware'
  | 'serving'
  | 'plasko'
  | 'utensils'
  | 'organizers';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام لوازم آشپزخانه، ظروف پذیرایی، پلاسکو و نظم‌دهنده‌ها',
  },
  {
    id: 'cookware',
    title: 'قابلمه و پخت‌وپز',
    shortTitle: 'پخت‌وپز',
    description: 'سرویس‌های قابلمه لعابی و سرامیکی، تابه و ملزومات دم‌آوری',
  },
  {
    id: 'serving',
    title: 'ظروف پذیرایی و سرو',
    shortTitle: 'پذیرایی',
    description: 'سرویس‌های چینی و سرامیکی غذاخوری، دیس و کاسه سرو',
  },
  {
    id: 'plasko',
    title: 'محصولات پلاسکو',
    shortTitle: 'پلاسکو',
    description: 'ست آبکش و لگن، سبدهای میوه و ظروف کاربردی بدون BPA',
  },
  {
    id: 'utensils',
    title: 'ابزار و ملزومات آشپزی',
    shortTitle: 'ابزار آشپزی',
    description: 'کفگیر و ملاقه چوبی و سیلیکونی، ست چاقو و تخته برش',
  },
  {
    id: 'organizers',
    title: 'نظم‌دهنده کابینت و یخچال',
    shortTitle: 'نظم‌دهنده',
    description: 'بانکه‌های وکیوم حبوبات، استند ادویه و آبچکان رومیزی',
  },
];
