"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, ShoppingCart, ChevronDown, ChevronUp } from "lucide-react";
import { Product } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import BottleRenderer from "./BottleRenderer";

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

type Tab = "overview" | "notes" | "performance" | "reviews";

const mockReviews = [
  { name: "خالد م.", nameEn: "Khaled M.", rating: 5, text: "عطر رائع جداً! يدوم طويلاً والناس بتسأل عليه.", textEn: "Amazing scent! Lasts so long and people keep asking about it.", date: "منذ 3 أيام" },
  { name: "سارة أ.", nameEn: "Sara A.", rating: 5, text: "كان هدية لزوجي وأحبه جداً. تغليف فاخر جداً.", textEn: "Got it as a gift for my husband and he loves it. Very luxurious packaging.", date: "منذ أسبوع" },
  { name: "محمد ع.", nameEn: "Mohamed A.", rating: 4, text: "ثبات ممتاز وانتشار قوي. يستحق السعر.", textEn: "Excellent longevity and strong projection. Worth every penny.", date: "منذ أسبوعين" },
];

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={14} className={i <= rating ? "text-gold fill-gold" : "text-white/20"} />
      ))}
    </div>
  );
}

function PerformanceBar({ label, value, max = 5 }: { label: string; value: number; max?: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-white/60 text-xs w-24 text-right">{label}</span>
      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-gold/70 to-gold rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${(value / max) * 100}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        />
      </div>
      <span className="text-gold text-xs font-bold w-8">{value}/{max}</span>
    </div>
  );
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { isAr, t } = useLanguage();
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAddedFeedback(true);
    setTimeout(() => { setAddedFeedback(false); onClose(); }, 1500);
  };

  const tabs: { id: Tab; ar: string; en: string }[] = [
    { id: "overview", ar: "نظرة عامة", en: "Overview" },
    { id: "notes", ar: "مكونات العطر", en: "Scent Notes" },
    { id: "performance", ar: "الأداء", en: "Performance" },
    { id: "reviews", ar: "التقييمات", en: "Reviews" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-4 md:inset-10 z-50 bg-[#0f172a] rounded-3xl border border-gold/20 overflow-hidden flex flex-col shadow-2xl shadow-black/50"
            initial={{ opacity: 0, scale: 0.93, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
              <div className={`flex items-center gap-3 ${isAr ? "flex-row-reverse" : ""}`}>
                <span className="text-gold/70 text-xs tracking-widest">
                  {isAr ? product.brandAr : product.brandEn}
                </span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span className="text-white/40 text-xs">{isAr ? product.familyAr : product.family}</span>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={18} className="text-white/60" />
              </button>
            </div>

            <div className="flex-1 overflow-auto">
              <div className="flex flex-col md:flex-row h-full">
                {/* Left — Bottle */}
                <div className="md:w-2/5 bg-midnight flex flex-col items-center justify-center p-8 relative min-h-[280px]">
                  <div className="absolute w-48 h-48 rounded-full bg-gold/8 blur-[60px]" />
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <BottleRenderer type={product.bottleType} className="h-60 w-auto drop-shadow-2xl" animated={false} />
                  </motion.div>

                  {/* Price */}
                  <div className="mt-6 text-center">
                    <div className="text-gold font-bold text-3xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {product.price.toLocaleString()}
                      <span className="text-lg ms-1">{t("ج.م", "EGP")}</span>
                    </div>
                    <div className="text-white/30 text-sm line-through">
                      {product.originalPrice.toLocaleString()} {t("ج.م", "EGP")}
                    </div>
                  </div>

                  {/* Quantity + Add */}
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex items-center gap-2 border border-white/10 rounded-full px-3 py-1.5">
                      <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-white/60 hover:text-white w-5 text-center">−</button>
                      <span className="text-white font-bold w-5 text-center text-sm">{quantity}</span>
                      <button onClick={() => setQuantity(quantity + 1)} className="text-white/60 hover:text-white w-5 text-center">+</button>
                    </div>
                    <motion.button
                      onClick={handleAdd}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gold text-midnight font-bold text-sm rounded-full"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      animate={addedFeedback ? { backgroundColor: "#22c55e" } : { backgroundColor: "#D4AF37" }}
                    >
                      <ShoppingCart size={14} />
                      {addedFeedback ? t("أضيف! ✓", "Added! ✓") : t("أضف للسلة", "Add to Cart")}
                    </motion.button>
                  </div>
                </div>

                {/* Right — Tabs */}
                <div className="md:w-3/5 flex flex-col">
                  {/* Product name */}
                  <div className={`px-6 pt-5 pb-3 ${isAr ? "text-right" : "text-left"}`}>
                    <h2
                      className="text-white text-2xl font-bold"
                      style={{ fontFamily: isAr ? "Tajawal, serif" : "'Cormorant Garamond', serif" }}
                    >
                      {isAr ? product.nameAr : product.nameEn}
                    </h2>
                    <div className={`flex items-center gap-2 mt-1 ${isAr ? "flex-row-reverse" : ""}`}>
                      <StarDisplay rating={Math.round(product.overallRating)} />
                      <span className="text-gold text-sm font-semibold">{product.overallRating}</span>
                      <span className="text-white/30 text-xs">({product.reviewCount.toLocaleString()})</span>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className={`flex gap-1 px-6 border-b border-white/8 ${isAr ? "flex-row-reverse" : ""}`}>
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-3 py-2.5 text-xs font-medium transition-all duration-200 border-b-2 -mb-px ${
                          activeTab === tab.id
                            ? "border-gold text-gold"
                            : "border-transparent text-white/40 hover:text-white/70"
                        }`}
                        style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
                      >
                        {isAr ? tab.ar : tab.en}
                      </button>
                    ))}
                  </div>

                  {/* Tab content */}
                  <div className="flex-1 overflow-auto p-6">
                    <AnimatePresence mode="wait">
                      {activeTab === "overview" && (
                        <motion.div key="ov" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                          <p
                            className={`text-white/70 text-sm leading-relaxed mb-4 ${isAr ? "text-right" : "text-left"}`}
                            style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
                          >
                            {isAr ? product.descriptionAr : product.descriptionEn}
                          </p>
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              { label: t("الحالة", "Vibe"), value: isAr ? product.vibeAr : product.vibeEn },
                              { label: t("الاستخدام الأمثل", "Best For"), value: isAr ? product.bestUseAr : product.bestUseEn },
                            ].map((item) => (
                              <div key={item.label} className="bg-white/5 rounded-xl p-3 border border-white/8">
                                <p className="text-gold/70 text-[10px] uppercase tracking-wider mb-1">{item.label}</p>
                                <p className="text-white text-xs" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>{item.value}</p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {activeTab === "notes" && (
                        <motion.div key="no" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-5">
                          {[
                            { label: t("النوتات الأولى", "Top Notes"), notes: product.topNotes },
                            { label: t("النوتات الوسطى", "Heart Notes"), notes: product.heartNotes },
                            { label: t("النوتات الأساسية", "Base Notes"), notes: product.baseNotes },
                          ].map((tier) => (
                            <div key={tier.label}>
                              <h4 className="text-gold/70 text-xs uppercase tracking-widest mb-2">{tier.label}</h4>
                              <div className={`flex flex-wrap gap-2 ${isAr ? "flex-row-reverse" : ""}`}>
                                {tier.notes.map((n) => (
                                  <span key={n.name} className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-white/70">
                                    <span className="text-base">{n.icon}</span>
                                    {isAr ? n.nameAr : n.name}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                          {/* Accord bars */}
                          <div className="mt-4 p-4 bg-white/3 rounded-xl border border-white/8">
                            <h4 className="text-white/50 text-xs uppercase tracking-widest mb-3">{t("توزيع المكونات", "Accord Profile")}</h4>
                            <div className="space-y-2">
                              <PerformanceBar label={t("إبداعي", "Fresh")} value={4} />
                              <PerformanceBar label={t("خشبي", "Woody")} value={3} />
                              <PerformanceBar label={t("مسكي", "Musky")} value={4} />
                              <PerformanceBar label={t("حيواني", "Animatic")} value={2} />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeTab === "performance" && (
                        <motion.div key="pe" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-6">
                          <div className="space-y-3">
                            <h4 className="text-gold/70 text-xs uppercase tracking-widest">{t("الثبات والانتشار", "Longevity & Projection")}</h4>
                            <PerformanceBar label={t("الثبات", "Longevity")} value={product.longevityRating} />
                            <PerformanceBar label={t("الانتشار", "Projection")} value={product.projectionRating} />
                            <PerformanceBar label={t("الشدة", "Intensity")} value={4} />
                            <PerformanceBar label={t("الموسمية", "Versatility")} value={4} />
                          </div>
                          <div className="bg-white/5 rounded-xl p-4 border border-white/8">
                            <p className="text-white/50 text-xs mb-1">{t("مدة الثبات", "Longevity")}</p>
                            <p className="text-gold font-bold text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                              {product.longevityHours} {t("ساعة", "hours")}
                            </p>
                            <p className="text-white/50 text-xs mt-2">{t("قوة الانتشار", "Projection")}</p>
                            <p className="text-white text-sm" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                              {product.projectionLabel}
                            </p>
                          </div>
                        </motion.div>
                      )}

                      {activeTab === "reviews" && (
                        <motion.div key="re" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-4">
                          {/* Overall */}
                          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/8">
                            <div className="text-center">
                              <div className="text-gold text-4xl font-bold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                {product.overallRating}
                              </div>
                              <StarDisplay rating={Math.round(product.overallRating)} />
                              <div className="text-white/30 text-xs mt-1">{product.reviewCount.toLocaleString()} {t("تقييم", "reviews")}</div>
                            </div>
                            <div className="flex-1 space-y-1">
                              {[5, 4, 3, 2, 1].map((s) => (
                                <div key={s} className="flex items-center gap-2">
                                  <span className="text-white/40 text-xs w-3">{s}</span>
                                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                      className="h-full bg-gold rounded-full"
                                      initial={{ width: 0 }}
                                      animate={{ width: s >= 4 ? `${s === 5 ? 72 : 20}%` : "5%" }}
                                      transition={{ duration: 0.8, delay: 0.1 * (6 - s) }}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Review cards */}
                          {mockReviews.map((r, i) => (
                            <motion.div
                              key={r.name}
                              className="p-4 bg-white/5 rounded-xl border border-white/8"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.1 }}
                            >
                              <div className={`flex items-center justify-between mb-2 ${isAr ? "flex-row-reverse" : ""}`}>
                                <div className={`flex items-center gap-2 ${isAr ? "flex-row-reverse" : ""}`}>
                                  <div className="w-7 h-7 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-bold">
                                    {(isAr ? r.name : r.nameEn).charAt(0)}
                                  </div>
                                  <span className="text-white text-xs font-medium">{isAr ? r.name : r.nameEn}</span>
                                </div>
                                <StarDisplay rating={r.rating} />
                              </div>
                              <p className={`text-white/60 text-xs leading-relaxed ${isAr ? "text-right" : "text-left"}`}
                                style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                                {isAr ? r.text : r.textEn}
                              </p>
                              <p className="text-white/20 text-[10px] mt-1">{r.date}</p>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
