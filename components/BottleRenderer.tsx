"use client";
import { Product } from "@/data/products";

type BottleType = Product["bottleType"];

const gradients: Record<BottleType, { bg: string[]; glass: string; label: string }> = {
  sauvage: {
    bg: ["#0d1b3e", "#1a2a5e", "#2a3f7a"],
    glass: "rgba(15,25,65,0.85)",
    label: "#D4AF37",
  },
  bleu: {
    bg: ["#0a0f2e", "#0d1545", "#16215c"],
    glass: "rgba(10,15,45,0.9)",
    label: "#D4AF37",
  },
  acqua: {
    bg: ["#0a3045", "#0d4a6b", "#1a6a8a"],
    glass: "rgba(10,45,70,0.8)",
    label: "#D4AF37",
  },
  ysl: {
    bg: ["#1a0a0a", "#2e1010", "#1a0a1a"],
    glass: "rgba(25,10,10,0.9)",
    label: "#D4AF37",
  },
};

interface BottleRendererProps {
  type: BottleType;
  className?: string;
  animated?: boolean;
}

export default function BottleRenderer({ type, className = "", animated = true }: BottleRendererProps) {
  const g = gradients[type];

  if (type === "sauvage") return <SauvageBottle g={g} className={className} animated={animated} />;
  if (type === "bleu") return <BleuBottle g={g} className={className} animated={animated} />;
  if (type === "acqua") return <AcquaBottle g={g} className={className} animated={animated} />;
  if (type === "ysl") return <YSLBottle g={g} className={className} animated={animated} />;
  return null;
}

function SauvageBottle({ g, className, animated }: { g: typeof gradients["sauvage"]; className: string; animated: boolean }) {
  return (
    <svg viewBox="0 0 120 200" className={`${className} ${animated ? "bottle-float" : ""}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sg-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={g.bg[0]} />
          <stop offset="50%" stopColor={g.bg[1]} />
          <stop offset="100%" stopColor={g.bg[2]} />
        </linearGradient>
        <linearGradient id="sg-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="40%" stopColor="rgba(255,255,255,0.04)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.2)" />
        </linearGradient>
        <linearGradient id="sg-cap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0D060" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A7A1A" />
        </linearGradient>
        <filter id="sg-glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="sg-shadow"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0B132B" floodOpacity="0.6"/></filter>
      </defs>
      {/* Shadow */}
      <ellipse cx="60" cy="196" rx="28" ry="5" fill="rgba(0,0,0,0.3)" />
      {/* Cap */}
      <rect x="42" y="8" width="36" height="20" rx="4" fill="url(#sg-cap)" filter="url(#sg-glow)" />
      <rect x="46" y="10" width="28" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
      {/* Neck */}
      <rect x="50" y="28" width="20" height="14" rx="2" fill="url(#sg-bg)" />
      <rect x="52" y="28" width="6" height="14" fill="rgba(255,255,255,0.1)" />
      {/* Body */}
      <rect x="25" y="42" width="70" height="150" rx="8" fill="url(#sg-bg)" filter="url(#sg-shadow)" />
      {/* Glass shine */}
      <rect x="25" y="42" width="70" height="150" rx="8" fill="url(#sg-shine)" />
      {/* Shine streak */}
      <rect x="30" y="50" width="10" height="120" rx="5" fill="rgba(255,255,255,0.12)" />
      {/* Label background */}
      <rect x="32" y="80" width="56" height="80" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(212,175,55,0.4)" strokeWidth="0.5" />
      {/* Brand */}
      <text x="60" y="108" textAnchor="middle" fontSize="7" fill="#D4AF37" fontFamily="'Cormorant Garamond', serif" fontWeight="700" letterSpacing="3">MAQAM</text>
      <line x1="38" y1="113" x2="82" y2="113" stroke="rgba(212,175,55,0.5)" strokeWidth="0.5" />
      <text x="60" y="124" textAnchor="middle" fontSize="5.5" fill="rgba(212,175,55,0.8)" fontFamily="'Cormorant Garamond', serif" letterSpacing="1">DIOR SAUVAGE</text>
      <text x="60" y="134" textAnchor="middle" fontSize="4.5" fill="rgba(255,255,255,0.5)" fontFamily="'Inter', sans-serif" letterSpacing="1">EAU DE TOILETTE</text>
      {/* Smoky effect */}
      <ellipse cx="60" cy="160" rx="22" ry="8" fill="rgba(30,60,120,0.15)" />
    </svg>
  );
}

function BleuBottle({ g, className, animated }: { g: typeof gradients["bleu"]; className: string; animated: boolean }) {
  return (
    <svg viewBox="0 0 120 200" className={`${className} ${animated ? "bottle-float" : ""}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bl-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={g.bg[0]} />
          <stop offset="50%" stopColor={g.bg[1]} />
          <stop offset="100%" stopColor={g.bg[2]} />
        </linearGradient>
        <linearGradient id="bl-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
          <stop offset="35%" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.25)" />
        </linearGradient>
        <linearGradient id="bl-cap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E070" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8A6A10" />
        </linearGradient>
        <filter id="bl-shadow"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0B132B" floodOpacity="0.7"/></filter>
      </defs>
      <ellipse cx="60" cy="196" rx="28" ry="5" fill="rgba(0,0,0,0.3)" />
      {/* Square cap - Chanel style */}
      <rect x="38" y="6" width="44" height="24" rx="2" fill="url(#bl-cap)" />
      <rect x="40" y="8" width="40" height="5" rx="1" fill="rgba(255,255,255,0.35)" />
      {/* Neck */}
      <rect x="47" y="30" width="26" height="12" fill="url(#bl-bg)" />
      <rect x="49" y="30" width="8" height="12" fill="rgba(255,255,255,0.12)" />
      {/* Square body - Chanel style */}
      <rect x="22" y="42" width="76" height="152" rx="3" fill="url(#bl-bg)" filter="url(#bl-shadow)" />
      <rect x="22" y="42" width="76" height="152" rx="3" fill="url(#bl-shine)" />
      {/* Sharp edge highlight */}
      <rect x="24" y="44" width="8" height="148" fill="rgba(255,255,255,0.14)" />
      {/* Embossed label */}
      <rect x="30" y="75" width="60" height="90" rx="1" fill="none" stroke="rgba(212,175,55,0.3)" strokeWidth="1" />
      <text x="60" y="103" textAnchor="middle" fontSize="6" fill="#D4AF37" fontFamily="'Cormorant Garamond', serif" fontWeight="700" letterSpacing="3">MAQAM</text>
      <line x1="36" y1="108" x2="84" y2="108" stroke="rgba(212,175,55,0.45)" strokeWidth="0.5" />
      <text x="60" y="120" textAnchor="middle" fontSize="5" fill="rgba(212,175,55,0.85)" fontFamily="'Cormorant Garamond', serif" letterSpacing="2">BLEU DE CHANEL</text>
      <text x="60" y="131" textAnchor="middle" fontSize="4.5" fill="rgba(255,255,255,0.45)" fontFamily="'Inter', sans-serif" letterSpacing="1">EAU DE PARFUM</text>
      <text x="60" y="151" textAnchor="middle" fontSize="5.5" fill="rgba(212,175,55,0.6)" fontFamily="'Cormorant Garamond', serif">CHANEL</text>
      <text x="60" y="158" textAnchor="middle" fontSize="3.5" fill="rgba(255,255,255,0.3)" fontFamily="'Inter', sans-serif" letterSpacing="3">PARIS</text>
    </svg>
  );
}

