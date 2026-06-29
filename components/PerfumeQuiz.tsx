"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Sparkles, RotateCcw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import products from "@/data/products";

interface QuizStep {
  questionAr: string;
  questionEn: string;
  options: { ar: string; en: string; value: string; icon: string }[];
}

const quizSteps: QuizStep[] = [
  {
    questionAr: "ما هي المناسبة التي تبحث عن عطر لها؟",
    questionEn: "What occasion are you shopping for?",
    options: [
      { ar: "يومي / جامعة", en: "Daily / University", value: "daily", icon: "☀️" },
      { ar: "عمل / رسمي", en: "Work / Formal", value: "work", icon: "💼" },
      { ar: "مواعيد / ليالي", en: "Dates / Nightlife", value: "night", icon: "🌙" },
      { ar: "شاطئ / صيف", en: "Beach / Summer", value: "summer", icon: "🌊" },
    ],
  },
  {
    questionAr: "ما الحالة التي تريد أن يعكسها عطرك؟",
    questionEn: "What vibe should your scent project?",
    options: [
      { ar: "منعش ونظيف", en: "Fresh & Clean", value: "fresh", icon: "🍃" },
      { ar: "فاخر وراقي", en: "Luxurious & Elegant", value: "luxury", icon: "👑" },
      { ar: "شاب وجذاب", en: "Youthful & Attractive", value: "young", icon: "✨" },
      { ar: "عميق وقوي", en: "Deep & Powerful", value: "deep", icon: "🔥" },
    ],
  },
  {
    questionAr: "ما الموسم المفضل لاستخدام العطر؟",
    questionEn: "Preferred season for wearing this scent?",
    options: [
      { ar: "الصيف الحار", en: "Hot Summer", value: "summer", icon: "🌞" },
      { ar: "الشتاء", en: "Winter", value: "winter", icon: "❄️" },
      { ar: "مناسب لكل الفصول", en: "All Seasons", value: "all", icon: "🔄" },
    ],
  },
  {
    questionAr: "ما مستوى ثبات العطر الذي تبحث عنه؟",
    questionEn: "How long should your fragrance last?",
    options: [
      { ar: "6-8 ساعات", en: "6-8 hours", value: "medium", icon: "⏱️" },
      { ar: "+8 ساعات (يوم كامل)", en: "+8 hours (all day)", value: "long", icon: "⏰" },
    ],
  },
];

function matchProduct(answers: Record<number, string>) {
  const occ = answers[0];
  const vibe = answers[1];

  if (occ === "summer") return products.find((p) => p.bottleType === "acqua")!;
  if (occ === "work" || vibe === "luxury") return products.find((p) => p.bottleType === "bleu")!;
  if (occ === "night" || vibe === "young") return products.find((p) => p.bottleType === "ysl")!;
  return products.find((p) => p.bottleType === "sauvage")!;
}

