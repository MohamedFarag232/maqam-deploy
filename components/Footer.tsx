"use client";
import { motion } from "framer-motion";
import { Share2, Link2, Globe, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Logo from "./Logo";

export default function Footer() {
  const { isAr, t } = useLanguage();

  return (
    <footer id="footer" className="bg-charcoal border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 ${isAr ? "text-right" : "text-left"}`}>
          {/* Brand */}
          <div className="md:col-span-2">
            <Logo size="md" />
            <p
              className="text-white/40 text-sm mt-4 leading-relaxed max-w-xs"
              style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
            >
              {t(
                "مَقام — وجهتك لأرقى العطور العالمية. نحن نؤمن أن كل شخص يستحق عطراً يعكس مكانته ويُجسّد شخصيته.",
                "MAQAM — your destination for the world's finest fragrances. We believe everyone deserves a scent that reflects their essence."
              )}
            </p>
            <div className="flex gap-3 mt-5">
              {[Share2, Link2, Globe].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/40 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold/80 text-xs tracking-[0.2em] uppercase font-medium mb-4" style={{ fontFamily: "Inter" }}>
              {t("روابط سريعة", "Quick Links")}
            </h4>
            <ul className="space-y-2.5">
              {[
                { ar: "المجموعة", en: "Collection", href: "#products" },
                { ar: "اختبار العطور", en: "Scent Quiz", href: "#quiz" },
                { ar: "سياسة الإرجاع", en: "Return Policy", href: "#" },
                { ar: "الأسئلة الشائعة", en: "FAQ", href: "#" },
              ].map((link) => (
                <li key={link.en}>
                  <a
                    href={link.href}
                    className="text-white/40 text-sm hover:text-gold transition-colors"
                    style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
                  >
                    {isAr ? link.ar : link.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold/80 text-xs tracking-[0.2em] uppercase font-medium mb-4" style={{ fontFamily: "Inter" }}>
              {t("تواصل معنا", "Contact")}
            </h4>
            <ul className="space-y-3">
              {[
                { icon: Phone, text: "+20 100 000 0000" },
                { icon: Mail, text: "hello@maqam.com" },
                { icon: MapPin, text: isAr ? "القاهرة، مصر" : "Cairo, Egypt" },
              ].map((item) => (
                <li key={item.text} className={`flex items-center gap-2.5 text-white/40 text-xs ${isAr ? "flex-row-reverse" : ""}`}>
                  <item.icon size={13} className="text-gold/50 flex-shrink-0" />
                  <span style={{ fontFamily: "Inter" }}>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 ${isAr ? "md:flex-row-reverse" : ""}`}>
          <p className="text-white/20 text-xs" style={{ fontFamily: "Inter" }}>
            © 2025 MAQAM — مَقام. {t("جميع الحقوق محفوظة.", "All rights reserved.")}
          </p>
          <div className="flex items-center gap-4">
            {["FAWRY", "INSTAPAY", "VODAFONE CASH", "VISA"].map((p) => (
              <span key={p} className="text-white/20 text-[9px] tracking-wider font-bold border border-white/10 px-2 py-0.5 rounded">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
