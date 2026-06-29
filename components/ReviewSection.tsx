"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const reviews = [
  {
    nameAr: "أحمد خالد",
    nameEn: "Ahmed K.",
    locationAr: "القاهرة",
    locationEn: "Cairo",
    rating: 5,
    textAr: "اشتريت ديور سوفاج وجاء بتغليف أنيق جداً. العطر أصلي 100% والثبات ممتاز. الكل بيسأل عليه!",
    textEn: "Got Dior Sauvage and it came in gorgeous packaging. 100% authentic, incredible longevity. Everyone asks about it!",
    product: "Dior Sauvage EDT",
    emoji: "😍",
  },
  {
    nameAr: "سارة محمود",
    nameEn: "Sara M.",
    locationAr: "الإسكندرية",
    locationEn: "Alexandria",
    rating: 5,
    textAr: "بلو دو شانيل هدية مثالية لزوجي. وصل سريع جداً وكان مغلف بشكل رائع. سأعود للطلب مرة أخرى بالتأكيد.",
    textEn: "Bleu de Chanel was a perfect gift for my husband. Arrived super fast in stunning packaging. Definitely ordering again.",
    product: "Bleu de Chanel EDP",
    emoji: "🥰",
  },
  {
    nameAr: "محمد عبدالله",
    nameEn: "Mohamed A.",
    locationAr: "الجيزة",
    locationEn: "Giza",
    rating: 5,
    textAr: "YSL Y هو بالضبط مغناطيس الإطراء كما وصفوه! استخدمته في موعد والنتائج كانت لا تصدق 😂",
    textEn: "YSL Y is literally a compliment magnet as described! Wore it on a date and the results were unbelievable 😂",
    product: "YSL Y EDP",
    emoji: "🔥",
  },
  {
    nameAr: "نور إبراهيم",
    nameEn: "Nour I.",
    locationAr: "المنصورة",
    locationEn: "Mansoura",
    rating: 5,
    textAr: "أكوا دي جيو مثالي للصيف. منعش جداً وثباته ممتاز. وصل في غاية الأناقة وبسعر أقل من السوق.",
    textEn: "Acqua di Giò is perfect for summer. So fresh and great longevity. Arrived beautifully and cheaper than local stores.",
    product: "Acqua di Giò Profondo",
    emoji: "🌊",
  },
  {
    nameAr: "عمر فتحي",
    nameEn: "Omar F.",
    locationAr: "طنطا",
    locationEn: "Tanta",
    rating: 4,
    textAr: "خدمة رائعة وتوصيل سريع. العطر أصلي ومضمون. سعر مناسب مقارنة بالسوق. شكراً مَقام!",
    textEn: "Great service and fast delivery. Authentic fragrance. Competitive price. Thank you MAQAM!",
    product: "Dior Sauvage EDT",
    emoji: "👌",
  },
  {
    nameAr: "ريم حسن",
    nameEn: "Reem H.",
    locationAr: "أسيوط",
    locationEn: "Assiut",
    rating: 5,
    textAr: "سبحان الله على روعة بلو دو شانيل. ريحة مميزة جداً وفاخرة. كل من شمه طلب منه. أنصح به بشدة!",
    textEn: "Bleu de Chanel is absolutely divine. Distinctive and luxurious. Everyone who smells it asks about it. Highly recommend!",
    product: "Bleu de Chanel EDP",
    emoji: "💫",
  },
];

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={11} className={i <= rating ? "text-gold fill-gold" : "text-white/20"} />
      ))}
    </div>
  );
}

export default function ReviewSection() {
  const { isAr, t } = useLanguage();

  return (
    <section className="py-24 bg-midnight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold/60 text-xs tracking-[0.3em] uppercase font-medium block mb-3">
            {t("آراء عملائنا", "Customer Reviews")}
          </span>
          <h2
            className="text-white text-4xl md:text-5xl font-bold"
            style={{ fontFamily: isAr ? "Tajawal, serif" : "'Cormorant Garamond', serif" }}
          >
            {t("ماذا يقول عملاؤنا؟", "What Our Clients Say")}
          </h2>
          {/* Overall rating */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((i) => (
                <Star key={i} size={20} className="text-gold fill-gold" />
              ))}
            </div>
            <span className="text-gold font-bold text-2xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>4.9</span>
            <span className="text-white/30 text-sm">{t("من 10,000+ تقييم", "from 10,000+ reviews")}</span>
          </div>
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {reviews.map((review, i) => (
            <motion.div
              key={review.nameEn}
              className="break-inside-avoid bg-charcoal rounded-2xl p-5 border border-white/8 hover:border-gold/25 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.08 }}
            >
              {/* Quote icon */}
              <Quote size={20} className="text-gold/20 mb-3 group-hover:text-gold/40 transition-colors" />

              {/* Review text */}
              <p
                className={`text-white/70 text-sm leading-relaxed mb-4 ${isAr ? "text-right" : "text-left"}`}
                style={{ fontFamily: isAr ? "Tajawal, sans-serif" : "Inter, sans-serif" }}
              >
                {review.emoji} {isAr ? review.textAr : review.textEn}
              </p>

              {/* Product tag */}
              <span className="inline-block text-gold/60 text-[10px] border border-gold/20 px-2 py-0.5 rounded-full mb-3">
                {review.product}
              </span>

              {/* Author */}
              <div className={`flex items-center justify-between ${isAr ? "flex-row-reverse" : ""}`}>
                <div className={`flex items-center gap-2 ${isAr ? "flex-row-reverse" : ""}`}>
                  <div className="w-8 h-8 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center text-gold font-bold text-xs">
                    {(isAr ? review.nameAr : review.nameEn).charAt(0)}
                  </div>
                  <div className={isAr ? "text-right" : "text-left"}>
                    <p className="text-white text-xs font-medium">{isAr ? review.nameAr : review.nameEn}</p>
                    <p className="text-white/30 text-[10px]">{isAr ? review.locationAr : review.locationEn}</p>
                  </div>
                </div>
                <StarRow rating={review.rating} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
