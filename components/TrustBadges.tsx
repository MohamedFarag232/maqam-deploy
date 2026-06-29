"use client";
import { motion } from "framer-motion";
import { Shield, RotateCcw, Award, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const badges = [
  {
    icon: Shield,
    titleAr: "دفع آمن 100%",
    titleEn: "100% Secure Payment",
    subAr: "Instapay · Vodafone Cash · Cards",
    subEn: "Instapay · Vodafone Cash · Cards",
  },
  {
    icon: RotateCcw,
    titleAr: "إرجاع مجاني خلال 14 يوم",
    titleEn: "14-Day Free Returns",
    subAr: "استرداد كامل بلا أسئلة",
    subEn: "Full refund, no questions asked",
  },
  {
    icon: Award,
    titleAr: "ضمان الأصالة 100%",
    titleEn: "100% Authentic Guarantee",
    subAr: "جودة مضمونة أو نستبدلها",
    subEn: "Authentic or we replace it",
  },
  {
    icon: Zap,
    titleAr: "توصيل سريع",
    titleEn: "Express Delivery",
    subAr: "يصلك خلال 24-48 ساعة",
    subEn: "Delivered in 24–48 hours",
  },
];

export default function TrustBadges() {
  const { isAr, t } = useLanguage();

  return (
    <section className="bg-charcoal border-y border-gold/10 py-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.titleEn}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-all duration-300">
                <badge.icon size={18} className="text-gold" />
              </div>
              <div className={isAr ? "text-right" : "text-left"}>
                <p
                  className="text-white text-xs font-semibold leading-tight"
                  style={{ fontFamily: isAr ? "Tajawal, sans-serif" : "Inter, sans-serif" }}
                >
                  {isAr ? badge.titleAr : badge.titleEn}
                </p>
                <p
                  className="text-white/40 text-[10px] mt-0.5"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {isAr ? badge.subAr : badge.subEn}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Payment logos strip */}
      <div className="mt-4 border-t border-white/5 pt-4 px-4">
        <div className="flex items-center justify-center gap-6 opacity-50">
          {["FAWRY", "INSTAPAY", "VODAFONE CASH", "VISA", "MASTERCARD"].map((logo) => (
            <span
              key={logo}
              className="text-white/60 text-[9px] tracking-widest font-bold border border-white/20 px-2 py-1 rounded"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
