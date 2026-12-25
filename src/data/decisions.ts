import type { Text } from './caseStudies';

interface Bar {
  label: Text;
  value: Text;
  /** Share of the longest bar, 0 to 1. */
  size: number;
  /** The bar the decision rests on. */
  key?: boolean;
}

interface Decision {
  /** Case study whose capture holds the figures. */
  id: string;
  title: Text;
  bars: Bar[];
  body: Text;
}

const t = (en: string, ar: string): Text => ({ en, ar });

/** Every figure is in the capture of its case study, or is worked out from it. */
export const decisions: Decision[] = [
  {
    id: 'meta-coffee-gear-store',
    title: t('Should this store spend more on ads? Not yet.', 'هل يزيد هذا المتجر ميزانية الإعلانات؟ ليس بعد.'),
    bars: [
      { label: t('Added to cart', 'أضافوا إلى السلة'), value: t('165', '165'), size: 1 },
      { label: t('Started checkout', 'بدؤوا الدفع'), value: t('132', '132'), size: 132 / 165 },
      { label: t('Ordered', 'أتموا الطلب'), value: t('38', '38'), size: 38 / 165, key: true },
    ],
    body: t(
      '94 of 132 people left at checkout. The ads bring buyers, so I would fix that page before raising the budget.',
      '94 من 132 شخصاً غادروا عند الدفع. الإعلانات تجلب المشترين، لذلك أصلح هذه الصفحة قبل رفع الميزانية.',
    ),
  },
  {
    id: 'google-ads-saudi',
    title: t('How far can this one scale?', 'إلى أي حد يمكن التوسع هنا؟'),
    bars: [
      { label: t('Return the client needs', 'العائد الذي يحتاجه العميل'), value: t('3.5x', '3.5x'), size: 3.5 / 6.06 },
      { label: t('Return the ads gave', 'العائد الذي حققته الإعلانات'), value: t('6.06x', '6.06x'), size: 1, key: true },
    ],
    body: t(
      'That gap is room to grow. I would raise the budget in steps, and stop when the return on the added money nears 3.5x.',
      'هذا الفارق مساحة للنمو. أرفع الميزانية على مراحل، وأتوقف عندما يقترب عائد المبلغ المضاف من 3.5x.',
    ),
  },
  {
    id: 'meta-statistics-academy',
    title: t('Is the cheapest campaign the best one?', 'هل أرخص حملة هي الأفضل؟'),
    bars: [
      { label: t('Cheapest campaign, $0.87 a chat', 'أرخص حملة، 0.87 دولار للمحادثة'), value: t('0 leads', '0 عميل'), size: 0.01, key: true },
      { label: t('The others, $4.19 a chat', 'باقي الحملات، 4.19 دولار للمحادثة'), value: t('177 leads', '177 عميلاً'), size: 1 },
    ],
    body: t(
      'Its 88 chats show no recorded lead. Before it gets more money, I would check if the chats are weak or the leads were not being recorded.',
      'محادثاتها الـ 88 لم يُسجل منها أي عميل محتمل. قبل أن أزيد ميزانيتها، أتحقق: هل المحادثات ضعيفة، أم أن التسجيل لم يكن يعمل؟',
    ),
  },
];
