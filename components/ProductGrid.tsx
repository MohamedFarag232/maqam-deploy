"use client";
import { motion } from "framer-motion";
import products from "@/data/products";
import ProductCard from "./ProductCard";
import { useLanguage } from "@/context/LanguageContext";

export default function ProductGrid() {
  const { t, isAr } = useLanguage();

  return (
    <section id="products" className="py-24 bg-midnight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className={`mb-14 ${isAr ? "text-right" : "text-center"}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold/60 text-xs tracking-[0.3em] uppercase font-medium block mb-3"
            style={{ fontFamily: "Inter, sans-serif" }}>
            {t("مجموعتنا الحصرية", "Our Exclusive Collection")}
          </span>
          <h2
            className="text-white font-bold"
            style={{
              fontFamily: isAr ? "Tajawal, serif" : "'Cormorant Garamond', serif",
              fontSize: isAr ? "clamp(2rem, 5vw, 3.5rem)" : "clamp(2rem, 5vw, 3.5rem)",
            }}
          >
            {t("أرقى العطور العالمية", "World's Finest Fragrances")}
          </h2>
          <p
            className="text-white/40 mt-3 max-w-xl mx-auto text-sm"
            style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
          >
            {t(
              "كل عطر تحفة فنية بمفردها. اخترنا لك أفضل ما أبدعته دور العطور العالمية.",
              "Each fragrance is a masterpiece in its own right. Curated from the world's most prestigious maisons."
            )}
          </p>
          {/* Gold divider */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/50" />
            <div className="w-1.5 h-1.5 rounded-full bg-gold/50" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/50" />
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p
            className="text-white/30 text-sm"
            style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
          >
            {t("جميع العطور أصلية 100% مع ضمان الاستبدال", "All fragrances 100% authentic with replacement guarantee")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
