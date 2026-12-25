export type Text = { en: string; ar: string };

export interface CaseStudy {
  id: string;
  /** Dashboard capture that backs the figures below. */
  image: string;
  title: Text;
  metrics: { value: Text; label: Text }[];
  challenge: Text;
  did: Text;
  result: Text;
  learned: Text;
  /** Share of spend per campaign, only where the capture shows it. */
  split?: { share: string; name: Text; points: { en: string[]; ar: string[] } }[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'salla-ecommerce',
    image: '/results/salla-ecommerce.webp',
    title: { en: 'A perfume store passed its SAR 100,000 target and closed the month at SAR 120,797', ar: 'متجر عطور تخطى هدف 100,000 ريال وأنهى الشهر على 120,797 ريال' },
    metrics: [
      {
        value: { en: '120,797 SAR', ar: '120,797 ريال' },
        label: { en: 'Sales in September', ar: 'مبيعات سبتمبر' }
      },
      {
        value: { en: '458', ar: '458' },
        label: { en: 'Orders', ar: 'طلباً' }
      },
      {
        value: { en: '+20.8%', ar: '20.8%+' },
        label: { en: 'Above target', ar: 'فوق الهدف' }
      },
      {
        value: { en: '25,943', ar: '25,943' },
        label: { en: 'Store visits', ar: 'زيارة للمتجر' }
      }
    ],
    challenge: { en: 'The store set a target of SAR 100,000 in sales for September. It needed more buyers from the Gulf, and too many of them were leaving full carts behind.', ar: 'وضع المتجر هدفاً هو 100,000 ريال مبيعات في سبتمبر. كان يحتاج إلى مشترين أكثر من الخليج، وكان كثير منهم يملأ السلة ثم يغادر.' },
    did: { en: 'I ran product and short video ads to bring in new buyers, then showed people who left a cart the same products again. Bundle offers with express shipping gave them a reason to order more in one go.', ar: 'شغّلت إعلانات منتجات وفيديوهات قصيرة لجذب مشترين جدد، ثم أعدت عرض المنتجات نفسها لمن ترك سلته. وأعطت عروض الباقات مع الشحن السريع سبباً لشراء أكثر في الطلب الواحد.' },
    result: { en: 'SAR 120,797 in sales from 458 orders, 20.8% above target. These are the sales of the whole store for the month, taken from its Salla dashboard.', ar: '120,797 ريال مبيعات من 458 طلباً، أعلى من الهدف بنسبة 20.8%. هذه مبيعات المتجر كله خلال الشهر كما تظهر في لوحة سلة.' },
    learned: { en: 'The average order was about SAR 264. When the basket is bigger, you can pay more to win a customer and still profit.', ar: 'متوسط الطلب كان حوالي 264 ريالاً. كلما كبرت السلة، استطعت أن تدفع أكثر لكسب العميل وتبقى رابحاً.' }
  },
  {
    id: 'google-ads-saudi',
    image: '/results/store-search-sales.webp',
    title: { en: 'SAR 9,220 on Google Ads brought in SAR 55,800 in sales', ar: '9,220 ريال على إعلانات Google أعادت 55,800 ريال مبيعات' },
    metrics: [
      {
        value: { en: '55.8K SAR', ar: '55.8 ألف ريال' },
        label: { en: 'Sales', ar: 'مبيعات' }
      },
      {
        value: { en: '6.06x', ar: '6.06x' },
        label: { en: 'Return on ad spend', ar: 'عائد الإنفاق' }
      },
      {
        value: { en: '9,220 SAR', ar: '9,220 ريال' },
        label: { en: 'Ad spend', ar: 'الإنفاق' }
      },
      {
        value: { en: '213', ar: '213' },
        label: { en: 'Purchases', ar: 'عملية شراء' }
      }
    ],
    challenge: { en: 'The store wanted to grow in Saudi Arabia on one condition: ads must return at least 3.5 times what they cost.', ar: 'أراد المتجر أن ينمو في السعودية بشرط واحد: أن تعيد الإعلانات 3.5 أضعاف تكلفتها على الأقل.' },
    did: { en: 'I put most of the effort into people already searching for the product, using specific search terms and Performance Max. I kept removing the searches that cost money and never sold, and checked sales in Looker Studio.', ar: 'ركزت على من يبحث عن المنتج فعلاً، بكلمات بحث محددة وحملات Performance Max. واستبعدت باستمرار عمليات البحث التي تكلّف ولا تبيع، وراجعت المبيعات في Looker Studio.' },
    result: { en: '213 purchases worth SAR 55,800 in March 2025. That is a 6.06x return, well above the 3.5x the client asked for.', ar: '213 عملية شراء بقيمة 55,800 ريال في مارس 2025. العائد 6.06x، أعلى بكثير من 3.5x التي طلبها العميل.' },
    learned: { en: 'Each purchase cost about SAR 43 in ads. People who are already searching want a clear price and delivery time, so I put both in the headline.', ar: 'كلّفت كل عملية شراء حوالي 43 ريالاً من الإعلانات. من يبحث الآن يريد سعراً وموعد توصيل واضحين، لذلك أضعهما في العنوان.' }
  },
  {
    id: 'snap-digital-subscriptions',
    image: '/results/snap-digital-subscriptions.webp',
    title: { en: '806 orders in two months from one Snapchat campaign', ar: '806 طلبات في شهرين من حملة واحدة على سناب شات' },
    metrics: [
      {
        value: { en: '806', ar: '806' },
        label: { en: 'Purchases', ar: 'عمليات الشراء' }
      },
      {
        value: { en: '38,212 SAR', ar: '38,212 ريال' },
        label: { en: 'Purchase value', ar: 'قيمة المشتريات' }
      },
      {
        value: { en: '4.13x', ar: '4.13x' },
        label: { en: 'ROAS', ar: 'عائد الإنفاق (ROAS)' }
      },
      {
        value: { en: '11.49 SAR', ar: '11.49 ريال' },
        label: { en: 'Cost per purchase', ar: 'تكلفة عملية الشراء' }
      }
    ],
    challenge: { en: 'An average order is only about SAR 47. If an order costs too much to win, the ads lose money, so I needed volume and a low cost at the same time.', ar: 'متوسط الطلب حوالي 47 ريالاً فقط. إذا ارتفعت تكلفة الطلب خسرت الإعلانات، فكان المطلوب عدداً كبيراً وتكلفة منخفضة معاً.' },
    did: { en: 'I kept the whole budget in one purchase campaign instead of splitting it. I judged it on orders and their value, not on clicks.', ar: 'أبقيت الميزانية كلها في حملة شراء واحدة بدل تقسيمها، وحكمت عليها بعدد الطلبات وقيمتها، لا بعدد النقرات.' },
    result: { en: '806 purchases worth SAR 38,212 from SAR 9,262 in ads, a 4.13x return over September and October 2026.', ar: '806 عمليات شراء بقيمة 38,212 ريالاً من إنفاق 9,262 ريالاً، بعائد 4.13x في سبتمبر وأكتوبر 2026.' },
    learned: { en: 'With a low-priced product, cost per order decides everything. At SAR 11.49 per order, the ads returned more than four times their cost.', ar: 'في المنتج الرخيص، تكلفة الطلب هي الرقم الحاسم. بتكلفة 11.49 ريال للطلب، أعادت الإعلانات أكثر من أربعة أضعاف تكلفتها.' },
    split: [
      {
        share: '100%',
        name: { en: 'Snapchat purchase campaign', ar: 'حملة شراء على سناب شات' },
        points: {
          en: [
            'One campaign carried the full SAR 9,262 spend',
            '750,419 paid impressions and 5,765 clicks',
            'About 14 purchases for every 100 clicks'
          ],
          ar: [
            'حملة واحدة بكامل الإنفاق: 9,262 ريال',
            '750,419 ظهور مدفوع و5,765 نقرة',
            'حوالي 14 عملية شراء لكل 100 نقرة'
          ]
        }
      }
    ]
  },
  {
    id: 'shopify-usd-scale',
    image: '/results/shopify-usd-scale.webp',
    title: { en: 'An international store made $8,371 from $2,275 in ads', ar: 'متجر دولي حقق 8,371 دولاراً من إعلانات بـ 2,275 دولاراً' },
    metrics: [
      {
        value: { en: '8,371 USD', ar: '8,371 دولاراً' },
        label: { en: 'Sales', ar: 'مبيعات' }
      },
      {
        value: { en: '3.68x', ar: '3.68x' },
        label: { en: 'Return on ad spend', ar: 'عائد الإنفاق' }
      },
      {
        value: { en: '2,275 USD', ar: '2,275 دولاراً' },
        label: { en: 'Ad spend', ar: 'الإنفاق' }
      },
      {
        value: { en: '725', ar: '725' },
        label: { en: 'Checkouts started', ar: 'بداية دفع' }
      }
    ],
    challenge: { en: 'The store sells in US dollars, in markets full of competitors. It wanted to grow without the cost of each customer eating the margin.', ar: 'يبيع المتجر بالدولار في أسواق مليئة بالمنافسين، وأراد أن ينمو دون أن تلتهم تكلفة العميل هامش الربح.' },
    did: { en: 'I tested short videos that answer the questions buyers ask before paying, then made the path from ad to checkout simpler.', ar: 'اختبرت فيديوهات قصيرة تجيب عن أسئلة المشتري قبل الدفع، ثم بسّطت الطريق من الإعلان إلى إتمام الطلب.' },
    result: { en: '$8,371 in sales at a 3.68x return in July 2024, with 1,028 adds to cart and 725 checkouts started.', ar: '8,371 دولاراً مبيعات بعائد 3.68x في يوليو 2024، مع 1,028 إضافة إلى السلة و725 بداية دفع.' },
    learned: { en: 'When buyers order from another country, they worry about shipping and returns. Answering that early helps the ad as much as the offer does.', ar: 'من يشتري من دولة أخرى يقلق من الشحن والإرجاع. والرد على ذلك مبكراً يفيد الإعلان بقدر ما يفيده العرض.' }
  },
  {
    id: 'google-ads-q4',
    image: '/results/store-season-sales.webp',
    title: { en: 'A 7.40x return in the most expensive month to advertise', ar: 'عائد 7.40x في أغلى شهر للإعلانات' },
    metrics: [
      {
        value: { en: '10.8K SAR', ar: '10.8 ألف ريال' },
        label: { en: 'Sales', ar: 'مبيعات' }
      },
      {
        value: { en: '7.40x', ar: '7.40x' },
        label: { en: 'Return on ad spend', ar: 'عائد الإنفاق' }
      },
      {
        value: { en: '1,460 SAR', ar: '1,460 ريالاً' },
        label: { en: 'Ad spend', ar: 'الإنفاق' }
      }
    ],
    challenge: { en: 'In November every store is advertising and clicks get expensive. The budget was small, so competing with big names on the same keywords would have burned it.', ar: 'في نوفمبر يعلن الجميع وترتفع أسعار النقرات. كانت الميزانية صغيرة، ومنافسة الأسماء الكبيرة على الكلمات نفسها كانت ستحرقها.' },
    did: { en: 'I went after specific searches that bigger competitors overlook, and put the seasonal offer in the ad itself. Bidding was set to protect the return.', ar: 'استهدفت عمليات بحث محددة يغفل عنها المنافسون الكبار، ووضعت عرض الموسم داخل الإعلان نفسه، وضبطت المزايدة لحماية العائد.' },
    result: { en: 'SAR 10,800 in sales from SAR 1,460 in ads in November 2024, a 7.40x return.', ar: '10,800 ريال مبيعات من إنفاق 1,460 ريالاً في نوفمبر 2024، بعائد 7.40x.' },
    learned: { en: 'A small budget can do well in a busy season if it goes to people who already know what they want.', ar: 'الميزانية الصغيرة تنجح في موسم مزدحم إذا ذهبت إلى من يعرف ما يريده.' }
  },
  {
    id: 'meta-coffee-gear-store',
    image: '/results/meta-coffee-gear-store.webp',
    title: { en: '38 orders for a coffee tools store, and a clear view of what to fix next', ar: '38 طلباً لمتجر أدوات قهوة، وصورة واضحة لما يجب إصلاحه' },
    metrics: [
      {
        value: { en: '38', ar: '38' },
        label: { en: 'Purchases', ar: 'عمليات الشراء' }
      },
      {
        value: { en: '5,517 SAR', ar: '5,517 ريال' },
        label: { en: 'Purchase value', ar: 'قيمة المشتريات' }
      },
      {
        value: { en: '2.37x', ar: '2.37x' },
        label: { en: 'ROAS', ar: 'عائد الإنفاق (ROAS)' }
      },
      {
        value: { en: '61.21 SAR', ar: '61.21 ريال' },
        label: { en: 'Cost per purchase', ar: 'تكلفة عملية الشراء' }
      }
    ],
    challenge: { en: 'Manual coffee tools are something people think about before buying, and the audience is small. The store needed paid orders from a small budget.', ar: 'أدوات القهوة اليدوية منتج يفكر فيه الناس قبل الشراء، وجمهورها محدود. احتاج المتجر إلى طلبات مدفوعة بميزانية صغيرة.' },
    did: { en: 'I ran one sales campaign in each month and followed buyers step by step, from cart to checkout to order.', ar: 'شغّلت حملة مبيعات واحدة في كل شهر، وتابعت المشتري خطوة بخطوة من السلة إلى الدفع إلى الطلب.' },
    result: { en: '38 purchases worth SAR 5,517 from SAR 2,326 in ads, a 2.37x return over July and December 2026.', ar: '38 عملية شراء بقيمة 5,517 ريالاً من إنفاق 2,326 ريالاً، بعائد 2.37x في يوليو وديسمبر 2026.' },
    learned: { en: '132 people started checkout and 38 finished. The ads did their job, so the checkout page is where the next sales are.', ar: 'بدأ 132 شخصاً الدفع وأكمله 38. أدت الإعلانات دورها، والمبيعات التالية تنتظر في صفحة الدفع.' },
    split: [
      {
        share: '67%',
        name: { en: 'July sales campaign', ar: 'حملة مبيعات يوليو' },
        points: {
          en: [
            '114 adds to cart, 84 checkouts, 27 purchases',
            'SAR 3,906.80 in sales at 2.52x ROAS'
          ],
          ar: [
            '114 إضافة للسلة، 84 بدء دفع، 27 عملية شراء',
            'مبيعات 3,906.80 ريال بعائد 2.52x'
          ]
        }
      },
      {
        share: '33%',
        name: { en: 'December sales campaign', ar: 'حملة مبيعات ديسمبر' },
        points: {
          en: [
            '51 adds to cart, 48 checkouts, 11 purchases',
            'SAR 1,610.80 in sales at 2.07x ROAS'
          ],
          ar: [
            '51 إضافة للسلة، 48 بدء دفع، 11 عملية شراء',
            'مبيعات 1,610.80 ريال بعائد 2.07x'
          ]
        }
      }
    ]
  },
  {
    id: 'snap-nfc-car-hanger',
    image: '/results/snap-nfc-car-hanger.webp',
    title: { en: 'A new product got its first 10 orders within days of launch', ar: 'منتج جديد حصل على أول 10 طلبات خلال أيام من إطلاقه' },
    metrics: [
      {
        value: { en: '10', ar: '10' },
        label: { en: 'Purchases', ar: 'عمليات الشراء' }
      },
      {
        value: { en: '1.73x', ar: '1.73x' },
        label: { en: 'ROAS', ar: 'عائد الإنفاق (ROAS)' }
      },
      {
        value: { en: '776.82 SAR', ar: '776.82 ريال' },
        label: { en: 'Purchase value', ar: 'قيمة المشتريات' }
      },
      {
        value: { en: '1.69%', ar: '1.69%' },
        label: { en: 'Click rate', ar: 'نسبة النقر' }
      }
    ],
    challenge: { en: 'The product and the store were both new, with no ad history. The first question was simple: will people order this from an ad?', ar: 'المنتج والمتجر جديدان بلا أي تاريخ إعلاني. كان السؤال الأول بسيطاً: هل سيطلبه الناس من إعلان؟' },
    did: { en: 'I launched one purchase campaign with five ads, including videos filmed inside the car, and free shipping on more than one piece.', ar: 'أطلقت حملة شراء واحدة بخمسة إعلانات، منها فيديوهات مصورة داخل السيارة، مع شحن مجاني عند طلب أكثر من قطعة.' },
    result: { en: '10 purchases worth SAR 777 from SAR 449 in ads, a 1.73x return in the first days of December 2026.', ar: '10 عمليات شراء بقيمة 777 ريالاً من إنفاق 449 ريالاً، بعائد 1.73x في أول أيام الإطلاق في ديسمبر 2026.' },
    learned: { en: 'Ten orders is an early sign, not a final result. It shows the product can sell, and the next job is lowering the cost of each order.', ar: 'عشرة طلبات إشارة مبكرة وليست نتيجة نهائية. أثبتت أن المنتج يُباع، والمهمة التالية خفض تكلفة الطلب.' },
    split: [
      {
        share: '100%',
        name: { en: 'Launch purchase campaign', ar: 'حملة الشراء للإطلاق' },
        points: {
          en: [
            'Five ads in one campaign',
            '25,428 paid impressions and 430 clicks',
            'Free shipping when ordering more than one piece'
          ],
          ar: [
            'خمسة إعلانات في حملة واحدة',
            '25,428 ظهور مدفوع و430 نقرة',
            'شحن مجاني عند طلب أكثر من قطعة'
          ]
        }
      }
    ]
  },
  {
    id: 'meta-equipment-supplier',
    image: '/results/meta-equipment-supplier.webp',
    title: { en: '3,100+ buyer conversations for an equipment supplier, at EGP 1.95 each', ar: 'أكثر من 3,100 محادثة لمورّد معدات، بمتوسط 1.95 جنيه للمحادثة' },
    metrics: [
      {
        value: { en: '3,100+', ar: '\u200E+3,100' },
        label: { en: 'Conversations', ar: 'محادثة' }
      },
      {
        value: { en: '1.95 EGP', ar: '1.95 جنيه' },
        label: { en: 'Average cost of each', ar: 'متوسط تكلفة المحادثة' }
      },
      {
        value: { en: '1.18 EGP', ar: '1.18 جنيه' },
        label: { en: 'Best ad set', ar: 'في أفضل مجموعة' }
      },
      {
        value: { en: '113,800', ar: '113,800' },
        label: { en: 'People reached', ar: 'شخص وصلت إليهم الإعلانات' }
      }
    ],
    challenge: { en: 'The supplier sells pumps, saws and heavy equipment, and closes sales in chat. It needed a steady flow of enquiries every day without a high cost for each one.', ar: 'يبيع المورّد مضخات ومناشير ومعدات ثقيلة، ويتم البيع في المحادثات. كان يحتاج إلى استفسارات يومية ثابتة دون تكلفة مرتفعة للمحادثة.' },
    did: { en: 'I used real videos of the machines working, with the price stated clearly. I tested them in separate ad sets and moved the budget to the ones bringing the cheapest conversations.', ar: 'استخدمت فيديوهات حقيقية للمعدات وهي تعمل مع سعر واضح. اختبرتها في مجموعات منفصلة، ونقلت الميزانية إلى المجموعات التي تجلب أرخص المحادثات.' },
    result: { en: '3,100+ conversations from 10 messaging ad sets on a total account spend of EGP 6,351. The best ad set brought 1,075 conversations at EGP 1.18 each.', ar: 'أكثر من 3,100 محادثة من 10 مجموعات رسائل، بإجمالي إنفاق 6,351 جنيهاً. وجلبت أفضل مجموعة 1,075 محادثة بتكلفة 1.18 جنيه.' },
    learned: { en: 'Show the product working and say the price. The people who message you after that are ready to talk business.', ar: 'اعرض المنتج وهو يعمل واذكر السعر. من يراسلك بعد ذلك يكون جاهزاً للحديث في الشراء.' }
  },
  {
    id: 'meta-software-company',
    image: '/results/meta-software-company.webp',
    title: { en: '740+ enquiries for a software company', ar: 'أكثر من 740 استفساراً لشركة برمجيات' },
    metrics: [
      {
        value: { en: '740+', ar: '\u200E+740' },
        label: { en: 'Conversations', ar: 'محادثة' }
      },
      {
        value: { en: '23.91 EGP', ar: '23.91 جنيهاً' },
        label: { en: 'Cost of each, main campaign', ar: 'تكلفة المحادثة في الحملة الرئيسية' }
      },
      {
        value: { en: '19,290 EGP', ar: '19,290 جنيهاً' },
        label: { en: 'Ad spend', ar: 'الإنفاق' }
      },
      {
        value: { en: '51,817', ar: '51,817' },
        label: { en: 'People reached', ar: 'شخصاً وصلت إليهم الإعلانات' }
      }
    ],
    challenge: { en: 'The company builds systems, websites and apps for businesses. A project is a big decision, so it needed a steady flow of enquiries from people with a real need.', ar: 'تبني الشركة أنظمة ومواقع وتطبيقات للأعمال. المشروع قرار كبير، فاحتاجت إلى استفسارات مستمرة ممن لديهم حاجة حقيقية.' },
    did: { en: 'I showed the systems in use: dashboards, screens and the everyday problem each one solves. Then I gave most of the budget to the campaign that kept bringing enquiries.', ar: 'عرضت الأنظمة أثناء الاستخدام: لوحات التحكم والشاشات والمشكلة اليومية التي يحلها كل نظام. ثم أعطيت معظم الميزانية للحملة التي استمرت في جلب الاستفسارات.' },
    result: { en: '740+ conversations across 11 campaigns on EGP 19,290 of ad spend. The main campaign brought 431 of them at EGP 23.91 each.', ar: 'أكثر من 740 محادثة من 11 حملة بإنفاق 19,290 جنيهاً. وجلبت الحملة الرئيسية 431 محادثة بتكلفة 23.91 جنيهاً.' },
    learned: { en: 'Business buyers trust what they can see. A short look at a working system does more than a list of features.', ar: 'صاحب العمل يثق بما يراه. لقطة قصيرة لنظام يعمل تقنع أكثر من قائمة مميزات.' }
  },
  {
    id: 'meta-statistics-academy',
    image: '/results/meta-statistics-academy.webp',
    title: { en: '298 WhatsApp conversations for a specialised academy', ar: '298 محادثة واتساب لأكاديمية متخصصة' },
    metrics: [
      {
        value: { en: '298', ar: '298' },
        label: { en: 'Conversations started', ar: 'محادثات بدأت' }
      },
      {
        value: { en: '3.21 USD', ar: '3.21 دولار' },
        label: { en: 'Cost per conversation', ar: 'تكلفة المحادثة' }
      },
      {
        value: { en: '177', ar: '177' },
        label: { en: 'Leads', ar: 'عملاء محتملون' }
      },
      {
        value: { en: '955.80 USD', ar: '955.80 دولار' },
        label: { en: 'Ad spend', ar: 'الإنفاق الإعلاني' }
      }
    ],
    challenge: { en: 'The academy teaches tools like SPSS, Stata and R. Few people need that, and they ask a lot before they enrol, so the ads had to start real conversations.', ar: 'تدرّس الأكاديمية برامج مثل SPSS وStata وR. من يحتاجها قليلون ويسألون كثيراً قبل التسجيل، فكان على الإعلانات أن تفتح محادثات حقيقية.' },
    did: { en: 'I sent people straight to WhatsApp, with a separate campaign for each specialisation, and compared every campaign on what one conversation cost.', ar: 'وجّهت الناس إلى واتساب مباشرة، بحملة منفصلة لكل تخصص، وقارنت كل الحملات بتكلفة المحادثة الواحدة.' },
    result: { en: '298 conversations at $3.21 each and 177 recorded leads, from $955.80 in November and December 2026.', ar: '298 محادثة بتكلفة 3.21 دولار و177 عميلاً محتملاً مسجلاً، من إنفاق 955.80 دولاراً في نوفمبر وديسمبر 2026.' },
    learned: { en: 'One campaign used 8% of the budget and brought about 30% of the conversations. That tells you where the next budget should go.', ar: 'استخدمت حملة واحدة 8% من الميزانية وجلبت حوالي 30% من المحادثات. هذا يخبرك أين تضع الميزانية التالية.' },
    split: [
      {
        share: '8%',
        name: { en: 'Best messaging campaign', ar: 'أفضل حملة رسائل' },
        points: {
          en: [
            '88 conversations from $76.91',
            '$0.87 per conversation, the lowest among the top campaigns'
          ],
          ar: [
            '88 محادثة بإنفاق 76.91 دولار',
            '0.87 دولار للمحادثة، الأقل بين الحملات الظاهرة'
          ]
        }
      },
      {
        share: '92%',
        name: { en: 'Specialisation and Saudi campaigns', ar: 'حملات التخصصات والسوق السعودي' },
        points: {
          en: [
            '210 conversations across the other 33 campaigns',
            'All 177 recorded leads came from these campaigns'
          ],
          ar: [
            '210 محادثة من باقي الحملات (33 حملة)',
            'كل العملاء المحتملين المسجلين (177) جاءوا من هذه الحملات'
          ]
        }
      }
    ]
  },
  {
    id: 'meta-ecommerce-web-design',
    image: '/results/meta-ecommerce-web-design.webp',
    title: { en: '195 conversations with business owners who want an online store', ar: '195 محادثة مع أصحاب مشاريع يريدون متجراً إلكترونياً' },
    metrics: [
      {
        value: { en: '195', ar: '195' },
        label: { en: 'Conversations started', ar: 'محادثات بدأت' }
      },
      {
        value: { en: '38.55 EGP', ar: '38.55 جنيه' },
        label: { en: 'Cost per conversation', ar: 'تكلفة المحادثة' }
      },
      {
        value: { en: '7,517 EGP', ar: '7,517 جنيه' },
        label: { en: 'Ad spend', ar: 'الإنفاق الإعلاني' }
      },
      {
        value: { en: '2.44%', ar: '2.44%' },
        label: { en: 'CTR (All)', ar: 'نسبة النقر (الكل)' }
      }
    ],
    challenge: { en: 'Stores start at EGP 5,000. The client needed to talk to people who own a business and can pay for one, at a cost that leaves a profit.', ar: 'أسعار المتاجر تبدأ من 5,000 جنيه. احتاج العميل إلى الحديث مع أصحاب أعمال قادرين على الدفع، بتكلفة تترك له ربحاً.' },
    did: { en: 'Every ad opened a WhatsApp chat. I ran several campaigns side by side, some with video, and compared the cost of a conversation in each.', ar: 'كان كل إعلان يفتح محادثة واتساب. شغّلت عدة حملات معاً، بعضها بالفيديو، وقارنت تكلفة المحادثة في كل منها.' },
    result: { en: '195 conversations at EGP 38.55 each from EGP 7,517 in November and December 2026.', ar: '195 محادثة بتكلفة 38.55 جنيهاً من إنفاق 7,517 جنيهاً في نوفمبر وديسمبر 2026.' },
    learned: { en: 'The ad with the most clicks per view also brought the cheapest conversations, at half the average. A clear ad saves money before the chat even starts.', ar: 'الإعلان الأعلى في نسبة النقر كان أيضاً الأرخص في المحادثات، بنصف المتوسط. الإعلان الواضح يوفر المال قبل أن تبدأ المحادثة.' },
    split: [
      {
        share: '17%',
        name: { en: 'Best campaign', ar: 'أفضل حملة' },
        points: {
          en: [
            '66 conversations at EGP 19.11',
            '325 link clicks and a 4.59% CTR'
          ],
          ar: [
            '66 محادثة بتكلفة 19.11 جنيه',
            '325 نقرة على الرابط ونسبة نقر 4.59%'
          ]
        }
      },
      {
        share: '83%',
        name: { en: 'Other campaigns and tests', ar: 'باقي الحملات والاختبارات' },
        points: {
          en: [
            '129 conversations across 11 campaigns',
            'The next cheapest: 22 conversations at EGP 25.70'
          ],
          ar: [
            '129 محادثة من 11 حملة',
            'التالية في التكلفة: 22 محادثة بتكلفة 25.70 جنيه'
          ]
        }
      }
    ]
  },
  {
    id: 'meta-web-app-agency',
    image: '/results/meta-web-app-agency.webp',
    title: { en: '160+ conversations for a web and app agency', ar: 'أكثر من 160 محادثة لوكالة مواقع وتطبيقات' },
    metrics: [
      {
        value: { en: '160+', ar: '\u200E+160' },
        label: { en: 'Conversations', ar: 'محادثة' }
      },
      {
        value: { en: '8.77 EGP', ar: '8.77 جنيه' },
        label: { en: 'Cost of each, main ad set', ar: 'تكلفة المحادثة في المجموعة الرئيسية' }
      },
      {
        value: { en: '3.84 EGP', ar: '3.84 جنيه' },
        label: { en: 'Best small test', ar: 'في أفضل اختبار صغير' }
      },
      {
        value: { en: '26,351', ar: '26,351' },
        label: { en: 'People reached', ar: 'شخصاً وصلت إليهم الإعلانات' }
      }
    ],
    challenge: { en: 'Ads for software services attract many people who are only curious. The agency wanted to hear from business owners without paying a lot for each conversation.', ar: 'إعلانات خدمات البرمجة تجذب كثيراً من الفضوليين. أرادت الوكالة أن يراسلها أصحاب أعمال دون دفع الكثير في كل محادثة.' },
    did: { en: 'I showed real examples of systems and apps, and invited people to a consultation instead of a sales pitch. New ideas ran on small budgets first.', ar: 'عرضت نماذج حقيقية من الأنظمة والتطبيقات، ودعوت الناس إلى استشارة بدل عرض بيع. وبدأت كل فكرة جديدة بميزانية صغيرة.' },
    result: { en: '160+ conversations. The main ad set brought 72 at EGP 8.77 each, and a small test brought 24 at EGP 3.84.', ar: 'أكثر من 160 محادثة. جلبت المجموعة الرئيسية 72 محادثة بتكلفة 8.77 جنيه، وجلب اختبار صغير 24 محادثة بتكلفة 3.84 جنيه.' },
    learned: { en: 'Small tests are worth running. The cheapest conversations here came from one that cost EGP 92.', ar: 'الاختبارات الصغيرة تستحق. أرخص المحادثات هنا جاءت من اختبار كلّف 92 جنيهاً.' }
  },
  {
    id: 'snap-car-brokerage-leads',
    image: '/results/snap-car-brokerage-leads.webp',
    title: { en: '234 people asking about a car deal, at $2.67 each', ar: '234 شخصاً مهتماً بصفقة سيارة، بتكلفة 2.67 دولار للشخص' },
    metrics: [
      {
        value: { en: '234', ar: '234' },
        label: { en: 'Leads', ar: 'عملاء محتملون' }
      },
      {
        value: { en: '2.67 USD', ar: '2.67 دولار' },
        label: { en: 'Cost per lead', ar: 'تكلفة العميل المحتمل' }
      },
      {
        value: { en: '624.23 USD', ar: '624.23 دولار' },
        label: { en: 'Ad spend', ar: 'الإنفاق الإعلاني' }
      },
      {
        value: { en: '148,531', ar: '148,531' },
        label: { en: 'Paid impressions', ar: 'مرات الظهور المدفوعة' }
      }
    ],
    challenge: { en: 'A car broker needs names and numbers to call, not views. The leads had to keep coming at a stable cost.', ar: 'يحتاج وسيط السيارات إلى أسماء وأرقام يتصل بها، لا إلى مشاهدات. وكان المطلوب أن تستمر بتكلفة ثابتة.' },
    did: { en: 'I ran lead campaigns on Snapchat, compared them on the cost of each lead, and put most of the July budget into the two cheapest.', ar: 'شغّلت حملات لجمع بيانات المهتمين على سناب شات، وقارنتها بتكلفة العميل، ووضعت معظم ميزانية يوليو في أرخص حملتين.' },
    result: { en: '234 leads from $624 in ads across July and December 2026, at an average of $2.67.', ar: '234 عميلاً محتملاً من إنفاق 624 دولاراً في يوليو وديسمبر 2026، بمتوسط 2.67 دولار.' },
    learned: { en: 'Two campaigns brought 189 of the 234 leads. Finding them early and backing them is what kept the average low.', ar: 'جلبت حملتان 189 من أصل 234 عميلاً. اكتشافهما مبكراً ودعمهما هو ما أبقى المتوسط منخفضاً.' },
    split: [
      {
        share: '74%',
        name: { en: 'Two best lead campaigns', ar: 'أفضل حملتين' },
        points: {
          en: [
            '116 leads at $2.37',
            '73 leads at $2.55'
          ],
          ar: [
            '116 عميلاً محتملاً بتكلفة 2.37 دولار',
            '73 عميلاً محتملاً بتكلفة 2.55 دولار'
          ]
        }
      },
      {
        share: '26%',
        name: { en: 'Other lead campaigns', ar: 'باقي الحملات' },
        points: {
          en: [
            '29 leads from two smaller July campaigns',
            '16 leads at $3.96 from the December campaign'
          ],
          ar: [
            '29 عميلاً محتملاً من حملتين أصغر في يوليو',
            '16 عميلاً محتملاً بتكلفة 3.96 دولار من حملة ديسمبر'
          ]
        }
      }
    ]
  },
  {
    id: 'snap-home-services-app',
    image: '/results/snap-home-services-app.webp',
    title: { en: '35 customers to call and 877 app campaign clicks on a test budget', ar: '35 عميلاً للتواصل و877 نقرة لحملات التطبيق بميزانية اختبار' },
    metrics: [
      {
        value: { en: '35', ar: '35' },
        label: { en: 'Leads', ar: 'عملاء محتملون' }
      },
      {
        value: { en: '877', ar: '877' },
        label: { en: 'App campaign clicks', ar: 'نقرات حملات التطبيق' }
      },
      {
        value: { en: '2.81%', ar: '2.81%' },
        label: { en: 'Click rate', ar: 'نسبة النقر' }
      },
      {
        value: { en: '769.96 SAR', ar: '769.96 ريال' },
        label: { en: 'Ad spend', ar: 'الإنفاق الإعلاني' }
      }
    ],
    challenge: { en: 'The app needed two things at once: customers the team could call, and people opening the app page. The budget was only for testing.', ar: 'احتاج التطبيق إلى أمرين معاً: عملاء يتصل بهم الفريق، وزوار لصفحة التطبيق. وكانت الميزانية للاختبار فقط.' },
    did: { en: 'I started with a lead campaign in September, then moved to the app in December with a traffic campaign and one aimed at the Al Bahah region.', ar: 'بدأت بحملة لجمع العملاء في سبتمبر، ثم انتقلت إلى التطبيق في ديسمبر بحملة زيارات وحملة موجهة إلى منطقة الباحة.' },
    result: { en: '35 leads at SAR 16.35 each and 877 clicks to the app campaigns, from SAR 770 in total.', ar: '35 عميلاً محتملاً بتكلفة 16.35 ريال و877 نقرة لحملات التطبيق، من إنفاق إجمالي 770 ريالاً.' },
    learned: { en: 'App clicks were far cheaper, but a lead is a person the team can call. Decide which one you need before you compare prices.', ar: 'نقرات التطبيق أرخص بكثير، لكن العميل المحتمل شخص يمكن الاتصال به. حدد أيهما تحتاج قبل أن تقارن الأسعار.' },
    split: [
      {
        share: '74%',
        name: { en: 'September lead campaign', ar: 'حملة العملاء المحتملين في سبتمبر' },
        points: {
          en: [
            '35 leads at SAR 16.35',
            '23,858 impressions and 761 clicks'
          ],
          ar: [
            '35 عميلاً محتملاً بتكلفة 16.35 ريال',
            '23,858 ظهور و761 نقرة'
          ]
        }
      },
      {
        share: '26%',
        name: { en: 'December app campaigns', ar: 'حملات التطبيق في ديسمبر' },
        points: {
          en: [
            '605 clicks at SAR 0.17',
            '272 clicks at SAR 0.36 from the regional campaign'
          ],
          ar: [
            '605 نقرة بتكلفة 0.17 ريال',
            '272 نقرة بتكلفة 0.36 ريال من الحملة الموجهة للمنطقة'
          ]
        }
      }
    ]
  }
];