export default function PerfumeQuiz() {
  const { isAr, t } = useLanguage();
  const { addToCart } = useCart();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<typeof products[0] | null>(null);
  const [added, setAdded] = useState(false);

  const select = (value: string) => {
    const newAnswers = { ...answers, [step]: value };
    setAnswers(newAnswers);
    if (step < quizSteps.length - 1) {
      setTimeout(() => setStep(step + 1), 300);
    } else {
      const matched = matchProduct(newAnswers);
      setTimeout(() => setResult(matched), 300);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
    setAdded(false);
  };

  const handleAdd = () => {
    if (result) {
      addToCart(result);
      setAdded(true);
    }
  };

  const progress = result ? 100 : ((step) / quizSteps.length) * 100;

  return (
    <section id="quiz" className="py-24 bg-charcoal">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 text-gold/70 text-xs tracking-widest uppercase mb-3">
            <Sparkles size={14} />
            {t("اختبار العطور", "Scent Finder")}
            <Sparkles size={14} />
          </div>
          <h2
            className="text-white text-3xl md:text-5xl font-bold"
            style={{ fontFamily: isAr ? "Tajawal, serif" : "'Cormorant Garamond', serif" }}
          >
            {t("اكتشف عطرك المثالي", "Discover Your Perfect Scent")}
          </h2>
          <p className="text-white/40 mt-3 text-sm" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
            {t("أجب على 4 أسئلة فقط ونوصي لك بعطرك المثالي", "Answer 4 quick questions to find your signature scent")}
          </p>
        </motion.div>

        {/* Quiz card */}
        <motion.div
          className="bg-[#0f172a] rounded-3xl border border-gold/15 p-8 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Progress */}
          <div className="mb-8">
            <div className={`flex items-center justify-between mb-2 text-xs text-white/40 ${isAr ? "flex-row-reverse" : ""}`}>
              <span style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                {result ? t("اكتمل!", "Complete!") : t(`سؤال ${step + 1} من ${quizSteps.length}`, `Question ${step + 1} of ${quizSteps.length}`)}
              </span>
              <span className="text-gold font-bold">{Math.round(progress)}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-gold to-yellow-300 rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: isAr ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isAr ? 30 : -30 }}
                transition={{ duration: 0.3 }}
              >
                <h3
                  className={`text-white font-bold text-xl md:text-2xl mb-6 ${isAr ? "text-right" : "text-center"}`}
                  style={{ fontFamily: isAr ? "Tajawal, serif" : "'Cormorant Garamond', serif" }}
                >
                  {isAr ? quizSteps[step].questionAr : quizSteps[step].questionEn}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {quizSteps[step].options.map((opt) => (
                    <motion.button
                      key={opt.value}
                      onClick={() => select(opt.value)}
                      className={`flex flex-col items-center gap-2 p-5 rounded-2xl border-2 transition-all duration-200 hover:border-gold/60 hover:bg-gold/5 ${
                        answers[step] === opt.value
                          ? "border-gold bg-gold/10"
                          : "border-white/10 bg-white/3"
                      }`}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <span className="text-3xl">{opt.icon}</span>
                      <span className="text-white text-sm font-medium text-center" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                        {isAr ? opt.ar : opt.en}
                      </span>
                    </motion.button>
                  ))}
                </div>
                {step > 0 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className={`flex items-center gap-1.5 mt-4 text-white/30 text-xs hover:text-white/60 transition-colors ${isAr ? "flex-row-reverse ms-auto" : ""}`}
                  >
                    <ArrowLeft size={12} className={isAr ? "rotate-180" : ""} />
                    {t("السابق", "Previous")}
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`text-center ${isAr ? "text-right" : ""}`}
              >
                <motion.div
                  className="inline-flex items-center gap-2 text-gold text-xs tracking-widest uppercase mb-4"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles size={12} />
                  {t("عطرك المثالي!", "Your Perfect Match!")}
                  <Sparkles size={12} />
                </motion.div>

                <div className="flex flex-col md:flex-row items-center gap-6 bg-white/5 rounded-2xl p-6 border border-gold/20">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-28 bg-midnight rounded-xl flex items-center justify-center">
                      <span className="text-4xl">
                        {result.bottleType === "sauvage" && "🌊"}
                        {result.bottleType === "bleu" && "💎"}
                        {result.bottleType === "acqua" && "🌊"}
                        {result.bottleType === "ysl" && "✨"}
                      </span>
                    </div>
                  </div>
                  <div className={`flex-1 ${isAr ? "text-right" : "text-left"}`}>
                    <p className="text-gold/70 text-xs uppercase tracking-wider mb-1" style={{ fontFamily: "Inter" }}>
                      {isAr ? result.brandAr : result.brandEn}
                    </p>
                    <h4 className="text-white font-bold text-xl mb-2" style={{ fontFamily: isAr ? "Tajawal" : "'Cormorant Garamond', serif" }}>
                      {isAr ? result.nameAr : result.nameEn}
                    </h4>
                    <p className="text-white/50 text-sm mb-3" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                      {isAr ? result.descriptionAr.substring(0, 100) : result.descriptionEn.substring(0, 100)}...
                    </p>
                    <p className="text-gold font-bold text-2xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {result.price.toLocaleString()} {t("ج.م", "EGP")}
                    </p>
                    <div className={`flex flex-wrap gap-3 ${isAr ? "flex-row-reverse" : ""}`}>
                      <motion.button
                        onClick={handleAdd}
                        className="px-6 py-2.5 bg-gold text-midnight font-bold rounded-full text-sm hover:bg-gold/90 transition-all"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        animate={added ? { backgroundColor: "#22c55e" } : { backgroundColor: "#D4AF37" }}
                      >
                        {added ? t("✓ أضيف للسلة!", "✓ Added to Cart!") : t("أضف للسلة", "Add to Cart")}
                      </motion.button>
                      <button
                        onClick={reset}
                        className="flex items-center gap-1.5 px-4 py-2.5 border border-white/20 text-white/60 rounded-full text-sm hover:bg-white/5 transition-all"
                      >
                        <RotateCcw size={12} />
                        {t("إعادة المحاولة", "Retake Quiz")}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
