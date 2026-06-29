"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, User, Menu, X, Globe } from "lucide-react";
import Logo from "./Logo";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { toggleLanguage, isAr, t } = useLanguage();
  const { itemCount, openCart } = useCart();
  const { user, openAuth, openDashboard } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { ar: "المجموعة", en: "Collection", href: "#products" },
    { ar: "اختبار العطور", en: "Scent Quiz", href: "#quiz" },
    { ar: "تواصل معنا", en: "Contact", href: "#footer" },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-midnight/95 backdrop-blur-xl shadow-lg shadow-black/30" : "bg-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="flex-shrink-0">
          <Logo size="md" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.en}
              href={link.href}
              className="text-sm text-white/70 hover:text-gold transition-colors duration-300 tracking-wide"
              style={{ fontFamily: isAr ? "Tajawal, sans-serif" : "'Cormorant Garamond', serif" }}
            >
              {isAr ? link.ar : link.en}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <motion.button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gold/30 text-gold text-xs font-medium hover:bg-gold/10 transition-all duration-300"
            whileTap={{ scale: 0.95 }}
          >
            <Globe size={12} />
            <span>{isAr ? "EN" : "ع"}</span>
          </motion.button>

          {/* User */}
          <motion.button
            onClick={() => user ? openDashboard() : openAuth("signin")}
            className="p-2 rounded-full hover:bg-white/10 transition-all duration-300 relative"
            whileTap={{ scale: 0.9 }}
          >
            {user ? (
              <div className="w-7 h-7 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center">
                <span className="text-gold text-xs font-bold">
                  {(isAr ? user.nameAr : user.name).charAt(0).toUpperCase()}
                </span>
              </div>
            ) : (
              <User size={18} className="text-white/80" />
            )}
          </motion.button>

          {/* Cart */}
          <motion.button
            onClick={openCart}
            className="relative p-2 rounded-full hover:bg-white/10 transition-all duration-300"
            whileTap={{ scale: 0.9 }}
          >
            <ShoppingCart size={18} className="text-white/80" />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  key="badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 w-4.5 h-4.5 min-w-[18px] min-h-[18px] bg-gold rounded-full text-[10px] font-bold text-midnight flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Mobile Menu */}
          <button
            className="md:hidden p-2 text-white/80"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-midnight/98 backdrop-blur-xl border-t border-white/5"
          >
            <nav className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.en}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/70 hover:text-gold transition-colors py-2 border-b border-white/5"
                  style={{ fontFamily: isAr ? "Tajawal, sans-serif" : "Inter, sans-serif" }}
                >
                  {isAr ? link.ar : link.en}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
