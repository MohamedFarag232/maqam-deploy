"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, CreditCard, Smartphone, Building2, ArrowRight, ArrowLeft, Package } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

interface CheckoutFlowProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = "shipping" | "payment" | "success";

const paymentMethods = [
  { id: "fawry", label: "Fawry", labelAr: "فوري", icon: "🏪", color: "#f97316" },
  { id: "instapay", label: "InstaPay", labelAr: "إنستاباي", icon: "⚡", color: "#6366f1" },
  { id: "vodafone", label: "Vodafone Cash", labelAr: "فودافون كاش", icon: "📱", color: "#ef4444" },
  { id: "card", label: "Credit/Debit Card", labelAr: "بطاقة ائتمان", icon: "💳", color: "#D4AF37" },
];

function Confetti() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-sm"
          style={{
            backgroundColor: ["#D4AF37", "#F0D060", "#ffffff", "#22c55e"][i % 4],
            left: `${Math.random() * 100}%`,
            top: "-10px",
          }}
          animate={{
            y: ["0vh", "110vh"],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
            opacity: [1, 0.5, 0],
          }}
          transition={{
            duration: Math.random() * 2 + 2,
            delay: Math.random() * 1.5,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

export default function CheckoutFlow({ isOpen, onClose }: CheckoutFlowProps) {
  const { isAr, t } = useLanguage();
  const { total, clearCart } = useCart();
  const [step, setStep] = useState<Step>("shipping");
  const [selectedPayment, setSelectedPayment] = useState("fawry");
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "" });

  const handleShippingNext = () => {
    if (form.name && form.phone && form.address) setStep("payment");
  };

  const handlePaymentSubmit = () => {
    setStep("success");
    clearCart();
  };

  const handleClose = () => {
    setStep("shipping");
    setForm({ name: "", phone: "", address: "", city: "" });
    onClose();
  };

  const steps = [
    { id: "shipping", label: t("الشحن", "Shipping"), num: 1 },
    { id: "payment", label: t("الدفع", "Payment"), num: 2 },
    { id: "success", label: t("تأكيد", "Confirm"), num: 3 },
  ];

  const currentStep = steps.findIndex((s) => s.id === step);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={step === "success" ? handleClose : undefined}
          />
          <motion.div
            className="fixed inset-4 md:inset-16 z-50 bg-[#0c1225] rounded-3xl border border-gold/20 overflow-hidden flex flex-col"
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.93 }}
            transition={{ type: "spring", damping: 25 }}
          >
            {/* Header */}
            <div className={`flex items-center justify-between px-6 py-5 border-b border-white/8 ${isAr ? "flex-row-reverse" : ""}`}>
              <h2 className="text-white font-bold text-lg" style={{ fontFamily: isAr ? "Tajawal" : "'Cormorant Garamond', serif" }}>
                {t("إتمام الطلب", "Complete Your Order")}
              </h2>
              <button onClick={handleClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={18} className="text-white/60" />
              </button>
            </div>

            {/* Progress steps */}
            {step !== "success" && (
              <div className="px-6 py-4 border-b border-white/5">
                <div className={`flex items-center gap-2 ${isAr ? "flex-row-reverse" : ""}`}>
                  {steps.map((s, i) => (
                    <div key={s.id} className={`flex items-center gap-2 ${isAr ? "flex-row-reverse" : ""}`}>
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                        i <= currentStep ? "bg-gold text-midnight" : "bg-white/10 text-white/30"
                      }`}>
                        {i < currentStep ? <Check size={12} /> : s.num}
                      </div>
                      <span className={`text-xs font-medium ${i <= currentStep ? "text-gold" : "text-white/30"}`}
                        style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                        {s.label}
                      </span>
                      {i < steps.length - 1 && (
                        <div className={`flex-1 h-px w-8 mx-1 ${i < currentStep ? "bg-gold/60" : "bg-white/10"}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-auto p-6">
              <AnimatePresence mode="wait">
                {step === "shipping" && (
                  <motion.div key="ship" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                    className="max-w-md mx-auto space-y-4">
                    <h3 className="text-white font-semibold text-lg mb-6" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                      {t("بيانات الشحن", "Shipping Information")}
                    </h3>
                    {[
                      { key: "name", ar: "الاسم الكامل", en: "Full Name", type: "text" },
                      { key: "phone", ar: "رقم الهاتف", en: "Phone Number", type: "tel" },
                      { key: "address", ar: "العنوان التفصيلي", en: "Detailed Address", type: "text" },
                      { key: "city", ar: "المحافظة", en: "City / Governorate", type: "text" },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="text-white/50 text-xs mb-1.5 block" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                          {isAr ? field.ar : field.en}
                        </label>
                        <input
                          type={field.type}
                          value={form[field.key as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
                          style={{ fontFamily: isAr ? "Tajawal" : "Inter", direction: isAr ? "rtl" : "ltr" }}
                          placeholder={isAr ? field.ar : field.en}
                        />
                      </div>
                    ))}
                    <motion.button
                      onClick={handleShippingNext}
                      disabled={!form.name || !form.phone || !form.address}
                      className="w-full py-4 bg-gold text-midnight font-bold rounded-full mt-4 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gold/90 transition-all"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {t("التالي: الدفع", "Next: Payment")}
                    </motion.button>
                  </motion.div>
                )}

                {step === "payment" && (
                  <motion.div key="pay" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                    className="max-w-md mx-auto">
                    <h3 className="text-white font-semibold text-lg mb-6" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                      {t("طريقة الدفع", "Payment Method")}
                    </h3>
                    <div className="space-y-3 mb-6">
                      {paymentMethods.map((method) => (
                        <motion.button
                          key={method.id}
                          onClick={() => setSelectedPayment(method.id)}
                          className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 ${isAr ? "flex-row-reverse" : ""} ${
                            selectedPayment === method.id
                              ? "border-gold bg-gold/10"
                              : "border-white/10 bg-white/5 hover:border-white/20"
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <span className="text-2xl">{method.icon}</span>
                          <span className="text-white font-medium" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                            {isAr ? method.labelAr : method.label}
                          </span>
                          {selectedPayment === method.id && (
                            <Check size={16} className="text-gold ms-auto" />
                          )}
                        </motion.button>
                      ))}
                    </div>

                    {/* Order summary */}
                    <div className="p-4 bg-white/5 rounded-xl border border-white/8 mb-4">
                      <div className={`flex justify-between text-sm ${isAr ? "flex-row-reverse" : ""}`}>
                        <span className="text-white/60">{t("إجمالي الطلب", "Order Total")}</span>
                        <span className="text-gold font-bold">{total.toLocaleString()} {t("ج.م", "EGP")}</span>
                      </div>
                      <div className={`flex justify-between text-sm mt-1 ${isAr ? "flex-row-reverse" : ""}`}>
                        <span className="text-white/60">{t("الشحن", "Shipping")}</span>
                        <span className="text-green-400 text-xs">{total >= 1500 ? t("مجاني", "FREE") : "50 EGP"}</span>
                      </div>
                    </div>

                    <div className={`flex gap-3 ${isAr ? "flex-row-reverse" : ""}`}>
                      <button
                        onClick={() => setStep("shipping")}
                        className="flex items-center gap-1 px-4 py-3 border border-white/10 text-white/60 rounded-full hover:bg-white/5 text-sm transition-all"
                      >
                        <ArrowLeft size={14} className={isAr ? "rotate-180" : ""} />
                        {t("رجوع", "Back")}
                      </button>
                      <motion.button
                        onClick={handlePaymentSubmit}
                        className="flex-1 py-3 bg-gold text-midnight font-bold rounded-full text-sm hover:bg-gold/90 transition-all"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {t("تأكيد الطلب", "Place Order")}
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {step === "success" && (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center h-full py-16 relative">
                    <Confetti />
                    <motion.div
                      className="w-24 h-24 rounded-full bg-green-500/20 border-2 border-green-500/50 flex items-center justify-center mb-6"
                      animate={{ scale: [0.8, 1.1, 1] }}
                      transition={{ duration: 0.6 }}
                    >
                      <Check size={48} className="text-green-400" />
                    </motion.div>
                    <h3 className="text-white text-2xl font-bold mb-3" style={{ fontFamily: isAr ? "Tajawal" : "'Cormorant Garamond', serif" }}>
                      {t("🎉 تم تأكيد طلبك!", "🎉 Order Confirmed!")}
                    </h3>
                    <p className="text-white/50 text-sm max-w-xs" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                      {t(
                        "سيصلك طلبك خلال 24-48 ساعة. شكراً لثقتك في مَقام!",
                        "Your order will arrive in 24-48 hours. Thank you for choosing MAQAM!"
                      )}
                    </p>
                    <div className="flex items-center gap-2 mt-4 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                      <Package size={14} className="text-gold" />
                      <span className="text-gold text-xs font-medium">#{Math.floor(Math.random() * 900000 + 100000)}</span>
                    </div>
                    <motion.button
                      onClick={handleClose}
                      className="mt-8 px-8 py-3 bg-gold text-midnight font-bold rounded-full hover:bg-gold/90 transition-all"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      {t("العودة للرئيسية", "Back to Home")}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
