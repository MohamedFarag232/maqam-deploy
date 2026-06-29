export interface ScentNote {
  name: string;
  nameAr: string;
  icon: string;
}

export interface Product {
  id: number;
  slug: string;
  nameEn: string;
  nameAr: string;
  brandEn: string;
  brandAr: string;
  family: string;
  familyAr: string;
  descriptionEn: string;
  descriptionAr: string;
  vibeEn: string;
  vibeAr: string;
  bestUseEn: string;
  bestUseAr: string;
  price: number;
  originalPrice: number;
  topNotes: ScentNote[];
  heartNotes: ScentNote[];
  baseNotes: ScentNote[];
  longevityHours: string;
  longevityRating: number;
  projectionLabel: string;
  projectionRating: number;
  overallRating: number;
  reviewCount: number;
  isLimitedStock: boolean;
  stockCount: number;
  viewerCount: number;
  bottleType: "sauvage" | "bleu" | "acqua" | "ysl";
  badge?: string;
  badgeAr?: string;
}

const products: Product[] = [
  {
    id: 1,
    slug: "dior-sauvage-edt",
    nameEn: "Dior Sauvage EDT",
    nameAr: "ديور سوفاج EDT",
    brandEn: "Christian Dior",
    brandAr: "كريستيان ديور",
    family: "Fresh Aromatic",
    familyAr: "عطري منعش",
    descriptionEn:
      "The global best seller. A raw, noble, and wild scent that balances rugged freshness with sophisticated masculinity. Loved by millions for its versatile, all-season wearability.",
    descriptionAr:
      "الأكثر مبيعاً عالمياً. عطر نبيل وبري يوازن بين الانتعاش الخشن والرجولة الراقية. محبوب من الملايين لتنوعه في كل المناسبات.",
    vibeEn: "Fresh, clean, alpha-masculine, versatile",
    vibeAr: "منعش، نظيف، ذكوري، متعدد الاستخدامات",
    bestUseEn: "University, Work, Daily Outings",
    bestUseAr: "الجامعة، العمل، التنزهات اليومية",
    price: 566,
    originalPrice: 720,
    topNotes: [
      { name: "Bergamot", nameAr: "البرغموت", icon: "🍋" },
      { name: "Pepper", nameAr: "الفلفل", icon: "🌶️" },
    ],
    heartNotes: [
      { name: "Lavender", nameAr: "اللافندر", icon: "💜" },
      { name: "Geranium", nameAr: "الجرانيوم", icon: "🌸" },
    ],
    baseNotes: [
      { name: "Ambroxan", nameAr: "الأمبروكسان", icon: "✨" },
      { name: "Cedar", nameAr: "الأرز", icon: "🌲" },
    ],
    longevityHours: "7–10",
    longevityRating: 4,
    projectionLabel: "Powerful",
    projectionRating: 4,
    overallRating: 4.8,
    reviewCount: 2847,
    isLimitedStock: true,
    stockCount: 5,
    viewerCount: 23,
    bottleType: "sauvage",
    badge: "🔥 Best Seller",
    badgeAr: "🔥 الأكثر مبيعاً",
  },
  {
    id: 2,
    slug: "bleu-de-chanel-edp",
    nameEn: "Bleu de Chanel EDP",
    nameAr: "بلو دو شانيل EDP",
    brandEn: "Chanel",
    brandAr: "شانيل",
    family: "Woody Aromatic",
    familyAr: "خشبي عطري",
    descriptionEn:
      "The essence of luxury. A masterpiece of pure elegance that transcends trends. Bleu de Chanel embodies the free and determined spirit of a man who chooses his own path.",
    descriptionAr:
      "جوهر الفخامة. تحفة من الأناقة الخالصة. بلو دو شانيل يجسّد روح الرجل الحر الذي يختار طريقه بإصرار.",
    vibeEn: "Pure luxury, sophisticated elegance, ultimate cleanliness",
    vibeAr: "فخامة خالصة، أناقة راقية، نظافة مطلقة",
    bestUseEn: "Business Meetings, Formal Events, Summer Nights",
    bestUseAr: "اجتماعات العمل، المناسبات الرسمية، ليالي الصيف",
    price: 649,
    originalPrice: 850,
    topNotes: [
      { name: "Grapefruit", nameAr: "الجريب فروت", icon: "🍊" },
      { name: "Lemon", nameAr: "الليمون", icon: "🍋" },
      { name: "Ginger", nameAr: "الزنجبيل", icon: "🫚" },
    ],
    heartNotes: [
      { name: "Incense", nameAr: "البخور", icon: "🕯️" },
    ],
    baseNotes: [
      { name: "Sandalwood", nameAr: "خشب الصندل", icon: "🪵" },
    ],
    longevityHours: "8–10",
    longevityRating: 5,
    projectionLabel: "Moderate to Heavy",
    projectionRating: 4,
    overallRating: 4.9,
    reviewCount: 3124,
    isLimitedStock: true,
    stockCount: 3,
    viewerCount: 31,
    bottleType: "bleu",
    badge: "⭐ Top Rated",
    badgeAr: "⭐ الأعلى تقييماً",
  },
  {
    id: 3,
    slug: "acqua-di-gio-profondo",
    nameEn: "Acqua di Giò Profondo",
    nameAr: "أكوا دي جيو بروفوندو",
    brandEn: "Giorgio Armani",
    brandAr: "جورجيو أرماني",
    family: "Marine Aquatic",
    familyAr: "بحري مائي",
    descriptionEn:
      "The deep ocean in a bottle. An intense aquatic fragrance that captures the raw power of the sea. Crisp, masculine, and deeply refreshing.",
    descriptionAr:
      "أعماق المحيط في قارورة. عطر مائي كثيف يلتقط القوة الخام للبحر. منعش، ذكوري، وعميق الانتعاش.",
    vibeEn: "Deep ocean breeze, intense crisp freshness, uplifting",
    vibeAr: "نسيم المحيط العميق، انتعاش حاد ومكثف، مرفوع المعنويات",
    bestUseEn: "Scorching Summer, Beach, Daytime",
    bestUseAr: "الصيف الحار، الشاطئ، النهار",
    price: 599,
    originalPrice: 780,
    topNotes: [
      { name: "Marine Notes", nameAr: "عطور بحرية", icon: "🌊" },
      { name: "Green Mandarin", nameAr: "اليوسفي الأخضر", icon: "🍏" },
    ],
    heartNotes: [
      { name: "Mimosa", nameAr: "الميموزا", icon: "🌼" },
    ],
    baseNotes: [
      { name: "Patchouli", nameAr: "الباتشولي", icon: "🌿" },
    ],
    longevityHours: "7–9",
    longevityRating: 4,
    projectionLabel: "Very Good",
    projectionRating: 4,
    overallRating: 4.7,
    reviewCount: 1983,
    isLimitedStock: false,
    stockCount: 12,
    viewerCount: 17,
    bottleType: "acqua",
    badge: "🌊 Summer Pick",
    badgeAr: "🌊 اختيار الصيف",
  },
  {
    id: 4,
    slug: "ysl-y-edp",
    nameEn: "YSL Y EDP",
    nameAr: "إيف سان لوران Y EDP",
    brandEn: "Yves Saint Laurent",
    brandAr: "إيف سان لوران",
    family: "Fresh Fruity",
    familyAr: "فاكهي منعش",
    descriptionEn:
      "The compliment magnet. Youthful, seductive, and intoxicatingly modern. YSL Y EDP is the fragrance that gets noticed — everywhere, every time.",
    descriptionAr:
      "مغناطيس الإطراء. شاب، مغري، وحديث بشكل مسكر. YSL Y هو العطر الذي يلفت الأنظار — في كل مكان، في كل وقت.",
    vibeEn: "Youthful, seductive, heavy compliment-getter",
    vibeAr: "شاب، مغري، يجلب الإطراء الكثير",
    bestUseEn: "University, Dates, Nightlife",
    bestUseAr: "الجامعة، المواعيد، الحياة الليلية",
    price: 549,
    originalPrice: 699,
    topNotes: [
      { name: "Apple", nameAr: "التفاح", icon: "🍎" },
      { name: "Bergamot", nameAr: "البرغموت", icon: "🍋" },
    ],
    heartNotes: [
      { name: "Sage", nameAr: "المريمية", icon: "🌿" },
    ],
    baseNotes: [
      { name: "Tonka Bean", nameAr: "حبة التونكا", icon: "🫘" },
      { name: "Amberwood", nameAr: "خشب العنبر", icon: "🪵" },
    ],
    longevityHours: "8–10",
    longevityRating: 5,
    projectionLabel: "Strong",
    projectionRating: 5,
    overallRating: 4.9,
    reviewCount: 2561,
    isLimitedStock: false,
    stockCount: 8,
    viewerCount: 19,
    bottleType: "ysl",
    badge: "💫 Compliment King",
    badgeAr: "💫 ملك الإطراء",
  },
];

export default products;
