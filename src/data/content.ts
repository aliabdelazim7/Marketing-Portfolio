import { adsManagerCaseStudies } from './adsManagerCaseStudies';

export type PlatformCategory = 'all' | 'meta' | 'google' | 'snapchat' | 'ecommerce' | 'b2b';

export interface CaseStudy {
  id: string;
  platform: 'meta' | 'google' | 'snapchat' | 'ecommerce' | 'b2b';
  category: string;
  categoryAr: string;
  title: string;
  titleAr: string;
  tagline: string;
  taglineAr: string;
  clientIndustry: string;
  clientIndustryAr: string;
  timeframe: string;
  timeframeAr: string;
  proofImage?: string;
  /** Where the capture comes from, when it is not the Ads Manager implied by `platform`. */
  proofSource?: { en: string; ar: string };
  /** Card preview ratio (width / height). When set, the preview shows the right side of the capture, where the metrics are. */
  proofAspect?: number;
  metrics: {
    label: string;
    labelAr: string;
    value: string;
    sublabel: string;
    sublabelAr: string;
  }[];
  challenge: string;
  challengeAr: string;
  strategy: string;
  strategyAr: string;
  campaignStructure: {
    funnelStage: string;
    funnelStageAr: string;
    objective: string;
    objectiveAr: string;
    budgetAllocation: string;
    tactics: string[];
    tacticsAr: string[];
  }[];
  /** The creative tab is hidden when testedFormats is missing. */
  creativeTesting: {
    hypothesis?: string;
    hypothesisAr?: string;
    testedFormats?: string[];
    testedFormatsAr?: string[];
    winningAsset?: string;
    winningAssetAr?: string;
    learning: string;
    learningAr: string;
  };
  resultsSummary: string;
  resultsSummaryAr: string;
  tags: string[];
}

export interface ExperienceItem {
  period: string;
  periodAr: string;
  role: string;
  roleAr: string;
  organization: string;
  organizationAr: string;
  type: string;
  typeAr: string;
  summary: string;
  summaryAr: string;
  highlights: string[];
  highlightsAr: string[];
}

