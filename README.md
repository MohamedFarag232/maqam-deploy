# MAQAM — مَقام | Haute Parfumerie

<div align="center">

![MAQAM Logo](./public/og-preview.png)

**Premium Arabic-first luxury perfume e-commerce platform**

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff69b4)](https://framer-motion.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org)

[**Live Demo →**](https://maqam.vercel.app)

</div>

---

## ✨ Features

### 🌍 Bilingual AR/EN with RTL/LTR
- Default Arabic (RTL) with instant toggle to English (LTR)
- Animated logo transitions between مَقام and "MAQAM — Haute Parfumerie"
- Full content localization across every component

### 🏺 4 Luxury Perfume Products
| Product | Price |
|---|---|
| Dior Sauvage EDT | 566 EGP |
| Bleu de Chanel EDP | 649 EGP |
| Acqua di Giò Profondo | 599 EGP |
| YSL Y EDP | 549 EGP |

Each with custom 3D-shaded SVG bottle illustrations, scent notes, performance metrics, and customer reviews.

### 🧠 High-Conversion UX Mechanics
- 🔥 **Urgency**: Pulsing "Limited Stock" badges
- 👥 **Social Proof**: Live viewer counters + masonry reviews
- 🚚 **Free Shipping Bar**: Animated progress toward 1500 EGP
- 🛡️ **Trust Badges**: Authentic guarantee + 14-day returns
- 🎯 **Scent Finder Quiz**: 4-step quiz → personalized recommendation
- 🎉 **Gamification**: Confetti success on order completion

### 🛍️ Complete Shopping Journey
- Product grid → Quick View modal (4 tabs) → Cart drawer → Checkout
- Egyptian payment methods: Fawry, InstaPay, Vodafone Cash, Cards
- Auth modal: Google OAuth + Email + Phone/OTP
- User dashboard with order tracking timeline

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: TailwindCSS v4 with `@theme` design tokens
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Tajawal + Cormorant Garamond + Inter (Google Fonts)
- **Language**: TypeScript

---

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # TailwindCSS v4 @theme tokens
│   ├── layout.tsx           # Root layout + providers
│   └── page.tsx             # Main page
├── components/
│   ├── Navbar.tsx           # Sticky nav with scroll effect
│   ├── Hero.tsx             # Cinematic hero section
│   ├── ProductGrid.tsx      # 4-column product grid
│   ├── ProductCard.tsx      # Card with live viewer count
│   ├── ProductModal.tsx     # Quick view with 4 tabs
│   ├── CartDrawer.tsx       # Slide-in cart + shipping bar
│   ├── CheckoutFlow.tsx     # Multi-step checkout
│   ├── AuthModal.tsx        # Sign In/Up modal
│   ├── Dashboard.tsx        # User dashboard
│   ├── PerfumeQuiz.tsx      # 4-step scent finder
│   ├── ReviewSection.tsx    # Masonry review grid
│   ├── TrustBadges.tsx      # Trust + payment strip
│   ├── BottleRenderer.tsx   # SVG bottle illustrations
│   ├── Logo.tsx             # Animated bilingual logo
│   └── Footer.tsx           # Footer
├── context/
│   ├── LanguageContext.tsx  # AR/EN + RTL/LTR
│   ├── CartContext.tsx      # Cart state
│   └── AuthContext.tsx      # Auth state
└── data/
    └── products.ts          # Full product catalog
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `midnight` | `#0B132B` | Primary background |
| `charcoal` | `#1C1C2E` | Card backgrounds |
| `gold` | `#D4AF37` | Accents & CTAs |
| `gold-light` | `#F0D060` | Hover states |

---

## 📄 License

MIT License — Built with ❤️ for مَقام Haute Parfumerie