function AcquaBottle({ g, className, animated }: { g: typeof gradients["acqua"]; className: string; animated: boolean }) {
  return (
    <svg viewBox="0 0 120 200" className={`${className} ${animated ? "bottle-float" : ""}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="aq-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={g.bg[0]} />
          <stop offset="50%" stopColor={g.bg[1]} />
          <stop offset="100%" stopColor={g.bg[2]} />
        </linearGradient>
        <linearGradient id="aq-frosted" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
          <stop offset="30%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.15)" />
        </linearGradient>
        <linearGradient id="aq-collar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0D060" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A7A1A" />
        </linearGradient>
        <filter id="aq-shadow"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0B132B" floodOpacity="0.6"/></filter>
      </defs>
      <ellipse cx="60" cy="196" rx="30" ry="5" fill="rgba(0,0,0,0.3)" />
      {/* Cap - cylinder with frosted look */}
      <ellipse cx="60" cy="14" rx="16" ry="4" fill="url(#aq-collar)" />
      <rect x="44" y="10" width="32" height="18" rx="0" fill="rgba(200,230,240,0.5)" />
      <ellipse cx="60" cy="28" rx="16" ry="4" fill="url(#aq-collar)" />
      {/* Neck gold collar */}
      <rect x="46" y="28" width="28" height="10" rx="0" fill="url(#aq-collar)" />
      {/* Neck */}
      <rect x="48" y="38" width="24" height="10" fill="url(#aq-bg)" />
      {/* Body - frosted marine glass */}
      <rect x="20" y="48" width="80" height="148" rx="14" fill="url(#aq-bg)" filter="url(#aq-shadow)" />
      <rect x="20" y="48" width="80" height="148" rx="14" fill="url(#aq-frosted)" />
      {/* Frosted texture */}
      <rect x="22" y="52" width="12" height="140" rx="6" fill="rgba(255,255,255,0.15)" />
      {/* Wave decoration */}
      <path d="M28 120 Q40 112 52 120 Q64 128 76 120 Q88 112 100 120" stroke="rgba(100,200,255,0.25)" strokeWidth="1.5" fill="none" />
      <path d="M28 130 Q40 122 52 130 Q64 138 76 130 Q88 122 100 130" stroke="rgba(100,200,255,0.15)" strokeWidth="1" fill="none" />
      {/* Label */}
      <text x="60" y="90" textAnchor="middle" fontSize="6" fill="#D4AF37" fontFamily="'Cormorant Garamond', serif" fontWeight="700" letterSpacing="2">MAQAM</text>
      <line x1="32" y1="95" x2="88" y2="95" stroke="rgba(212,175,55,0.4)" strokeWidth="0.5" />
      <text x="60" y="106" textAnchor="middle" fontSize="4.8" fill="rgba(212,175,55,0.85)" fontFamily="'Cormorant Garamond', serif" letterSpacing="1">ACQUA DI GIÒ</text>
      <text x="60" y="116" textAnchor="middle" fontSize="4.2" fill="rgba(255,255,255,0.45)" fontFamily="'Inter', sans-serif" letterSpacing="1">PROFONDO</text>
      <text x="60" y="130" textAnchor="middle" fontSize="4" fill="rgba(255,255,255,0.3)" fontFamily="'Inter', sans-serif" letterSpacing="1">GIORGIO ARMANI</text>
    </svg>
  );
}

function YSLBottle({ g, className, animated }: { g: typeof gradients["ysl"]; className: string; animated: boolean }) {
  return (
    <svg viewBox="0 0 120 200" className={`${className} ${animated ? "bottle-float" : ""}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ys-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={g.bg[0]} />
          <stop offset="50%" stopColor={g.bg[1]} />
          <stop offset="100%" stopColor={g.bg[2]} />
        </linearGradient>
        <linearGradient id="ys-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
          <stop offset="40%" stopColor="rgba(255,255,255,0.04)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.3)" />
        </linearGradient>
        <linearGradient id="ys-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E070" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8A6A10" />
        </linearGradient>
        <filter id="ys-shadow"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0B132B" floodOpacity="0.7"/></filter>
        <filter id="ys-glow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <ellipse cx="60" cy="196" rx="28" ry="5" fill="rgba(0,0,0,0.35)" />
      {/* Cap */}
      <rect x="40" y="6" width="40" height="22" rx="3" fill="url(#ys-gold)" />
      <rect x="42" y="8" width="36" height="6" rx="2" fill="rgba(255,255,255,0.3)" />
      {/* Neck */}
      <rect x="49" y="28" width="22" height="14" rx="1" fill="url(#ys-bg)" />
      {/* Heavy glass body */}
      <rect x="24" y="42" width="72" height="153" rx="4" fill="url(#ys-bg)" filter="url(#ys-shadow)" />
      <rect x="24" y="42" width="72" height="153" rx="4" fill="url(#ys-shine)" />
      {/* Edge shine */}
      <rect x="26" y="46" width="9" height="145" rx="4.5" fill="rgba(255,255,255,0.13)" />
      {/* Y metal cut-out overlay */}
      <path d="M30 55 L50 85 L50 130 L70 130 L70 85 L90 55 L80 55 L60 83 L40 55Z" fill="url(#ys-gold)" filter="url(#ys-glow)" opacity="0.9" />
      {/* Label */}
      <rect x="32" y="138" width="56" height="45" rx="2" fill="rgba(255,255,255,0.05)" stroke="rgba(212,175,55,0.3)" strokeWidth="0.5" />
      <text x="60" y="157" textAnchor="middle" fontSize="6" fill="#D4AF37" fontFamily="'Cormorant Garamond', serif" fontWeight="700" letterSpacing="2">MAQAM</text>
      <line x1="38" y1="162" x2="82" y2="162" stroke="rgba(212,175,55,0.4)" strokeWidth="0.5" />
      <text x="60" y="172" textAnchor="middle" fontSize="4.5" fill="rgba(212,175,55,0.8)" fontFamily="'Cormorant Garamond', serif" letterSpacing="1.5">Y EAU DE PARFUM</text>
      <text x="60" y="180" textAnchor="middle" fontSize="4" fill="rgba(255,255,255,0.35)" fontFamily="'Inter', sans-serif" letterSpacing="2">YVES SAINT LAURENT</text>
    </svg>
  );
}
