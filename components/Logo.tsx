"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const { isAr } = useLanguage();

  const sizes = {
    sm: { container: "h-8", ar: "text-xl", en: "text-base", sub: "text-[9px]" },
    md: { container: "h-10", ar: "text-2xl", en: "text-lg", sub: "text-[10px]" },
    lg: { container: "h-14", ar: "text-4xl", en: "text-2xl", sub: "text-xs" },
  };
  const s = sizes[size];

  return (
    <div className={`flex items-center gap-3 ${s.container}`}>
      {/* Droplet Icon */}
      <motion.div
        className="relative flex-shrink-0"
        animate={{ rotate: [0, 2, -2, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          width={size === "lg" ? 44 : size === "md" ? 34 : 26}
          height={size === "lg" ? 52 : size === "md" ? 40 : 32}
          viewBox="0 0 44 52"
          fill="none"
        >
          <defs>
            <linearGradient id="dropGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F0D060" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#9A7A1A" />
            </linearGradient>
            <linearGradient id="dropBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1a2a5e" />
              <stop offset="100%" stopColor="#0B132B" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Droplet shape */}
          <path
            d="M22 2 C22 2 4 20 4 32 C4 42 12 50 22 50 C32 50 40 42 40 32 C40 20 22 2 22 2Z"
            fill="url(#dropBlue)"
            stroke="url(#dropGold)"
            strokeWidth="1.5"
          />
          {/* Inner shine */}
          <path
            d="M16 22 C16 22 10 29 10 34 C10 36 11 38 13 39"
            stroke="rgba(212,175,55,0.5)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Arabic م in droplet */}
          <text
            x="22"
            y="36"
            textAnchor="middle"
            fontSize="16"
            fill="url(#dropGold)"
            fontFamily="Tajawal, serif"
            fontWeight="700"
            filter="url(#glow)"
          >
            م
          </text>
        </svg>
      </motion.div>

      {/* Text */}
      <div className="flex flex-col justify-center leading-none">
        <AnimatePresence mode="wait">
          {isAr ? (
            <motion.div
              key="ar"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.4 }}
            >
              <span
                className={`${s.ar} font-bold text-gold leading-none tracking-wide`}
                style={{ fontFamily: "Tajawal, serif" }}
              >
                مَقام
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="en"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col"
            >
              <span
                className={`${s.en} font-bold text-gold leading-none tracking-[0.2em] uppercase`}
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                MAQAM
              </span>
              <span
                className={`${s.sub} text-gold/60 tracking-widest uppercase`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Haute Parfumerie
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
