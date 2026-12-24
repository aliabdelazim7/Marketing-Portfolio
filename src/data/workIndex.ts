import { caseStudiesList, CaseStudy } from './content';

export type Goal = 'sales' | 'chats' | 'leads';
type Text = { en: string; ar: string };

export interface WorkItem {
  id: string;
  goal: Goal;
  sector: Text;
  source: Text;
  /** Only set when the period is visible in the capture. */
  period?: Text;
  result: Text;
  resultLabel: Text;
  cost: Text;
  costLabel: Text;
}

const t = (en: string, ar: string): Text => ({ en, ar });
const google = t('Google Ads', 'إعلانات Google');
const meta = t('Meta Ads', 'إعلانات Meta');
const snap = t('Snapchat Ads', 'إعلانات سناب شات');
const sales = t('sales', 'مبيعات');
const roas = t('return on ad spend', 'عائد الإنفاق');
const chats = t('conversations', 'محادثة');
const leads = t('leads', 'عميل محتمل');

/** One line per case study. Figures match the capture in /public/results. */
export const workIndex: WorkItem[] = [
  { id: 'salla-ecommerce', goal: 'sales', sector: t('Perfume store', 'متجر عطور'), source: t('Salla store', 'متجر سلة'), period: t('Sep 2024', 'سبتمبر 2024'), result: t('120,797 SAR', '120,797 ريال'), resultLabel: sales, cost: t('458', '458'), costLabel: t('orders', 'طلباً') },
  { id: 'google-ads-saudi', goal: 'sales', sector: t('Retail store', 'متجر تجزئة'), source: google, period: t('Mar 2025', 'مارس 2025'), result: t('55.8K SAR', '55.8 ألف ريال'), resultLabel: sales, cost: t('6.06x', '6.06x'), costLabel: roas },
  { id: 'snap-digital-subscriptions', goal: 'sales', sector: t('Digital subscriptions', 'اشتراكات رقمية'), source: snap, period: t('Sep and Oct 2026', 'سبتمبر وأكتوبر 2026'), result: t('38,212 SAR', '38,212 ريال'), resultLabel: sales, cost: t('4.13x', '4.13x'), costLabel: roas },
  { id: 'shopify-usd-scale', goal: 'sales', sector: t('International store', 'متجر دولي'), source: t('Shopify store', 'متجر Shopify'), period: t('Jul 2024', 'يوليو 2024'), result: t('8,371 USD', '8,371 دولار'), resultLabel: sales, cost: t('3.68x', '3.68x'), costLabel: roas },
  { id: 'google-ads-q4', goal: 'sales', sector: t('Retail store, sale season', 'متجر تجزئة، موسم التخفيضات'), source: google, period: t('Nov 2024', 'نوفمبر 2024'), result: t('10.8K SAR', '10.8 ألف ريال'), resultLabel: sales, cost: t('7.40x', '7.40x'), costLabel: roas },
  { id: 'meta-coffee-gear-store', goal: 'sales', sector: t('Coffee tools', 'أدوات قهوة'), source: meta, period: t('Jul and Dec 2026', 'يوليو وديسمبر 2026'), result: t('5,517 SAR', '5,517 ريال'), resultLabel: sales, cost: t('2.37x', '2.37x'), costLabel: roas },
  { id: 'snap-nfc-car-hanger', goal: 'sales', sector: t('New product launch', 'إطلاق منتج جديد'), source: snap, period: t('Dec 2026', 'ديسمبر 2026'), result: t('777 SAR', '777 ريال'), resultLabel: sales, cost: t('1.73x', '1.73x'), costLabel: roas },

  { id: 'meta-equipment-supplier', goal: 'chats', sector: t('Industrial equipment', 'معدات صناعية'), source: meta, result: t('3,100+', '\u200E+3,100'), resultLabel: chats, cost: t('1.95 EGP', '1.95 جنيه'), costLabel: t('each', 'للمحادثة') },
  { id: 'meta-software-company', goal: 'chats', sector: t('Software company', 'شركة برمجيات'), source: meta, result: t('740+', '\u200E+740'), resultLabel: chats, cost: t('23.90 EGP', '23.90 جنيه'), costLabel: t('each, main campaign', 'في الحملة الرئيسية') },
  { id: 'meta-statistics-academy', goal: 'chats', sector: t('Statistics academy', 'أكاديمية إحصاء'), source: meta, period: t('Nov and Dec 2026', 'نوفمبر وديسمبر 2026'), result: t('298', '298'), resultLabel: chats, cost: t('3.21 USD', '3.21 دولار'), costLabel: t('each', 'للمحادثة') },
  { id: 'meta-ecommerce-web-design', goal: 'chats', sector: t('Online store design', 'تصميم متاجر إلكترونية'), source: meta, period: t('Nov and Dec 2026', 'نوفمبر وديسمبر 2026'), result: t('195', '195'), resultLabel: chats, cost: t('38.55 EGP', '38.55 جنيه'), costLabel: t('each', 'للمحادثة') },
  { id: 'meta-web-app-agency', goal: 'chats', sector: t('Web and app agency', 'وكالة مواقع وتطبيقات'), source: meta, result: t('160+', '\u200E+160'), resultLabel: chats, cost: t('8.77 EGP', '8.77 جنيه'), costLabel: t('each, main ad set', 'في المجموعة الرئيسية') },

  { id: 'snap-car-brokerage-leads', goal: 'leads', sector: t('Car brokerage', 'وساطة سيارات'), source: snap, period: t('Jul and Dec 2026', 'يوليو وديسمبر 2026'), result: t('234', '234'), resultLabel: leads, cost: t('2.67 USD', '2.67 دولار'), costLabel: t('per lead', 'للعميل') },
  { id: 'snap-home-services-app', goal: 'leads', sector: t('Home services app', 'تطبيق خدمات منزلية'), source: snap, period: t('Sep and Dec 2026', 'سبتمبر وديسمبر 2026'), result: t('35', '35'), resultLabel: leads, cost: t('16.35 SAR', '16.35 ريال'), costLabel: t('per lead', 'للعميل') },
];

export const findCase = (id: string): CaseStudy => {
  const found = caseStudiesList.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown case study: ${id}`);
  return found;
};

/** Sales for every 1 spent, lowest first. Spend and sales come from the captures. */
export const returns = [
  { id: 'snap-nfc-car-hanger', x: 1.73, spend: t('449', '449'), sales: t('777 SAR', '777 ريال') },
  { id: 'meta-coffee-gear-store', x: 2.37, spend: t('2,326', '2,326'), sales: t('5,517 SAR', '5,517 ريال') },
  { id: 'shopify-usd-scale', x: 3.68, spend: t('2,275', '2,275'), sales: t('8,371 USD', '8,371 دولار') },
  { id: 'snap-digital-subscriptions', x: 4.13, spend: t('9,262', '9,262'), sales: t('38,212 SAR', '38,212 ريال') },
  { id: 'google-ads-saudi', x: 6.06, spend: t('9,220', '9,220'), sales: t('55.8K SAR', '55.8 ألف ريال') },
  { id: 'google-ads-q4', x: 7.4, spend: t('1,460', '1,460'), sales: t('10.8K SAR', '10.8 ألف ريال') },
];

/** The older entries store currency in Arabic in both languages. */
export const formatValue = (value: string, lang: 'en' | 'ar') =>
  lang === 'ar'
    ? value.replace('ر.س', 'ريال').replace('ج.م', 'جنيه').replace('SAR', 'ريال').replace('EGP', 'جنيه').replace('USD', 'دولار')
    : value.replace('ر.س', 'SAR').replace('ج.م', 'EGP');
