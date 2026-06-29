"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import { useCart, FREE_SHIPPING } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";
import CheckoutFlow from "./CheckoutFlow";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, total, itemCount } = useCart();
  const { isAr, t } = useLanguage();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const remaining = Math.max(0, FREE_SHIPPING - total);
  const progress = Math.min(100, (total / FREE_SHIPPING) * 100);

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`fixed top-0 bottom-0 ${isAr ? "left-0" : "right-0"} w-full max-w-md bg-[#0f172a] z-50 flex flex-col shadow-2xl border-${isAr ? "r" : "l"} border-gold/15`}
            initial={{ x: isAr ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: isAr ? "-100%" : "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className={`flex items-center justify-between px-6 py-5 border-b border-white/8 ${isAr ? "flex-row-reverse" : ""}`}>
              <div className={`flex items-center gap-3 ${isAr ? "flex-row-reverse" : ""}`}>
                <ShoppingBag size={20} className="text-gold" />
                <h2 className="text-white font-bold text-lg" style={{ fontFamily: isAr ? "Tajawal" : "'Cormorant Garamond', serif" }}>
                  {t("سلة التسوق", "Shopping Cart")}
                </h2>
                {itemCount > 0 && (
                  <span className="w-5 h-5 bg-gold text-midnight text-[10px] font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </div>
              <button onClick={closeCart} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={18} className="text-white/60" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {total > 0 && (
              <div className="px-6 py-4 bg-midnight/50 border-b border-white/5">
                <div className={`flex items-center justify-between mb-2 text-xs ${isAr ? "flex-row-reverse" : ""}`}>
                  <span className="text-white/60" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                    {remaining > 0
                      ? t(`أضف ${remaining.toLocaleString()} ج.م للشحن المجاني!`, `Add ${remaining.toLocaleString()} EGP for free shipping!`)
                      : t("🎉 حصلت على شحن مجاني!", "🎉 You've unlocked free shipping!")}
                  </span>
                  <span className="text-gold font-bold">{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: progress >= 100
                        ? "linear-gradient(90deg, #22c55e, #16a34a)"
                        : "linear-gradient(90deg, #D4AF37, #F0D060)",
                    }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
                {progress >= 100 && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-green-400 text-[10px] mt-1 text-center"
                  >
                    ✓ {t("شحن مجاني مفعّل", "Free shipping activated")}
                  </motion.p>
                )}
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-auto px-6 py-4 space-y-4">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full gap-4 py-20"
                  >
                    <ShoppingBag size={48} className="text-white/10" />
                    <p className="text-white/30 text-sm text-center" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                      {t("سلتك فارغة. استكشف مجموعتنا الرائعة!", "Your cart is empty. Explore our collection!")}
                    </p>
                    <button
                      onClick={closeCart}
                      className="px-6 py-2 border border-gold/30 text-gold text-sm rounded-full hover:bg-gold/10 transition-all"
                    >
                      {t("اكتشف المجموعة", "Explore Collection")}
                    </button>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, x: isAr ? -30 : 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isAr ? -30 : 30, height: 0 }}
                      transition={{ type: "spring", damping: 25 }}
                      className={`flex gap-4 p-3 bg-white/5 rounded-xl border border-white/8 hover:border-gold/20 transition-colors ${isAr ? "flex-row-reverse" : ""}`}
                    >
                      {/* Bottle thumbnail */}
                      <div className="w-16 h-20 bg-midnight rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg viewBox="0 0 120 200" className="h-16 w-auto">
                          {item.product.bottleType === "sauvage" && (
                            <rect x="25" y="42" width="70" height="150" rx="8" fill="#1a2a5e" />
                          )}
                          {item.product.bottleType === "bleu" && (
                            <rect x="22" y="42" width="76" height="152" rx="3" fill="#0a0f2e" />
                          )}
                          {item.product.bottleType === "acqua" && (
                            <rect x="20" y="48" width="80" height="148" rx="14" fill="#0d4a6b" />
                          )}
                          {item.product.bottleType === "ysl" && (
                            <rect x="24" y="42" width="72" height="153" rx="4" fill="#2e1010" />
                          )}
                          <rect x="40" y="6" width="40" height="20" rx="3" fill="#D4AF37" />
                          <text x="60" y="120" textAnchor="middle" fontSize="8" fill="#D4AF37" fontFamily="Cormorant Garamond, serif">M</text>
                        </svg>
                      </div>

                      {/* Info */}
                      <div className={`flex-1 min-w-0 ${isAr ? "text-right" : "text-left"}`}>
                        <p className="text-white text-xs font-semibold truncate" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                          {isAr ? item.product.nameAr : item.product.nameEn}
                        </p>
                        <p className="text-gold text-sm font-bold mt-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                          {item.product.price.toLocaleString()} {t("ج.م", "EGP")}
                        </p>

                        {/* Quantity controls */}
                        <div className={`flex items-center gap-2 mt-2 ${isAr ? "flex-row-reverse" : ""}`}>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center hover:border-gold/50 hover:text-gold transition-colors text-white/60"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-white text-xs font-bold w-5 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center hover:border-gold/50 hover:text-gold transition-colors text-white/60"
                          >
                            <Plus size={10} />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="ms-auto p-1 text-red-400/60 hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-white/8 space-y-4">
                <div className={`flex items-center justify-between ${isAr ? "flex-row-reverse" : ""}`}>
                  <span className="text-white/60 text-sm" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                    {t("الإجمالي", "Total")}
                  </span>
                  <span className="text-gold font-bold text-xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {total.toLocaleString()} {t("ج.م", "EGP")}
                  </span>
                </div>
                <motion.button
                  onClick={() => { closeCart(); setCheckoutOpen(true); }}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-gold text-midnight font-bold rounded-full text-sm hover:bg-gold/90 transition-all duration-300 shadow-lg shadow-gold/20"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {t("متابعة الدفع", "Proceed to Checkout")}
                  <ArrowRight size={16} className={isAr ? "rotate-180" : ""} />
                </motion.button>
                <p className="text-white/30 text-[10px] text-center" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                  {t("دفع آمن 100% · Instapay · Vodafone Cash · Cards", "100% Secure · Instapay · Vodafone Cash · Cards")}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout */}
      <CheckoutFlow isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}
