"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Phone } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import Logo from "./Logo";

export default function AuthModal() {
  const { isAuthOpen, authMode, closeAuth, signIn, signUp } = useAuth();
  const { isAr, t } = useLanguage();
  const [mode, setMode] = useState<"signin" | "signup">(authMode);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [otpMode, setOtpMode] = useState(false);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      if (mode === "signin") signIn(form.email, form.password);
      else signUp(form.name, form.email, form.password);
      setLoading(false);
    }, 1200);
  };

  const handleGoogle = () => {
    setLoading(true);
    setTimeout(() => {
      signIn("user@gmail.com", "");
      setLoading(false);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isAuthOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAuth}
          />
          <motion.div
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md z-50 bg-[#0c1225] rounded-3xl border border-gold/20 overflow-hidden shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 25 }}
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 pt-6 pb-4">
              <Logo size="sm" />
              <button onClick={closeAuth} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={16} className="text-white/60" />
              </button>
            </div>

            <div className="px-6 pb-8">
              {/* Tabs */}
              <div className="flex gap-1 p-1 bg-white/5 rounded-xl mb-6">
                {(["signin", "signup"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      mode === m ? "bg-gold text-midnight" : "text-white/50 hover:text-white"
                    }`}
                    style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
                  >
                    {m === "signin" ? t("تسجيل الدخول", "Sign In") : t("إنشاء حساب", "Sign Up")}
                  </button>
                ))}
              </div>

              {/* Google */}
              <motion.button
                onClick={handleGoogle}
                className="w-full flex items-center justify-center gap-3 py-3 border border-white/15 rounded-xl text-white/80 text-sm hover:bg-white/5 transition-all mb-4"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                {t("المتابعة بـ Google", "Continue with Google")}
              </motion.button>

              {/* Divider */}
              <div className={`flex items-center gap-3 mb-4 ${isAr ? "flex-row-reverse" : ""}`}>
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-white/30 text-xs">{t("أو", "or")}</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Phone toggle */}
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setOtpMode(false)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs border transition-all ${
                    !otpMode ? "border-gold/50 text-gold bg-gold/10" : "border-white/10 text-white/40"
                  }`}
                >
                  <Mail size={12} /> {t("بريد إلكتروني", "Email")}
                </button>
                <button
                  onClick={() => setOtpMode(true)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs border transition-all ${
                    otpMode ? "border-gold/50 text-gold bg-gold/10" : "border-white/10 text-white/40"
                  }`}
                >
                  <Phone size={12} /> {t("رقم الهاتف", "Phone")}
                </button>
              </div>

              {/* Form */}
              <AnimatePresence mode="wait">
                {!otpMode ? (
                  <motion.div key="email" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                    {mode === "signup" && (
                      <input
                        type="text"
                        placeholder={t("الاسم الكامل", "Full Name")}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-gold/50"
                        style={{ fontFamily: isAr ? "Tajawal" : "Inter", direction: isAr ? "rtl" : "ltr" }}
                      />
                    )}
                    <input
                      type="email"
                      placeholder={t("البريد الإلكتروني", "Email Address")}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-gold/50"
                      style={{ fontFamily: "Inter", direction: "ltr" }}
                    />
                    <input
                      type="password"
                      placeholder={t("كلمة المرور", "Password")}
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-gold/50"
                      style={{ fontFamily: "Inter", direction: "ltr" }}
                    />
                  </motion.div>
                ) : (
                  <motion.div key="phone" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                    <div className={`flex gap-2 ${isAr ? "flex-row-reverse" : ""}`}>
                      <span className="px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white/60 text-sm">🇪🇬 +20</span>
                      <input
                        type="tel"
                        placeholder="01X XXXX XXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-gold/50"
                        style={{ fontFamily: "Inter", direction: "ltr" }}
                      />
                    </div>
                    <p className="text-white/30 text-xs text-center" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                      {t("سنرسل لك رمز OTP للتحقق", "We'll send you an OTP verification code")}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit */}
              <motion.button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-4 bg-gold text-midnight font-bold rounded-xl mt-4 hover:bg-gold/90 transition-all disabled:opacity-60"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.div
                      className="w-4 h-4 border-2 border-midnight/30 border-t-midnight rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    />
                    {t("جاري...", "Loading...")}
                  </span>
                ) : mode === "signin" ? t("تسجيل الدخول", "Sign In") : t("إنشاء حساب", "Create Account")}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
