import type { Text } from './caseStudies';

interface Job {
  period: Text;
  role: Text;
  place: Text;
  points: { en: string[]; ar: string[] };
}

/** Matches the CV in /public/cv.pdf. */
export const experience: Job[] = [
  {
    period: { en: 'July 2024 to present', ar: 'يوليو 2024 حتى الآن' },
    role: { en: 'Freelance media buyer', ar: 'ميديا باير مستقل' },
    place: { en: 'Direct clients in Saudi Arabia, Egypt and abroad, and Upwork', ar: 'عملاء مباشرون في السعودية ومصر وخارجهما، وUpwork' },
    points: {
      en: ['Run strategy, budgets, ad testing and reporting on Meta, Google and Snapchat.', 'Produced the 12 case studies on this page.', 'Set up Conversions API tracking for clients.', 'Earned the Rising Talent badge on Upwork.'],
      ar: ['أدير الخطة والميزانية واختبار الإعلانات والتقارير على Meta وGoogle وسناب شات.', 'حققت نتائج دراسات الحالة الـ 12 في هذه الصفحة.', 'أضبط تتبع Conversions API للعملاء.', 'حصلت على شارة Rising Talent على Upwork.'],
    },
  },
  {
    period: { en: 'July to October 2026', ar: 'من يوليو إلى أكتوبر 2026' },
    role: { en: 'Media buyer', ar: 'ميديا باير' },
    place: { en: 'Assemat Al-Kawn for Elevators, Mansoura', ar: 'عاصمة الكون للمصاعد، المنصورة' },
    points: {
      en: ['Brought 60+ WhatsApp enquiries from contractors, developers and villa owners.', 'Cut the cost per lead by 18% with better targeting and landing page wording.', 'Tested 12+ ads to find the message that works.'],
      ar: ['جلبت أكثر من 60 استفساراً على واتساب من مقاولين ومطورين وأصحاب فيلات.', 'خفّضت تكلفة العميل المحتمل بنسبة 18% بتحسين الاستهداف وكلام صفحة الهبوط.', 'اختبرت أكثر من 12 إعلاناً للوصول إلى الرسالة الأنجح.'],
    },
  },
  {
    period: { en: 'April to July 2026', ar: 'من أبريل إلى يوليو 2026' },
    role: { en: 'Media buyer', ar: 'ميديا باير' },
    place: { en: 'CODEVER, Mansoura', ar: 'CODEVER، المنصورة' },
    points: {
      en: ['Brought 75+ enquiries from companies for software products.', 'Moved the budget daily to the ad sets that were performing.', 'Wrote ads around the problems business buyers want solved.'],
      ar: ['جلبت أكثر من 75 استفساراً من شركات لمنتجات برمجية.', 'نقلت الميزانية يومياً إلى المجموعات الأفضل أداءً.', 'كتبت إعلانات تنطلق من المشاكل التي يريد أصحاب الأعمال حلها.'],
    },
  },
  {
    period: { en: 'December 2025 to April 2026', ar: 'من ديسمبر 2025 إلى أبريل 2026' },
    role: { en: 'WordPress developer and conversion specialist', ar: 'مطور ووردبريس ومتخصص تحسين التحويل' },
    place: { en: 'Black Eagle, Mansoura', ar: 'Black Eagle، المنصورة' },
    points: {
      en: ['Built landing pages for ad traffic that scored 90+ on Google PageSpeed.', 'Set up Meta Pixel, Google Tag Manager and conversion events.'],
      ar: ['بنيت صفحات هبوط للإعلانات بدرجة سرعة أعلى من 90 على Google PageSpeed.', 'ركّبت Meta Pixel وGoogle Tag Manager وأحداث التحويل.'],
    },
  },
  {
    period: { en: 'November to December 2025', ar: 'من نوفمبر إلى ديسمبر 2025' },
    role: { en: 'Web development intern', ar: 'متدرب تطوير مواقع' },
    place: { en: 'Mo Solutions LTD, remote', ar: 'Mo Solutions LTD، عن بُعد' },
    points: {
      en: ['Built responsive pages with Elementor Pro.', 'Raised page speed scores to 90+.'],
      ar: ['بنيت صفحات متجاوبة باستخدام Elementor Pro.', 'رفعت درجات سرعة الصفحات إلى أكثر من 90.'],
    },
  },
];