export const caseStudiesList: CaseStudy[] = [
  {
    id: "google-ads-saudi",
    platform: "google",
    category: "Google Ads & Looker Studio Attribution",
    categoryAr: "إعلانات Google وتتبع Looker Studio (السعودية)",
    title: "55.8K SAR in Sales at 6.06x ROAS on Google Ads",
    titleAr: "مبيعات 55.8 ألف ريال بعائد 6.06x على إعلانات Google",
    tagline: "Laser-focused Performance Max and Search campaigns delivering 213+ high-value purchases in the Saudi market.",
    taglineAr: "حملات بحث وأداء أقصى (Performance Max) استهدفت نية الشراء في السوق السعودي، محققة 213 طلباً بعائد استثماري 6.06x.",
    clientIndustry: "E-Commerce & Retail (KSA)",
    clientIndustryAr: "تجارة إلكترونية وتجزئة (السوق السعودي)",
    timeframe: "Scale Phase (Looker Studio Verified)",
    timeframeAr: "مرحلة التوسع وتنمية المبيعات",
    proofImage: "/results/google-ads-scale.webp",
    metrics: [
      {
        label: "Sales Generated",
        labelAr: "إجمالي المبيعات المحققة",
        value: "55.8K ر.س",
        sublabel: "Looker Studio verified",
        sublabelAr: "موثقة بالكامل في Looker Studio",
      },
      {
        label: "Actual ROAS",
        labelAr: "عائد الإنفاق الفعلي (ROAS)",
        value: "606.03%",
        sublabel: "6.06x cash multiple",
        sublabelAr: "6.06 أضعاف الميزانية المنفقة",
      },
      {
        label: "Media Spend",
        labelAr: "إجمالي الإنفاق الإعلاني",
        value: "9,220 ر.س",
        sublabel: "Controlled auction spend",
        sublabelAr: "ميزانية منضبطة ومربحة",
      },
      {
        label: "Purchases",
        labelAr: "عمليات شراء مكتملة",
        value: "213+",
        sublabel: "High conversion rate",
        sublabelAr: "طلبات مؤكدة بنية شراء مرتفعة",
      },
    ],
    challenge:
      "The client needed aggressive sales expansion in the Saudi market through Google Ads, capturing high-intent searchers while strictly sustaining a minimum 350% ROAS threshold to protect profit margins.",
    challengeAr:
      "استهدف المتجر التوسع السريع في السوق السعودي عبر إعلانات Google واقتناص الباحثين ذوي نية الشراء العالية، مع اشتراط الحفاظ على عائد إعلاني لا يقل عن 350% ROAS لحماية هوامش الربح الصافية.",
    strategy:
      "Engineered an integrated Google Ads structure combining precision long-tail Search with asset-optimized Performance Max. Applied negative keyword filters and verified true transaction values with Looker Studio attribution.",
    strategyAr:
      "بناء هيكل حملات متكامل يجمع بين الكلمات الدلالية المحددة (Long-Tail Search) وحملات Performance Max المحدثة، مع تطبيق معايير استبعاد الكلمات غير المجدية والتحقق من القيمة الشرائية عبر Looker Studio.",
    campaignStructure: [
      {
        funnelStage: "High-Intent Google Search (65% Budget)",
        funnelStageAr: "حملات الكلمات الدلالية ذات نية الشراء المباشرة (65% من الميزانية)",
        objective: "Direct Purchase from Google Search Engine",
        objectiveAr: "شراء مباشر من نتائج محرك بحث Google",
        budgetAllocation: "65%",
        tactics: [
          "Targeting long-tail exact match keywords for high-converting commercial queries",
          "Ruthless negative keyword harvesting saving thousands in wasted clicks",
          "Ad copy featuring instant shipping badges and local payment options in KSA",
        ],
        tacticsAr: [
          "استهداف الكلمات الدلالية الدقيقة (Long-tail) الخاصة بموديلات المنتجات الأكثر طلباً",
          "تطبيق استبعاد صارم للكلمات السلبية لمنع هدر الميزانية في نقرات غير مجدية",
          "صياغة نصوص إعلانية تبرز خيارات الدفع المحلية والشحن السريع داخل المملكة",
        ],
      },
      {
        funnelStage: "Performance Max & Shopping Feed (35% Budget)",
        funnelStageAr: "حملات الأداء الأقصى والتسوق (Performance Max 35%)",
        objective: "Omnichannel Google Inventory Dominance",
        objectiveAr: "ظهور متعدد القنوات عبر Google Shopping واليوتيوب والشبكة الإعلانية",
        budgetAllocation: "35%",
        tactics: [
          "High-definition product catalog optimization with enriched title tags",
          "Value-based bidding strategy prioritizing high basket-value customers",
        ],
        tacticsAr: [
          "تحسين خلاصة المنتجات (Product Feed) بصور عالية الدقة وتصنيفات مفصلة",
          "تطبيق استراتيجية المزايدة القائمة على القيمة (Value-Based Bidding) لاستهداف السلات الأعلى سعراً",
        ],
      },
    ],
    creativeTesting: {
      hypothesis:
        "Long-tail keyword ad copies emphasizing same-day dispatch and official warranty in KSA will substantially outperform generic discount banners in conversion rate.",
      hypothesisAr:
        "التركيز على نصوص إعلانية تبرز سرعة الشحن والضمان المعتمد في السعودية سيتفوق بوضوح على الإعلانات الترويجية العامة في معدل التحويل والعائد.",
      testedFormats: [
        "Search ads with fast dispatch & warranty hooks vs. Generic discount ads",
        "Performance Max custom curated assets vs. Google automated scrape assets",
      ],
      testedFormatsAr: [
        "إعلانات بحث تركز على الضمان والتوصيل الفوري مقابل إعلانات خصومات تقليدية",
        "حملات Performance Max بأصول مخصصة ومنتقاة مقابل الأصول التلقائية",
      ],
      winningAsset:
        "Long-tail product search campaign paired with custom P-Max produced 213 conversions at 55.8K SAR sales and 606.03% ROAS.",
      winningAssetAr:
        "حملة البحث المباشر بالتوازي مع Performance Max حققت 213 عملية شراء بإيرادات 55,800 ريال وعائد 606.03% ROAS.",
      learning:
        "Google searchers in the Gulf market have immediate intent; answering pricing and dispatch transparently in the headline multiplies transaction velocity.",
      learningAr:
        "يتميز المستهلكون في السوق السعودي والخليجي بنية شراء فورية؛ إبراز السعر النهائي وضمان الشحن بوضوح في العنوان يضاعف معدل إتمام الطلبات.",
    },
    resultsSummary:
      "Generated 55,800 SAR in verified sales, 213+ purchases, and a 606.03% actual ROAS on a total spend of 9,220 SAR, fully documented in Looker Studio.",
    resultsSummaryAr:
      "تحقيق 55,800 ريال مبيعات مؤكدة، و213 طلب شراء مكتمل، وعائد 606.03% ROAS مقابل إنفاق 9,220 ريال فقط، موثقة بالكامل في Looker Studio.",
    tags: ["Google Ads", "KSA Market", "606% ROAS", "55.8K SAR", "Performance Max"],
  },
  {
    id: "meta-equipment-supplier",
    platform: "meta",
    category: "Heavy Equipment & Industrial Machinery (Meta)",
    categoryAr: "المعدات الثقيلة والآلات الصناعية ومضخات المياه (Meta)",
    title: "3,100+ WhatsApp Conversations at EGP 1.95 Each for an Equipment Supplier",
    titleAr: "أكثر من 3,100 محادثة بمتوسط 1.95 جنيه لمورّد معدات صناعية",
    tagline: "Direct-response video demonstrations showcasing heavy machinery, power saws, and water pumps to commercial buyers.",
    taglineAr: "استعراض عملي حي لقوة الآلات ومناشير الخشب ومضخات المياه حقق تدفقاً استثنائياً لطلبات الشراء والتوريد التجاري.",
    clientIndustry: "Heavy Machinery, Power Saws & Water Pumps",
    clientIndustryAr: "المعدات الثقيلة والآلات ومضخات المياه والمناشير",
    timeframe: "Scale Phase (Verified Results)",
    timeframeAr: "مرحلة التوسع ومضاعفة المبيعات",
    proofImage: "/results/meta-equipment-supplier.webp",
    metrics: [
      {
        label: "Buyer Conversations",
        labelAr: "محادثات الشراء المؤكدة",
        value: "3,100+",
        sublabel: "Across 11 active ad sets",
        sublabelAr: "عبر 11 مجموعة إعلانية رابحة",
      },
      {
        label: "Average Cost Per Message",
        labelAr: "متوسط تكلفة المحادثة",
        value: "1.95 ج.م",
        sublabel: "1.18 in the best ad set",
        sublabelAr: "1.18 في أفضل مجموعة إعلانية",
      },
      {
        label: "Verified Impressions",
        labelAr: "مرات الظهور الفعلية",
        value: "254,160",
        sublabel: "Massive engagement volume",
        sublabelAr: "ظهور مكثف وتفاعل يومي مرتفع",
      },
      {
        label: "Target Reach",
        labelAr: "الوصول للشرائح المستهدفة",
        value: "113,800",
        sublabel: "Unique Meta accounts",
        sublabelAr: "حسابات مستهدفة في النطاق الجغرافي",
      },
    ],
    challenge:
      "The client needed to drive an aggressive volume of daily purchase inquiries for heavy machinery, power saws, water pumps, and industrial equipment while maintaining extremely lean acquisition costs to maximize merchant margins.",
    challengeAr:
      "احتاج العميل إلى تدفق مكثف من طلبات الشراء والاستفسارات التجارية للآلات الثقيلة ومضخات المياه ومناشير الخشب والمعدات الصناعية، مع الحفاظ على تكلفة اقتناء منخفضة للغاية لحماية هوامش الربح.",
    strategy:
      "Structured a high-velocity messaging campaign separating top-performing localized video clips and price-anchor headlines. Isolated ad sets to eliminate budget cannibalization, scaling winning sets with 1,075 and 446 conversations down to 1.18 EGP and 1.26 EGP per conversation.",
    strategyAr:
      "هيكلة حملات محادثات استجابة سريعة تعتمد على مقاطع فيديو واقعية تبرز قوة الآلات على الطبيعة وتكلفتها التنافسية، مع عزل المجموعات الإعلانية وتوسيع المجموعات الرابحة التي حققت 1,075 و446 محادثة بتكلفة 1.18 و1.26 جنيه.",
    campaignStructure: [
      {
        funnelStage: "High-Volume Direct Acquisition (80% Budget)",
        funnelStageAr: "حملات الاستحواذ المباشر عالي الكثافة (80% من الميزانية)",
        objective: "Direct Purchase Messaging (Click-to-Chat)",
        objectiveAr: "محادثات شراء فوري عبر قنوات التراسل المباشر",
        budgetAllocation: "80%",
        tactics: [
          "Price-anchored direct-response messaging triggers",
          "Automated instant greeting qualifying order quantity and delivery city",
          "Continuous ad set rotation to protect top 1.18 EGP cost performance",
        ],
        tacticsAr: [
          "مقاطع فيديو بخطاف بصري سريع وعرض سعري صريح يحفز اتخاذ القرار الفوري",
          "رد تلقائي منظم لتأهيل المشتري وتحديد الكمية والمدينة بدقة",
          "تدوير مدروس للمحتوى الإعلاني للحفاظ على استقرار التكلفة القياسية (1.18 جنيه)",
        ],
      },
      {
        funnelStage: "Social Proof & Retargeting (20% Budget)",
        funnelStageAr: "تعزيز الثقة وإعادة الاستهداف (20% من الميزانية)",
        objective: "Page Visits & Review Reinforcement",
        objectiveAr: "زيارات الحساب وتوثيق تجارب العملاء السابقين",
        budgetAllocation: "20%",
        tactics: [
          "Page visit campaigns at 0.70 EGP per visit driving organic community trust",
          "Social proof testimonials from satisfied previous buyers",
        ],
        tacticsAr: [
          "حملات زيارات للحساب بتكلفة 0.70 جنيه لبناء المصداقية والتفاعل",
          "إعلانات تستعرض تقييمات المشترين وسرعة تسليم الشحنات للمحافظات",
        ],
      },
    ],
    creativeTesting: {
      hypothesis:
        "Direct product demonstrations highlighting immediate availability and clear pricing will produce significantly higher chat volume than aesthetic branding clips.",
      hypothesisAr:
        "مقاطع الفيديو العملية التي تستعرض المنتجات على الطبيعة مع السعر المباشر ستحقق معدل محادثات شراء أعلى بكثير من التصاميم الترويجية الجاهزة.",
      testedFormats: [
        "Unboxing and live physical product display vs. Static catalog photos",
        "Direct price hook ('Best price in Egypt') vs. Feature-driven hook",
      ],
      testedFormatsAr: [
        "مقاطع استعراض حي وتجربة للمنتج مقابل صور كتالوج ثابتة",
        "خطاف السعر التنافسي المباشر مقابل استعراض المواصفات العامة فقط",
      ],
      winningAsset:
        "Short live mobile demo video generated 1,075 messaging conversations at 1.18 EGP per chat, becoming the account flagship asset.",
      winningAssetAr:
        "مقطع فيديو تصوير حي وسريع للمنتج حقق 1,075 محادثة شراء بتكلفة 1.18 جنيه للمحادثة، ليصبح الأصل الإعلاني الأساسي للحساب.",
      learning:
        "In high-velocity commercial retail, transparent pricing and immediate product clarity eliminate friction and drive explosive purchase momentum.",
      learningAr:
        "في قطاع التجزئة والمنتجات سريعة الحركة، الشفافية التامة في السعر وتوضيح المنتج على الطبيعة يزيلان أي تردد لدى العميل ويحفزان الطلب الفوري.",
    },
    resultsSummary:
      "Delivered over 3,100 qualified customer conversations and 254K+ impressions on a total ad spend of just 6,351 EGP, averaging 1.95 EGP per chat (1.18 EGP in the best ad set).",
    resultsSummaryAr:
      "تحقيق أكثر من 3,100 محادثة شراء فعلية و254 ألف ظهور بميزانية إجمالية قدرها 6,351 جنيهاً، بمتوسط 1.95 جنيه للمحادثة، و1.18 جنيه في أفضل مجموعة إعلانية.",
    tags: ["Heavy Equipment", "Machinery & Tools", "1.95 EGP Avg CPL", "Commercial Scale", "Meta Ads"],
  },
  {
    id: "salla-ecommerce",
    proofSource: { en: "Salla Store Dashboard", ar: "لوحة متجر سلة" },
    platform: "ecommerce",
    category: "Salla Store & GCC Growth",
    categoryAr: "متجر سلة وتجارة إلكترونية (الخليج)",
    title: "SAR 120,797 in One Month From 458 Orders on Salla",
    titleAr: "120,797 ريال في شهر واحد من 458 طلباً على سلة",
    tagline: "Surpassing the 100K monthly milestone by +20,797 SAR through multi-channel acquisition and high-intent funnel conversion.",
    taglineAr: "تجاوز المستهدف الشهري بفائض 20,797+ ريال مع توجيه 25,943 زيارة شرائية عالية التحويل للمتجر.",
    clientIndustry: "E-Commerce Platform (Salla)",
    clientIndustryAr: "تجارة إلكترونية وتجزئة (منصة سلة - الخليج)",
    timeframe: "Monthly Record Phase",
    timeframeAr: "شهر المبيعات القياسي (سبتمبر)",
    proofImage: "/results/salla-ecommerce.webp",
    metrics: [
      {
        label: "Monthly Revenue",
        labelAr: "مبيعات سبتمبر القياسية",
        value: "120,797 ر.س",
        sublabel: "September peak record",
        sublabelAr: "رقم قياسي تاريخي في مبيعات المتجر",
      },
      {
        label: "Orders Delivered",
        labelAr: "طلبات مؤكدة ومستلمة",
        value: "458",
        sublabel: "Completed customer orders",
        sublabelAr: "طلبات ناجحة ومكتملة للمستهلكين",
      },
      {
        label: "Target Surpassed",
        labelAr: "تخطي المستهدف الشهري",
        value: "+20,797 ر.س",
        sublabel: "Goal: 100K (Hit 120.7K)",
        sublabelAr: "تجاوز هدف الـ 100 ألف بنسبة تتخطى 20%",
      },
      {
        label: "Store Visits",
        labelAr: "زيارات شرائية مستهدفة",
        value: "25,943",
        sublabel: "Qualified traffic volume",
        sublabelAr: "زيارات نوعية مستهدفة عبر الإعلانات",
      },
    ],
    challenge:
      "The store set an ambitious 100,000 SAR monthly revenue target. The challenge was acquiring high-converting buyers across the GCC while preventing cart abandonment and maintaining high Average Order Value (AOV).",
    challengeAr:
      "حدد المتجر مستهدفاً شهرياً طموحاً قدره 100,000 ريال. وكان التحدي الرئيسي استقطاب مشترين ذوي قدرة شرائية عالية في دول الخليج دون ارتفاع تكلفة الاستحواذ، والحد من السلات المتروكة على منصة سلة.",
    strategy:
      "Deployed a multi-stage acquisition architecture uniting direct-intent catalog promotions with cart-recovery sequences. Introduced bundle discounting and express shipping incentives that pushed September revenue to 120,797 SAR.",
    strategyAr:
      "تطبيق هيكل استقطاب متعدد المراحل يجمع بين إعلانات الكتالوج الموجهة وإعادة استهداف السلات المتروكة، مع تصميم عروض الحزم (Bundles) لرفع متوسط قيمة الطلب (AOV)، مما أدى لتجاوز المستهدف وتحقيق 120,797 ريال.",
    campaignStructure: [
      {
        funnelStage: "Top-of-Funnel Product Discovery (70% Budget)",
        funnelStageAr: "حملات اكتشاف المنتجات واستقطاب الزوار (70% من الميزانية)",
        objective: "Direct Store Traffic to Bestselling Catalogs",
        objectiveAr: "توجيه زيارات مستهدفة للمنتجات الأكثر طلباً",
        budgetAllocation: "70%",
        tactics: [
          "Dynamic product ads and short product demonstration videos on Meta",
          "Bundle promotions ('Buy 2 Get Free Express Shipping') boosting AOV",
        ],
        tacticsAr: [
          "إعلانات منتجات ديناميكية ومقاطع فيديو توضيحية سريعة على منصة Meta",
          "عروض الحزم التشجيعية (شراء قطعتين مع شحن سريع مجاني) لرفع متوسط قيمة الطلب",
        ],
      },
      {
        funnelStage: "Cart Abandonment & Retention (30% Budget)",
        funnelStageAr: "استرداد السلات المتروكة وحسم القرارات (30% من الميزانية)",
        objective: "Checkout Completion & Conversion Velocity",
        objectiveAr: "إتمام عمليات الدفع واستعادة المتسوقين المترددين",
        budgetAllocation: "30%",
        tactics: [
          "Dynamic catalog retargeting serving identical items browsed by customers",
          "Time-sensitive voucher code for shoppers abandoning at the checkout step",
        ],
        tacticsAr: [
          "إعلانات إعادة استهداف ديناميكية تعرض للمتسوق نفس المنتجات التي تفقدها",
          "رموز ترويجية محددة زمنياً لتشجيع المتسوقين في مرحلة الدفع النهائي",
        ],
      },
    ],
    creativeTesting: {
      hypothesis:
        "Short unboxing and practical application clips highlighting immediate benefits will convert substantially faster than isolated flat-lay studio product photos.",
      hypothesisAr:
        "مقاطع الفيديو التوضيحية التي تستعرض استخدام المنتج وفوائده المباشرة ستحقق معدل تحويل أعلى بكثير من صور الاستوديو الثابتة.",
      testedFormats: [
        "Live product in-use demonstrations vs. Polished graphic renders",
        "Free express shipping bundle hook vs. Percentage discount hook",
      ],
      testedFormatsAr: [
        "مقاطع تجربة عملية للمنتج أثناء الاستخدام مقابل صور جرافيك معالجة",
        "عرض حزمة المنتجات مع الشحن المجاني مقابل خصم النسبة المئوية",
      ],
      winningAsset:
        "Product demonstration video with bundle free-shipping trigger unlocked 458 orders and powered the record 120,797 SAR milestone.",
      winningAssetAr:
        "مقطع العرض التوضيحي للمنتج مع محفز الشحن المجاني للحزم حقق 458 طلباً وقاد المتجر لتحقيق إيرادات قياسية بلغت 120,797 ريال.",
      learning:
        "On Salla and GCC stores, frictionless checkout incentives and bundled value propositions immediately elevate basket size and shatter sales records.",
      learningAr:
        "في منصة سلة ومتاجر الخليج، تبسيط إجراءات الدفع وتقديم عروض القيمة المجمعة يرفعان سلة الشراء بصورة فورية ويكسران الحواجز البيعية.",
    },
    resultsSummary:
      "Generated 120,797.18 SAR in monthly revenue, 458 orders, and 25,943 store visits, exceeding the store's 100K target by +20% extra revenue.",
    resultsSummaryAr:
      "تحقيق 120,797.18 ريال إيرادات شهرية، و458 طلباً ناجحاً، و25,943 زيارة للمتجر، متجاوزاً مستهدف المبيعات بفائض يتخطى 20%.",
    tags: ["Salla", "E-Commerce", "120K SAR", "458 Orders", "GCC Market"],
  },
  {
    id: "shopify-usd-scale",
    proofSource: { en: "Ads Dashboard", ar: "لوحة الإعلانات" },
    platform: "ecommerce",
    category: "Shopify International E-Commerce",
    categoryAr: "متجر Shopify وتجارة دولية بالدولار",
    title: "$8,371 in Sales at 3.68x ROAS for a Shopify Store",
    titleAr: "مبيعات 8,371 دولار بعائد 3.68x لمتجر Shopify",
    tagline: "Scaling direct-to-consumer store acquisition on Shopify with $2,275 ad spend at a 3.68x ROAS.",
    taglineAr: "إدارة وتوسيع مبيعات متجر تجارة إلكترونية دولي بميزانية 2,275 دولار وعائد 3.68x.",
    clientIndustry: "International E-Commerce (Shopify)",
    clientIndustryAr: "تجارة إلكترونية دولية ومتاجر Shopify",
    timeframe: "Scale Phase Execution",
    timeframeAr: "مرحلة التوسع والمبيعات الدولية",
    proofImage: "/results/shopify-usd-scale.webp",
    metrics: [
      {
        label: "Total Sales",
        labelAr: "إجمالي المبيعات المؤكدة",
        value: "$8,371.57",
        sublabel: "In verified purchase value",
        sublabelAr: "مبيعات متجر Shopify بالدولار",
      },
      {
        label: "Purchase ROAS",
        labelAr: "العائد على الإنفاق (ROAS)",
        value: "3.68x",
        sublabel: "On $2,275 ad spend",
        sublabelAr: "بإنفاق 2,275 دولار",
      },
      {
        label: "Checkouts Started",
        labelAr: "سلات شراء مبدوءة",
        value: "725",
        sublabel: "High conversion momentum",
        sublabelAr: "بدء إجراءات الدفع ببيانات عملاء حقيقية",
      },
      {
        label: "Adds to Cart",
        labelAr: "إضافات إلى السلة",
        value: "1,028",
        sublabel: "High purchase intent",
        sublabelAr: "تفاعل شرائي مباشر مع العرض",
      },
    ],
    challenge:
      "The client needed to scale an international DTC Shopify store in USD under competitive bidding, keeping Customer Acquisition Cost (CPA) low to maintain strong gross margins.",
    challengeAr:
      "احتاج العميل إلى توسيع مبيعات متجر Shopify بالدولار الأمريكي في أسواق دولية شديدة المنافسة، مع إبقاء تكلفة الاستحواذ (CPA) في مستويات منضبطة لحماية هوامش الربح الإجمالية.",
    strategy:
      "Structured an Advantage+ Shopping Campaign (ASC) on Meta paired with short problem-solving UGC reels. Streamlined the Shopify checkout flow to minimize friction, driving 725 started checkouts and $8,371.57 revenue on $2,275 spend.",
    strategyAr:
      "تطبيق هيكل حملات Advantage+ Shopping متقدم على Meta مقترناً بمقاطع فيديو UGC تعالج اعتراضات الشراء، مع تحسين مسار الدفع على Shopify لتسهيل المعاملات.",
    campaignStructure: [
      {
        funnelStage: "Advantage+ Shopping Catalog Scale (75% Budget)",
        funnelStageAr: "حملات التوسع Advantage+ Shopping (ASC 75%)",
        objective: "Direct Checkout & Revenue Volume",
        objectiveAr: "مبيعات فورية وتحقيق أعلى قيمة شرائية",
        budgetAllocation: "75%",
        tactics: [
          "Dynamic creative testing combining top 3 UGC angles with product catalog",
          "Target CPA bid capping to prevent algorithm overspending in peak hours",
        ],
        tacticsAr: [
          "اختبارات إعلانية ديناميكية تدمج بين أفضل 3 زوايا لمقاطع UGC وكتالوج المنتجات",
          "تطبيق سقف المزايدة (Bid Capping) لمنع الخوارزمية من تجاوز تكلفة الشراء المستهدفة",
        ],
      },
      {
        funnelStage: "High-Intent Checkout Recovery (25% Budget)",
        funnelStageAr: "استرداد مسار الدفع وإتمام الطلبات (25% من الميزانية)",
        objective: "Converting 725 Initiated Checkouts",
        objectiveAr: "تحويل 725 مبادرة دفع إلى طلبات مكتملة",
        budgetAllocation: "25%",
        tactics: [
          "Exclusive first-order discount reminders for abandoned checkouts",
          "Reassurance messaging focusing on tracked international shipping and easy refunds",
        ],
        tacticsAr: [
          "تذكيرات بحوافز سعرية حصرية للسلات المتروكة في مرحلة الدفع",
          "رسائل طمأنة تركز على موثوقية الشحن الدولي وسياسة الاسترجاع السلسة",
        ],
      },
    ],
    creativeTesting: {
      hypothesis:
        "Videos addressing customer objections in the first 3 seconds will boost checkout progression rates by more than 40%.",
      hypothesisAr:
        "مقاطع الفيديو التي تجيب على مخاوف واعتراضات العميل في أول 3 ثوانٍ سترفع معدل الانتقال إلى صفحة الدفع بأكثر من 40%.",
      testedFormats: [
        "Immediate problem-solving video vs. Aesthetic lifestyle showcase",
        "Special bundle value hook vs. Single-item feature hook",
      ],
      testedFormatsAr: [
        "مقاطع تركز على حل المشكلة فوراً مقابل استعراض المنتجات بنمط الحياة العام",
        "خطاف القيمة المجمعة للحزم مقابل إبراز مزايا القطعة الفردية",
      ],
      winningAsset:
        "Problem-solving video with clear refund guarantee delivered 725 checkouts and $8,371.57 revenue at 3.68x ROAS.",
      winningAssetAr:
        "مقطع حل المشكلة مع إبراز ضمان الاسترجاع حقق 725 مبادرة دفع وإيرادات بلغت $8,371.57 بعائد 3.68x ROAS.",
      learning:
        "In international USD stores, eliminating post-click anxiety around shipping reliability and product fit is the primary multiplier for scaling budget.",
      learningAr:
        "في المتاجر الدولية ذات التعامل بالدولار، إزالة قلق المتسوق من كفاءة الشحن ومطابقة المنتج هي الرافعة الأساسية لتوسيع الميزانيات بأمان.",
    },
    resultsSummary:
      "Secured $8,371.57 in purchase value, 1,028 adds to cart, and 725 checkouts at 3.68x ROAS on $2,275 ad spend.",
    resultsSummaryAr:
      "تحقيق مبيعات مؤكدة بقيمة $8,371.57، و1,028 إضافة إلى السلة، و725 مبادرة دفع بعائد 3.68x ROAS مقابل إنفاق إعلاني قدره $2,275.",
    tags: ["Shopify", "USD E-Commerce", "$8.3K Sales", "3.68x ROAS", "Advantage+"],
  },
  {
    id: "google-ads-q4",
    platform: "google",
    category: "Google Ads & Holiday Scaling",
    categoryAr: "إعلانات Google وتوسيع مبيعات موسم Q4",
    title: "SAR 10.8K in Sales at 7.40x ROAS in the Q4 Sale Season",
    titleAr: "مبيعات 10.8 ألف ريال بعائد 7.40x في موسم تخفيضات نهاية العام",
    tagline: "Capitalizing on peak holiday buyer demand with razor-sharp CPCs under 0.50 SAR and high-converting search intent.",
    taglineAr: "استثمار موسم التخفيضات بحملات بحثية مركزة حققت تكلفة نقرة أقل من 0.50 ريال وعائد استثماري 7.4x.",
    clientIndustry: "E-Commerce (Q4 Holiday Scale)",
    clientIndustryAr: "تجارة إلكترونية (موسم تخفيضات نهاية العام Q4)",
    timeframe: "Q4 Holiday Season",
    timeframeAr: "موسم التخفيضات والربع الأخير",
    proofImage: "/results/google-ads-q4.webp",
    metrics: [
      {
        label: "Peak Actual ROAS",
        labelAr: "أعلى عائد ROAS محقق",
        value: "740.10%",
        sublabel: "7.4x cash return",
        sublabelAr: "7.4 أضعاف الميزانية المنفقة",
      },
      {
        label: "Campaign Sales",
        labelAr: "مبيعات موسم التخفيضات",
        value: "10.8K ر.س",
        sublabel: "High conversion volume",
        sublabelAr: "إيرادات مؤكدة عبر الحملة",
      },
      {
        label: "Lean Ad Cost",
        labelAr: "الميزانية المنفقة",
        value: "1,460 ر.س",
        sublabel: "High profitability",
        sublabelAr: "إنفاق مركز عالي المردود والربحية",
      },
    ],
    challenge:
      "During peak Q4 holiday shopping, Google Ads auction CPCs spike drastically. The challenge was securing substantial sales volume without entering costly bidding wars against larger competitors.",
    challengeAr:
      "خلال موسم الربع الأخير (Q4)، ترتفع تكلفة المزايدة (CPC) على إعلانات Google بصورة حادة. تمثل التحدي في تحقيق حجم مبيعات قوي دون الانزلاق إلى مزايدات مكلفة مع المنافسين الكبار.",
    strategy:
      "Captured specific commercial long-tail keywords that competitors overlooked. Implemented automated Target ROAS bidding paired with seasonal promotion extensions, reaching a 740.10% ROAS.",
    strategyAr:
      "اقتناص الكلمات الدلالية النوعية ذات النية الشرائية الصريحة التي يغفل عنها المنافسون، وتطبيق استراتيجية Target ROAS التلقائية مع إضافات العروض الموسمية، مما حقق عائد 740.10%.",
    campaignStructure: [
      {
        funnelStage: "Holiday Promotion Search Ads (80% Budget)",
        funnelStageAr: "حملات البحث لعروض التخفيضات (80% من الميزانية)",
        objective: "Direct Sales from Holiday Gift Searchers",
        objectiveAr: "حصد مبيعات مباشرة من الباحثين عن عروض التخفيضات",
        budgetAllocation: "80%",
        tactics: [
          "Countdown timers and promotion extensions highlighting seasonal deal deadlines",
          "Exact match keyword grouping for high-converting gift and holiday queries",
        ],
        tacticsAr: [
          "استخدام إضافات العروض الترويجية والعد التنازلي لإبراز المهل الزمنية للعروض",
          "استهداف الكلمات الدلالية المطابقة تماماً لمنتجات الهدايا والتخفيضات الموسمية",
        ],
      },
      {
        funnelStage: "Deal Retargeting (20% Budget)",
        funnelStageAr: "إعادة استهداف زوار العروض (20% من الميزانية)",
        objective: "Closing Hesitant Cart Visitors",
        objectiveAr: "حسم قرارات الشراء قبل انتهاء فترة الخصم",
        budgetAllocation: "20%",
        tactics: [
          "Dynamic search ads retargeting shoppers who browsed discount landing pages",
          "Stock scarcity triggers for top-selling holiday inventory",
        ],
        tacticsAr: [
          "إعلانات بحث ديناميكية لإعادة استهداف الزوار الذين تفقدوا صفحات التخفيضات",
          "تنبيهات بمحدودية المخزون المتاح للمنتجات الأكثر طلباً",
        ],
      },
    ],
    creativeTesting: {
      hypothesis:
        "Explicit discount percentage tags and countdown timers inside Google headlines will increase CTR by 30%+ and lower CPC by increasing Ad Quality Score.",
      hypothesisAr:
        "إبراز نسب الخصم المباشرة وإضافات الترويج داخل نصوص إعلانات Google سيرفع معدل النقر (CTR) ويخفض تكلفة النقرة عبر تحسين نقاط جودة الإعلان.",
      testedFormats: [
        "Search ads with explicit strikethrough pricing vs. Standard text copy",
        "Urgency countdown headlines vs. General product feature headlines",
      ],
      testedFormatsAr: [
        "إعلانات بحث تتضمن أسعار الخصم المشطوبة مقابل النصوص الوصفية التقليدية",
        "عناوين تركز على محدودية الوقت المتبقي مقابل عناوين مزايا المنتجات العامة",
      ],
      winningAsset:
        "Countdown search copy with transparent shipping discount unlocked a peak 740.10% ROAS.",
      winningAssetAr:
        "نص البحث المقترن بالعد التنازلي وتخفيض الشحن حقق أعلى عائد استثماري بلغ 740.10% ROAS.",
      learning:
        "During high-competition seasons, precision intent targeting combined with transparent price offers in the title secures high ROAS at fractional CPCs.",
      learningAr:
        "خلال مواسم المنافسة الإعلانية الشرسة، يؤدي الاستهداف الدقيق لنوايا البحث المقترن بعروض واضحة في العنوان إلى تحقيق أعلى عائد بأقل تكلفة ممكنة.",
    },
    resultsSummary:
      "Delivered a 740.10% ROAS and 10,800 SAR in revenue on just 1,460 SAR ad spend.",
    resultsSummaryAr:
      "تحقيق عائد 740.10% ROAS وإيرادات قدرها 10,800 ريال مقابل إنفاق إعلاني 1,460 ريال فقط.",
    tags: ["Google Ads", "740% ROAS", "Q4 Scale", "E-Commerce"],
  },
  {
    id: "meta-software-company",
    platform: "meta",
    category: "Enterprise Software & Tech Solutions",
    categoryAr: "الأنظمة البرمجية والمواقع وتطبيقات الهاتف (Meta)",
    title: "740+ Business Enquiries for a Software Company",
    titleAr: "أكثر من 740 استفساراً لشركة برمجيات",
    tagline: "High-intent B2B messaging campaigns generating qualified corporate leads for management software, web platforms, and mobile apps.",
    taglineAr: "حملات استجابة مباشرة لاستقطاب الشركات وأصحاب الأعمال الراغبين في برمجة وتطوير أنظمة إدارية ومواقع وتطبيقات ذكية.",
    clientIndustry: "Enterprise Software, Web & App Development",
    clientIndustryAr: "تطوير الأنظمة البرمجية والمواقع وتطبيقات الجوال",
    timeframe: "Scaling Campaign Execution",
    timeframeAr: "إدارة وتوسيع استفسارات التعاقد للأنظمة",
    proofImage: "/results/meta-software-company.webp",
    metrics: [
      {
        label: "Business Inquiries",
        labelAr: "محادثات واستفسارات الشركات",
        value: "740+",
        sublabel: "Across 11 campaigns",
        sublabelAr: "عبر 11 حملة إعلانية منظمة",
      },
      {
        label: "Flagship Campaign CPA",
        labelAr: "تكلفة المحادثة بالحملة الرئيسية",
        value: "23.90 ج.م",
        sublabel: "431 chats on top set",
        sublabelAr: "431 محادثة بأكبر حملة منفردة",
      },
      {
        label: "Total Impressions",
        labelAr: "إجمالي مرات الظهور",
        value: "103,751",
        sublabel: "Delivered to decision-makers",
        sublabelAr: "وصول موثوق لصناع القرار والشركات",
      },
      {
        label: "Target Accounts Reached",
        labelAr: "الوصول الفريد للشركات",
        value: "51,817",
        sublabel: "High commercial penetration",
        sublabelAr: "أصحاب أعمال وشركات مهتمة بالحلول التقنية",
      },
    ],
    challenge:
      "The technology firm required a consistent pipeline of enterprise inquiries for custom management systems, web applications, and digital platforms while keeping acquisition costs competitive in a crowded B2B tech space.",
    challengeAr:
      "تطلب التوسع في استقطاب تعاقدات الشركات للأنظمة البرمجية وتطوير المواقع والتطبيقات بناء محرك إعلاني مستدام يولد استفسارات نوعية من صناع القرار وأصحاب الشركات دون تضخم تكلفة المحادثة.",
    strategy:
      "Engineered an account structure showcasing interactive system demos, UI dashboards, and business problem-solving angles. Scaled the winning tech system campaign to 431 qualified inquiries at 23.91 EGP, maintaining steady acquisition across secondary campaign sets.",
    strategyAr:
      "هيكلة حملات موجهة تبرز مميزات لوحات التحكم والأنظمة الإدارية وتطبيقات الهواتف، مع توضيح أثر التحول الرقمي في أتمتة العمليات. تم توسيع المجموعة الرابحة لتسجيل 431 محادثة بتكلفة 23.91 جنيهاً مع استقرار تام للمجموعات المساندة.",
    campaignStructure: [
      {
        funnelStage: "Software Systems & Digital Solutions Launch (60% Budget)",
        funnelStageAr: "إطلاق حملات الأنظمة البرمجية والحلول الرقمية (60% من الميزانية)",
        objective: "Direct Business Inquiries for Systems & Apps",
        objectiveAr: "محادثات مباشرة لطلب عروض أسعار الأنظمة والتطبيقات",
        budgetAllocation: "60%",
        tactics: [
          "Video demonstrations of interactive web portals, ERP dashboards, and mobile app workflows",
          "Automated conversational prompts qualifying business type, project scope, and timeline",
          "Scaling daily budget smoothly without cost spikes to maintain steady high-intent pipeline",
        ],
        tacticsAr: [
          "مقاطع توضيحية لواجهات الأنظمة الإدارية، بوابات الويب، وميزات تطبيقات الهاتف الذكي",
          "أسئلة تأهيلية آلية لمعرفة نوع نشاط الشركة، وحجم المنظومة المطلوبة، والجدول الزمني",
          "تدرج متزن في رفع الميزانية اليومية مع ثبات تكلفة الاستحواذ لضمان تدفق مستمر للطلبات",
        ],
      },
      {
        funnelStage: "System Proof & Retargeting (40% Budget)",
        funnelStageAr: "نماذج الأعمال والاستشارات التقنية وإعادة الاستهداف (40% من الميزانية)",
        objective: "Consultation Booking & Scope Definition",
        objectiveAr: "حجز استشارات تقنية وتحديد مواصفات المشروعات البرمجية",
        budgetAllocation: "40%",
        tactics: [
          "Case walkthroughs demonstrating system speed, enterprise security, and workflow automation",
          "Retargeting business page admins and founders who engaged with initial demo reels",
        ],
        tacticsAr: [
          "استعراض كفاءة الأنظمة وسرعتها وأمان قواعد البيانات وحلول أتمتة العمليات للشركات",
          "إعادة استهداف مسؤولي الشركات ورواد الأعمال الذين تفاعلوا مع استعراض الأنظمة",
        ],
      },
    ],
    creativeTesting: {
      hypothesis:
        "Demonstrating live dashboard walkthroughs with real-time operational features will convert enterprise buyers faster than abstract tech graphics or generic IT banners.",
      hypothesisAr:
        "استعراض لوحات التحكم التفاعلية للأنظمة البرمجية بالفيديو الحي سيتفوق بوضوح على التصاميم الفنية الثابتة والشعارات التقنية العامة في معدل التحويل.",
      testedFormats: [
        "Live screen demonstration of ERP & app features vs. Static vector IT banners",
        "Operational ROI and automation hook vs. Feature list hook",
      ],
      testedFormatsAr: [
        "تسجيل فيديو حي لتجربة استخدام النظام واللوحات الإدارية مقابل صور جرافيك ثابتة",
        "خطاف أتمتة الأعمال وتوفير تكاليف التشغيل مقابل استعراض الخصائص البرمجية فقط",
      ],
      winningAsset:
        "The dynamic dashboard walkthrough showcasing operational automation delivered 431 high-intent inquiries at 23.91 EGP, establishing a steady client pipeline.",
      winningAssetAr:
        "مقطع استعراض لوحة التحكم وحلول أتمتة الشركات حقق 431 محادثة عمل مؤهلة بتكلفة 23.91 جنيهاً للمحادثة.",
      learning:
        "B2B technology buyers invest in clarity, intuitive UI, and operational savings. Showing functional software systems in real use removes friction and closes contracts.",
      learningAr:
        "عملاء الأنظمة البرمجية والشركات يستثمرون في سهولة الاستخدام وتوفير الوقت؛ إظهار النظام عملياً يزيل كل الشكوك التقنية ويحفز التعاقد.",
    },
    resultsSummary:
      "Generated over 740 qualified business inquiries for custom systems, apps, and web development, delivering 103,751 impressions across 19,290 EGP ad spend.",
    resultsSummaryAr:
      "تحقيق أكثر من 740 محادثة واستفسار تجاري لشركات لطلب أنظمة برمجية ومواقع وتطبيقات، مع أكثر من 103 آلاف ظهور لصناع القرار بميزانية 19,290 جنيهاً.",
    tags: ["Tech Systems", "Web & App Development", "B2B Software", "740+ Inquiries", "Meta Ads"],
  },
  {
    id: "meta-web-app-agency",
    platform: "b2b",
    category: "Enterprise Software & Web Development (B2B)",
    categoryAr: "تطوير الأنظمة البرمجية والمواقع والتطبيقات (B2B)",
    title: "160+ Conversations for a Web and App Agency, From EGP 3.84 Each",
    titleAr: "أكثر من 160 محادثة لوكالة مواقع وتطبيقات، تبدأ من 3.84 جنيه",
    tagline: "Direct B2B acquisition campaigns connecting business owners and founders with custom tech architecture and application development.",
    taglineAr: "حملات استقطاب موجهة ربطت أصحاب المشاريع والشركات بحلول الأنظمة البرمجية، وتطوير مواقع الويب وتطبيقات الهاتف المخصصة.",
    clientIndustry: "Enterprise Software, Web & Mobile App Solutions",
    clientIndustryAr: "تطوير البرمجيات، الأنظمة المؤسسية وتطبيقات الهاتف",
    timeframe: "Service Acquisition Campaign",
    timeframeAr: "حملات استقطاب طلبات الأنظمة والتطوير",
    proofImage: "/results/meta-web-app-agency.webp",
    metrics: [
      {
        label: "Lowest Chat Cost",
        labelAr: "أقل تكلفة محادثة عميل",
        value: "3.84 ج.م",
        sublabel: "24 chats on agile test set",
        sublabelAr: "في مجموعة الاختبار السريعة",
      },
      {
        label: "Main Ad Set CPA",
        labelAr: "تكلفة المحادثة بالحملة الرئيسية",
        value: "8.77 ج.م",
        sublabel: "72 high-intent client inquiries",
        sublabelAr: "72 محادثة شركة جادة لطلب أنظمة",
      },
      {
        label: "Verified Impressions",
        labelAr: "مرات الظهور الإعلاني",
        value: "81,642",
        sublabel: "Targeting corporate executives",
        sublabelAr: "ظهور مخصص لمؤسسي الشركات ومديري الأعمال",
      },
      {
        label: "Decision-Makers Reached",
        labelAr: "الوصول لصناع القرار",
        value: "26,351",
        sublabel: "High-value commercial reach",
        sublabelAr: "أصحاب مشاريع وقيادات تقنية",
      },
    ],
    challenge:
      "Tech agencies and custom software developers often experience high acquisition costs on Meta when seeking corporate clients, frequently attracting non-serious inquiries.",
    challengeAr:
      "تواجه شركات تطوير البرمجيات والأنظمة ارتفاعاً ملحوظاً في تكلفة الاستحواذ (CPA) عند استهداف عملاء الشركات (B2B)، مع تحدي فرز الاستفسارات غير الجادة.",
    strategy:
      "Crafted an agile testing structure combining real tech system demonstrations with high-intent consultation offers. The best ad sets reached 72 enterprise conversations at 8.77 EGP and 24 conversations at 3.84 EGP per message.",
    strategyAr:
      "بناء استراتيجية إعلانية تجمع بين استعراض كفاءة الأنظمة البرمجية ونماذج التطبيقات، مع فتح قناة استشارة تقنية مباشرة. حققت المجموعات الرابحة نتائج استثنائية: 72 محادثة بتكلفة 8.77 جنيه و24 محادثة بتكلفة 3.84 جنيه فقط.",
    campaignStructure: [
      {
        funnelStage: "System Portfolio & Development Inquiries (75% Budget)",
        funnelStageAr: "استعراض الحلول البرمجية وتوليد طلبات التطوير (75% من الميزانية)",
        objective: "Technical Consultation & Project Scoping",
        objectiveAr: "محادثات استشارة تقنية وتحديد نطاق المشروعات",
        budgetAllocation: "75%",
        tactics: [
          "Short product demos showing custom business systems, APIs, and mobile app UI",
          "Targeting startup founders, business owners, and corporate technology heads",
          "Direct message CTA for project scoping and architecture assessment",
        ],
        tacticsAr: [
          "مقاطع توضيحية سريعة لحلول الأنظمة البرمجية، بوابات الدفع، وتطبيقات الهاتف الذكي",
          "استهداف مؤسسي الشركات الناشئة، أصحاب الأعمال، والمسؤولين التنفيذيين",
          "دعوة واضحة للمحادثة لتقييم الاحتياجات التقنية وتحديد مواصفات المشروع",
        ],
      },
      {
        funnelStage: "Tech Credibility & Social Proof (25% Budget)",
        funnelStageAr: "بناء الثقة التقنية والتفاعل (25% من الميزانية)",
        objective: "Authority Building & Interactive Demonstrations",
        objectiveAr: "ترسيخ المكانة التقنية وتوثيق سابقة الأعمال",
        budgetAllocation: "25%",
        tactics: [
          "Generated 490 high-intent engagements at 3.82 EGP",
          "Reinforcing technical expertise, system stability, and development standards",
        ],
        tacticsAr: [
          "توليد 490 تفاعلاً نوعياً على المنشورات بتكلفة 3.82 جنيه للتفاعل",
          "استعراض معايير جودة الكود، حماية البيانات، واستقرار الأنظمة التقنية",
        ],
      },
    ],
    creativeTesting: {
      hypothesis:
        "Directly showcasing practical software architecture and business automation value will outperform abstract 3D mockups or generic IT slogans.",
      hypothesisAr:
        "استعراض القيمة العملية لأتمتة العمليات والأنظمة الذكية سيتفوق بوضوح على التصاميم التقنية العامة والشعارات المجردة.",
      testedFormats: [
        "Functional tech system walkthrough vs. Abstract graphic banners",
        "Free technical scoping call offer vs. General service catalog",
      ],
      testedFormatsAr: [
        "استعراض تفاعلي عملي للنظام والواجهات مقابل التصاميم الجرافيكية الثابتة",
        "عرض جلسة تقييم ومواصفات تقنية للمشروع مقابل قوائم الخدمات التقليدية",
      ],
      winningAsset:
        "The functional system demo generated 72 qualified corporate chats at 8.77 EGP, proving enterprise buyers value visible software competence.",
      winningAssetAr:
        "مقطع العرض التوضيحي للأنظمة والحلول التقنية حقق 72 محادثة لصناع قرار بتكلفة 8.77 جنيه للمحادثة.",
      learning:
        "B2B software clients do not purchase vague promises; they invest in demonstrated technical capability and reliable business automation.",
      learningAr:
        "عملاء البرمجيات والأنظمة B2B لا يبحثون عن وعود عامة، بل يستثمرون في الكفاءة التقنية المثبتة وحلول أتمتة الأعمال الموثوقة.",
    },
    resultsSummary:
      "Generated over 160 corporate conversations, 81,642 impressions, and 490 engagements at costs as low as 3.84 EGP.",
    resultsSummaryAr:
      "تحقيق أكثر من 160 محادثة تجارية مع شركات ورواد أعمال، و81 ألف ظهور، و490 تفاعلاً موثقاً بتكلفة تبدأ من 3.84 جنيه للمحادثة.",
    tags: ["Enterprise Software", "Web & App Development", "Tech Systems", "3.84 EGP Chat", "B2B Inquiries"],
  },
  ...adsManagerCaseStudies,
];

