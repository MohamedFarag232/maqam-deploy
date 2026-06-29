"use client";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import BottleRenderer from "./BottleRenderer";

export default function Hero() {
  const { t, isAr } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-midnight">
      {/* Cinematic background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B132B] via-[#0f1d3d] to-[#1a0a0a] opacity-100" />
        {/* Radial glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-[100px]" />
        <div className="absolute top-2/3 right-1/4 w-[300px] h-[300px] rounded-full bg-blue-900/20 blur-[80px]" />
        {/* Star particles */}
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
            }}
            animate={{ opacity: [0.1, 0.6, 0.1] }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-midnight to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pt-20">
        <div className="grid md:grid-cols-2 gap-8 items-center min-h-[85vh]">
          {/* Text content */}
          <motion.div
            className={`flex flex-col gap-6 ${isAr ? "text-right" : "text-left"}`}
            initial={{ opacity: 0, x: isAr ? 60 : -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            {/* Eyebrow */}
            <motion.span
              className="inline-flex items-center gap-2 text-gold/80 text-xs tracking-[0.3em] uppercase font-medium w-fit"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="w-8 h-px bg-gold/50" />
              {t("هوت بارفوميري", "Haute Parfumerie")}
              <span className="w-8 h-px bg-gold/50" />
            </motion.span>

            {/* Main headline */}
            <div>
              <motion.h1
                className="font-bold leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {isAr ? (
                  <span
                    className="text-5xl sm:text-6xl md:text-7xl text-white"
                    style={{ fontFamily: "Tajawal, serif" }}
                  >
                    اعثر على{" "}
                    <span className="text-gold relative inline-block">
                      مَقامك
                      <motion.span
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold/60 rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                      />
                    </span>
                    {" "}العطري الفريد
                  </span>
                ) : (
                  <span
                    className="text-5xl sm:text-6xl md:text-7xl text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Find Your{" "}
                    <span className="text-gold italic">Signature</span>
                    <br />Scent
                  </span>
                )}
              </motion.h1>

              <motion.p
                className="mt-6 text-lg text-white/60 max-w-md leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                style={{ fontFamily: isAr ? "Tajawal, sans-serif" : "Inter, sans-serif" }}
              >
                {t(
                  "اكتشف مجموعتنا الحصرية من أرقى العطور العالمية. كل قارورة قصة، كل رائحة مَقام.",
                  "Discover our exclusive collection of the world's finest fragrances. Every bottle a story, every scent a statement."
                )}
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.a
                href="#products"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-midnight font-bold rounded-full text-sm tracking-wide hover:bg-gold-light transition-all duration-300 shadow-lg shadow-gold/30"
                style={{ fontFamily: isAr ? "Tajawal, sans-serif" : "Inter, sans-serif" }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {t("اكتشف المجموعة", "Explore the Collection")}
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.a>
              <motion.a
                href="#quiz"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white/80 font-medium rounded-full text-sm hover:bg-white/5 transition-all duration-300"
                style={{ fontFamily: isAr ? "Tajawal, sans-serif" : "Inter, sans-serif" }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {t("اختبار العطور", "Take the Scent Quiz")}
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex gap-8 pt-4 border-t border-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {[
                { num: "4+", label: t("عطور حصرية", "Exclusive Scents") },
                { num: "10K+", label: t("عميل سعيد", "Happy Clients") },
                { num: "100%", label: t("أصالة مضمونة", "Guaranteed Authentic") },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-gold font-bold text-xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {stat.num}
                  </div>
                  <div className="text-white/40 text-xs mt-1" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Floating bottle showcase */}
          <motion.div
            className="hidden md:flex justify-center items-center relative h-[500px]"
            initial={{ opacity: 0, x: isAr ? -60 : 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            {/* Glow behind bottles */}
            <div className="absolute w-72 h-72 rounded-full bg-gold/10 blur-[60px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

            {/* Main bottle */}
            <motion.div
              className="relative z-20"
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <BottleRenderer type="bleu" className="w-52 h-auto drop-shadow-2xl" animated={false} />
            </motion.div>

            {/* Side bottles */}
            <motion.div
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 opacity-60"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <BottleRenderer type="sauvage" className="w-32 h-auto drop-shadow-xl" animated={false} />
            </motion.div>

            <motion.div
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 opacity-60"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <BottleRenderer type="ysl" className="w-32 h-auto drop-shadow-xl" animated={false} />
            </motion.div>

            {/* Label */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <span className="text-gold/80 text-xs tracking-[0.2em]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {t("المجموعة الحصرية ٢٠٢٥", "EXCLUSIVE COLLECTION 2025")}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs tracking-widest" style={{ fontFamily: "Inter, sans-serif" }}>
          {t("اسحب للأسفل", "SCROLL")}
        </span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
}
