"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShoppingCart, Eye, Flame, Users, ChevronRight } from "lucide-react";
import { Product } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import BottleRenderer from "./BottleRenderer";
import ProductModal from "./ProductModal";

interface ProductCardProps {
  product: Product;
  index: number;
}

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={12}
          className={i < Math.round(rating) ? "text-gold fill-gold" : "text-white/20"}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { isAr, t } = useLanguage();
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [viewers, setViewers] = useState(product.viewerCount);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Simulate live viewer count
  useEffect(() => {
    const interval = setInterval(() => {
      setViewers((v) => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        return Math.max(5, Math.min(50, v + delta));
      });
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, []);

  const handleAddToCart = () => {
    addToCart(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const discountPct = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <>
      <motion.div
        className="relative group bg-charcoal rounded-2xl overflow-hidden border border-white/8 hover:border-gold/30 transition-all duration-500"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: index * 0.12 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Glow on hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          animate={{ boxShadow: isHovered ? "0 0 40px rgba(212,175,55,0.12), inset 0 0 30px rgba(212,175,55,0.05)" : "none" }}
          transition={{ duration: 0.4 }}
        />

        {/* Badges */}
        <div className={`absolute top-3 ${isAr ? "right-3" : "left-3"} z-20 flex flex-col gap-1.5`}>
          {product.isLimitedStock && (
            <motion.span
              className="flex items-center gap-1 px-2 py-1 bg-red-500/90 backdrop-blur-sm text-white text-[10px] font-bold rounded-full"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Flame size={9} />
              {t("مخزون محدود", "Limited Stock")}
            </motion.span>
          )}
          {product.badge && (
            <span className="px-2 py-1 bg-gold/90 text-midnight text-[10px] font-bold rounded-full">
              {isAr ? product.badgeAr : product.badge}
            </span>
          )}
          <span className="px-2 py-1 bg-midnight/80 text-gold text-[10px] font-bold rounded-full border border-gold/30">
            -{discountPct}%
          </span>
        </div>

        {/* Bottle display */}
        <div className="relative h-64 flex items-center justify-center bg-gradient-to-b from-midnight/50 to-midnight overflow-hidden cursor-pointer"
          onClick={() => setIsModalOpen(true)}
        >
          {/* Background glow */}
          <motion.div
            className="absolute w-40 h-40 rounded-full blur-[50px]"
            style={{ background: "radial-gradient(circle, rgba(212,175,55,0.15), transparent)" }}
            animate={{ scale: isHovered ? 1.3 : 1, opacity: isHovered ? 1 : 0.5 }}
            transition={{ duration: 0.5 }}
          />

          <motion.div
            animate={{ y: isHovered ? -8 : 0, scale: isHovered ? 1.06 : 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <BottleRenderer type={product.bottleType} className="h-52 w-auto" animated={!isHovered} />
          </motion.div>

          {/* Quick View overlay */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-4 left-0 right-0 flex justify-center"
              >
                <button
                  onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }}
                  className="flex items-center gap-1.5 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-medium rounded-full hover:bg-white/20 transition-all"
                >
                  <Eye size={12} />
                  {t("عرض سريع", "Quick View")}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Card body */}
        <div className="p-5">
          {/* Brand + family */}
          <div className={`flex items-center justify-between mb-2 ${isAr ? "flex-row-reverse" : ""}`}>
            <span
              className="text-gold/70 text-[10px] tracking-[0.2em] uppercase font-medium"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {isAr ? product.brandAr : product.brandEn}
            </span>
            <span
              className="text-white/30 text-[10px] px-2 py-0.5 border border-white/10 rounded-full"
              style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
            >
              {isAr ? product.familyAr : product.family}
            </span>
          </div>

          {/* Name */}
          <h3
            className={`text-white font-bold text-lg leading-tight mb-1 ${isAr ? "text-right" : "text-left"}`}
            style={{ fontFamily: isAr ? "Tajawal, sans-serif" : "'Cormorant Garamond', serif" }}
          >
            {isAr ? product.nameAr : product.nameEn}
          </h3>

          {/* Rating */}
          <div className={`flex items-center gap-2 mb-3 ${isAr ? "flex-row-reverse" : ""}`}>
            <StarRating rating={product.overallRating} />
            <span className="text-gold text-xs font-semibold">{product.overallRating}</span>
            <span className="text-white/30 text-xs">({product.reviewCount.toLocaleString()})</span>
          </div>

          {/* Scent notes preview */}
          <div className={`flex flex-wrap gap-1 mb-4 ${isAr ? "flex-row-reverse" : ""}`}>
            {[...product.topNotes, ...product.heartNotes].slice(0, 3).map((note) => (
              <span
                key={note.name}
                className="text-[10px] text-white/50 px-2 py-0.5 bg-white/5 rounded-full flex items-center gap-1"
              >
                <span>{note.icon}</span>
                {isAr ? note.nameAr : note.name}
              </span>
            ))}
          </div>

          {/* Live viewers */}
          <div className={`flex items-center gap-1.5 mb-4 ${isAr ? "flex-row-reverse" : ""}`}>
            <motion.div className="flex -space-x-1">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-4 h-4 rounded-full bg-gold/20 border border-gold/40" />
              ))}
            </motion.div>
            <span className="text-white/40 text-[10px]" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
              <motion.span
                key={viewers}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-gold font-bold"
              >
                {viewers}
              </motion.span>
              {" "}{t("شخص يشاهد الآن", "people viewing now")}
            </span>
          </div>

          {/* Price + Add to Cart */}
          <div className={`flex items-center justify-between ${isAr ? "flex-row-reverse" : ""}`}>
            <div className={isAr ? "text-right" : "text-left"}>
              <div className="flex items-center gap-2">
                <span className="text-gold font-bold text-xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {product.price.toLocaleString()} {t("ج.م", "EGP")}
                </span>
              </div>
              <span className="text-white/30 text-xs line-through">
                {product.originalPrice.toLocaleString()} {t("ج.م", "EGP")}
              </span>
            </div>

            <motion.button
              onClick={handleAddToCart}
              className="flex items-center gap-2 px-4 py-2.5 bg-gold text-midnight font-bold text-xs rounded-full hover:bg-gold/90 transition-all duration-300 shadow-lg shadow-gold/20"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={addedFeedback ? { scale: [1, 1.15, 1], backgroundColor: ["#D4AF37", "#22c55e", "#D4AF37"] } : {}}
              transition={{ duration: 0.4 }}
            >
              <AnimatePresence mode="wait">
                {addedFeedback ? (
                  <motion.span key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    ✓ {t("أضيف!", "Added!")}
                  </motion.span>
                ) : (
                  <motion.span key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5"
                  >
                    <ShoppingCart size={12} />
                    {t("أضف للسلة", "Add to Cart")}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Stock warning */}
          {product.isLimitedStock && (
            <motion.p
              className={`text-red-400/70 text-[10px] mt-2 ${isAr ? "text-right" : "text-left"}`}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
            >
              ⚠️ {t(`تبقى ${product.stockCount} قطع فقط!`, `Only ${product.stockCount} left in stock!`)}
            </motion.p>
          )}
        </div>
      </motion.div>

      {/* Quick View Modal */}
      <ProductModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