export const experienceTimeline: ExperienceItem[] = [
  {
    period: "Jul 2024 — Present",
    periodAr: "يوليو 2024 — حتى الآن",
    role: "Freelance Performance Marketer & Media Buyer",
    roleAr: "أخصائي تسويق أداء وميديا باير حر (Freelance Performance Marketer)",
    organization: "Upwork & Independent Client Accounts (GCC & Egypt)",
    organizationAr: "منصة Upwork وعملاء مستقلون (السعودية، الإمارات ومصر)",
    type: "Freelance • Remote (Rising Talent)",
    typeAr: "عمل حر • عن بُعد (Rising Talent)",
    summary:
      "Managing high-ROAS paid acquisition campaigns for e-commerce stores (Salla, Shopify) and retail brands across the GCC and Egypt. Specializing in CBO scaling, direct-response video creative, and server-side CAPI tracking.",
    summaryAr:
      "إدارة وتوسيع منظومات الإعلانات الممولة لمتاجر التجارة الإلكترونية (Shopify، سلة) والأنشطة التجارية في السعودية والخليج ومصر. التخصص في توسيع ميزانيات CBO، تتبع الخادم CAPI، وحملات الرسائل البيعية المباشرة.",
    highlights: [
      "Delivered 120,797 SAR in verified monthly revenue for a Saudi perfume store",
      "Achieved a record efficiency benchmark of 1.18 EGP (~$0.02) cost per qualified buyer conversation",
      "Scaled international Shopify e-commerce sales generating $8,370+ USD with a 3.68x ROAS",
      "Awarded Rising Talent status on Upwork for consistent client satisfaction and high technical delivery",
    ],
    highlightsAr: [
      "تحقيق مبيعات قياسية بلغت 120,797 ر.س لمتجر عطور سعودي",
      "تسجيل تكلفة قياسية 1.18 ج.م للمحادثة البيعية في أفضل مجموعة إعلانية بالسوق المصري",
      "تحقيق أكثر من 8,370 دولار مبيعات لمتجر Shopify دولي بعائد استثماري 3.68x",
      "الحصول على شارة موهبة صاعدة (Rising Talent) على منصة Upwork للتميز في التنفيذ والجودة",
    ],
  },
  {
    period: "Jul 2026 — Oct 2026",
    periodAr: "يوليو 2026 — أكتوبر 2026",
    role: "Media Buyer",
    roleAr: "ميديا باير (Media Buyer)",
    organization: "Assemat Al-Kawn for Elevators (عاصمة الكون للمصاعد)",
    organizationAr: "شركة عاصمة الكون للمصاعد",
    type: "Full-time • On-site",
    typeAr: "دوام كامل • حضوري (المنصورة)",
    summary:
      "Managed end-to-end Meta Ads campaigns for high-ticket commercial elevator installation services, focusing on B2B lead generation, qualification, and landing page conversion optimization.",
    summaryAr:
      "إدارة حملات Meta Ads المتكاملة لخدمات تركيب وتوريد المصاعد ذات القيمة المرتفعة (High-Ticket B2B)، مع التركيز على توليد وتأهيل العملاء التجاريين وتحسين مسارات التحويل لصفحات الهبوط.",
    highlights: [
      "Planned and tested 12+ creative variations to identify high-converting angles and audience segments",
      "Generated 60+ qualified WhatsApp inquiries from contractors, real estate developers, and villa owners",
      "Reduced Cost Per Lead (CPL) by 18% through audience refinement and conversion path optimization",
      "Collaborated on landing page CRO and direct-response messaging to maximize inquiry quality",
    ],
    highlightsAr: [
      "تخطيط واختبار أكثر من 12 قالباً وزاوية إعلانية لاكتشاف أفضل الرسائل والجمهور المستهدف",
      "توليد أكثر من 60 محادثة واستفسار مؤهل عبر WhatsApp من مقاولين ومطوري عقارات وأصحاب فيلات",
      "خفض تكلفة العميل المحتمل (CPL) بنسبة 18% عبر تحسين مسارات التحويل وتدوير الإعلانات",
      "التعاون في تحسين صفحات الهبوط ومعدلات التحويل (CRO) لرفع جودة واستجابة العملاء",
    ],
  },
  {
    period: "Apr 2026 — Jul 2026",
    periodAr: "أبريل 2026 — يوليو 2026",
    role: "Media Buyer",
    roleAr: "ميديا باير لمنتجات التكنولوجيا والبرمجيات (Media Buyer)",
    organization: "CODEVER",
    organizationAr: "شركة CODEVER للحلول البرمجية",
    type: "Full-time • Remote",
    typeAr: "دوام كامل • عن بُعد",
    summary:
      "Managed and optimized Meta Ads campaigns for B2B technology products and SaaS software verticals, supporting scalable customer acquisition and pipeline growth.",
    summaryAr:
      "إدارة وتطوير الحملات الإعلانية الممولة لمنتجات التكنولوجيا والحلول البرمجية (B2B SaaS)، ودعم اقتناء العملاء وتوسيع قنوات المبيعات عبر قطاعات تقنية متعددة.",
    highlights: [
      "Conducted audience research and segmentation to improve campaign relevance and buyer intent",
      "Generated 75+ customer inquiry conversations through targeted Meta Ads messaging campaigns",
      "Monitored CTR, CPC, CPL, and conversion metrics daily to guide dynamic budget reallocation",
      "Developed and tested direct-response ad copy and creatives focused on solving core business pain points",
    ],
    highlightsAr: [
      "تجزئة دقيقة للجماهير وأبحاث تسويقية متعمقة لرفع صلة الإعلانات باحتياجات صناع القرار",
      "توليد أكثر من 75 محادثة واستفسار تجاري مؤهل عبر حملات رسائل Meta Ads الموجهة",
      "المراقبة اليومية لمؤشرات النقر والتكلفة (CTR, CPC, CPL) لإعادة توجيه الميزانية نحو المجموعات الرابحة",
      "صياغة واختبار نصوص وتصاميم إعلانية مباشرة تعالج التحديات التقنية لعملاء الشركات",
    ],
  },
  {
    period: "Dec 2025 — Apr 2026",
    periodAr: "ديسمبر 2025 — أبريل 2026",
    role: "WordPress Developer & CRO Specialist",
    roleAr: "مطور ووردبريس ومسؤول تحسين معدلات التحويل (CRO Specialist)",
    organization: "Black Eagle",
    organizationAr: "شركة Black Eagle",
    type: "Full-time • Hybrid (5 mos)",
    typeAr: "دوام كامل • حضوري وعن بُعد",
    summary:
      "Developed high-converting landing pages and optimized web performance specifically for paid advertising traffic. Implemented CRO principles, server-side security, and full tracking attribution.",
    summaryAr:
      "تطوير صفحات هبوط سريعة وموجهة خصيصاً لاستقبال الزيارات الإعلانية الممولة، مع التركيز على رفع معدلات التحويل (CRO)، أمان الخوادم، وربط أدوات التتبع الرقمي.",
    highlights: [
      "Built responsive, high-converting landing pages aligned with ad campaign hooks and customer journeys",
      "Achieved 90+ Google PageSpeed scores through advanced caching, code minification, and asset optimization",
      "Integrated and verified tracking architecture: Meta Pixel, Google Tag Manager, and custom conversion events",
      "Managed hosting infrastructure, firewalls, SSL security, and database migrations ensuring 99.9% uptime",
    ],
    highlightsAr: [
      "بناء وتطوير صفحات هبوط عالية التحويل متوافقة بدقة مع الرسائل الإعلانية للحملات الممولة",
      "تحقيق درجات سرعة 90+ على Google PageSpeed عبر استراتيجيات التخزين المؤقت وضغط الأصول",
      "ربط وتأكيد أدوات التتبع المتقدمة: Meta Pixel، Google Tag Manager، وأحداث التحويل المخصصة",
      "إدارة أمان الخوادم والاستضافات وشهادات SSL وقواعد البيانات لضمان استقرار العمليات بنسبة 99.9%",
    ],
  },
  {
    period: "Nov 2025 — Dec 2025",
    periodAr: "نوفمبر 2025 — ديسمبر 2025",
    role: "Web Development & Performance Optimization Intern",
    roleAr: "متدرب تطوير ويب وتحسين الأداء التقني",
    organization: "Mo Solutions LTD",
    organizationAr: "شركة Mo Solutions LTD",
    type: "Internship • Remote",
    typeAr: "تدريب عملي • عن بُعد",
    summary:
      "Engineered responsive WordPress layouts, boosted loading performance to 90+ on Google PageSpeed Insights, and hardened web security configurations.",
    summaryAr:
      "تطوير وتخصيص مواقع وصفحات ويب متجاوبة، رفع سرعات التحميل لمؤشرات 90+ على PageSpeed Insights، وتأمين البيئات البرمجية وشهادات الحماية الرقمية.",
    highlights: [
      "Developed and customized responsive Elementor Pro layouts ensuring cross-device UI/UX consistency",
      "Optimized images, CSS delivery, and asset caching strategies to minimize bounce rates for incoming visitors",
      "Configured SSL certificates, security plugins, and defenses against web vulnerabilities",
      "Integrated automated tools and custom CSS to streamline responsive web delivery",
    ],
    highlightsAr: [
      "تخصيص قوالب Elementor Pro متجاوبة تضمن التوافق التام عبر مختلف المتصفحات والأجهزة",
      "ضغط وتحسين أحجام الصور وملفات CSS لتقليل وقت التحميل وخفض معدلات الارتداد",
      "إعداد شهادات SSL وبروتوكولات الأمان لحماية المواقع من الثغرات البرمجية الشائعة",
      "دمج أدوات تسريع العمل البرمجي وأكواد CSS مخصصة لتسريع تجربة التصفح",
    ],
  },
];


