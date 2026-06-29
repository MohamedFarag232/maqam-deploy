"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Package, Clock, CheckCircle, Truck, MapPin, User, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

const mockOrders = [
  {
    id: "MQ-20519",
    date: "2025-06-24",
    dateAr: "٢٤ يونيو ٢٠٢٥",
    product: "Dior Sauvage EDT",
    productAr: "ديور سوفاج EDT",
    status: "delivered",
    statusAr: "تم التوصيل",
    statusEn: "Delivered",
    total: 566,
    steps: [4, 4, 4, 4],
  },
  {
    id: "MQ-20612",
    date: "2025-06-28",
    dateAr: "٢٨ يونيو ٢٠٢٥",
    product: "YSL Y EDP",
    productAr: "إيف سان لوران Y EDP",
    status: "shipping",
    statusAr: "في الطريق إليك",
    statusEn: "Out for Delivery",
    total: 549,
    steps: [4, 4, 4, 0],
  },
];

const statusSteps = [
  { iconEl: CheckCircle, ar: "تم الطلب", en: "Ordered" },
  { iconEl: Package, ar: "قيد التجهيز", en: "Processing" },
  { iconEl: Truck, ar: "في الشحن", en: "Shipped" },
  { iconEl: MapPin, ar: "تم التوصيل", en: "Delivered" },
];

export default function Dashboard() {
  const { isDashboardOpen, closeDashboard, user, signOut } = useAuth();
  const { isAr, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"orders" | "profile">("orders");

  return (
    <AnimatePresence>
      {isDashboardOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDashboard}
          />
          <motion.div
            className="fixed inset-4 md:inset-10 z-50 bg-[#0c1225] rounded-3xl border border-gold/20 overflow-hidden flex flex-col shadow-2xl"
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.93 }}
            transition={{ type: "spring", damping: 25 }}
          >
            {/* Header */}
            <div className={`flex items-center justify-between px-6 py-5 border-b border-white/8 bg-midnight/60 ${isAr ? "flex-row-reverse" : ""}`}>
              <div className={`flex items-center gap-3 ${isAr ? "flex-row-reverse" : ""}`}>
                <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
                  <User size={18} className="text-gold" />
                </div>
                <div className={isAr ? "text-right" : "text-left"}>
                  <p className="text-white font-semibold text-sm" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                    {user ? (isAr ? user.nameAr : user.name) : ""}
                  </p>
                  <p className="text-white/40 text-xs">{user?.email}</p>
                </div>
              </div>
              <div className={`flex items-center gap-2 ${isAr ? "flex-row-reverse" : ""}`}>
                <button
                  onClick={signOut}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-red-400/70 hover:text-red-400 text-xs border border-red-400/20 rounded-full hover:bg-red-400/10 transition-all"
                >
                  <LogOut size={12} />
                  {t("خروج", "Sign Out")}
                </button>
                <button onClick={closeDashboard} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={18} className="text-white/60" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className={`flex gap-1 px-6 py-3 border-b border-white/5 ${isAr ? "flex-row-reverse" : ""}`}>
              {(["orders", "profile"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                    activeTab === tab ? "bg-gold/10 text-gold border border-gold/30" : "text-white/40 hover:text-white"
                  }`}
                  style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}
                >
                  {tab === "orders" ? t("طلباتي", "My Orders") : t("الملف الشخصي", "Profile")}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6">
              <AnimatePresence mode="wait">
                {activeTab === "orders" && (
                  <motion.div key="orders" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="space-y-6">
                    {mockOrders.map((order) => (
                      <div key={order.id} className="bg-white/5 rounded-2xl border border-white/8 p-5">
                        {/* Order header */}
                        <div className={`flex items-center justify-between mb-4 ${isAr ? "flex-row-reverse" : ""}`}>
                          <div className={isAr ? "text-right" : "text-left"}>
                            <p className="text-gold font-bold text-sm font-mono">{order.id}</p>
                            <p className="text-white font-medium text-sm mt-0.5" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                              {isAr ? order.productAr : order.product}
                            </p>
                            <p className="text-white/30 text-xs mt-0.5">{isAr ? order.dateAr : order.date}</p>
                          </div>
                          <div className={`text-${isAr ? "left" : "right"}`}>
                            <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                              order.status === "delivered"
                                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                            }`}>
                              {isAr ? order.statusAr : order.statusEn}
                            </span>
                            <p className="text-gold font-bold text-lg mt-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                              {order.total} {t("ج.م", "EGP")}
                            </p>
                          </div>
                        </div>

                        {/* Tracking timeline */}
                        <div className={`flex items-center gap-0 ${isAr ? "flex-row-reverse" : ""}`}>
                          {statusSteps.map((s, i) => (
                            <div key={s.en} className={`flex items-center flex-1 ${isAr ? "flex-row-reverse" : ""}`}>
                              <div className="flex flex-col items-center gap-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                                  order.steps[i] > 0
                                    ? "bg-gold/20 border-gold text-gold"
                                    : "bg-white/5 border-white/15 text-white/20"
                                }`}>
                                  <s.iconEl size={14} />
                                </div>
                                <span className="text-[9px] text-center text-white/40 w-12 leading-tight"
                                  style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                                  {isAr ? s.ar : s.en}
                                </span>
                              </div>
                              {i < statusSteps.length - 1 && (
                                <div className={`flex-1 h-0.5 mx-1 ${
                                  order.steps[i] > 0 && order.steps[i + 1] > 0 ? "bg-gold/50" : "bg-white/10"
                                }`} />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === "profile" && (
                  <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="max-w-md space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/8">
                      <div className="w-16 h-16 rounded-full bg-gold/20 border-2 border-gold/40 flex items-center justify-center">
                        <User size={28} className="text-gold" />
                      </div>
                      <div className={isAr ? "text-right" : "text-left"}>
                        <p className="text-white font-bold text-lg" style={{ fontFamily: isAr ? "Tajawal" : "Inter" }}>
                          {user ? (isAr ? user.nameAr : user.name) : ""}
                        </p>
                        <p className="text-white/40 text-sm">{user?.email}</p>
                        <span className="text-xs text-gold px-2 py-0.5 bg-gold/10 border border-gold/20 rounded-full mt-1 inline-block">
                          {t("عضو مميز", "Premium Member")}
                        </span>
                      </div>
                    </div>
                    {[
                      { label: t("الاسم", "Name"), value: user ? (isAr ? user.nameAr : user.name) : "" },
                      { label: t("البريد الإلكتروني", "Email"), value: user?.email || "" },
                      { label: t("العضوية", "Membership"), value: t("مميز", "Premium") },
                      { label: t("نقاط المكافآت", "Reward Points"), value: "1,250 pts" },
                    ].map((item) => (
                      <div key={item.label} className={`flex items-center justify-between p-3 bg-white/3 rounded-xl border border-white/5 ${isAr ? "flex-row-reverse" : ""}`}>
                        <span className="text-white/40 text-xs">{item.label}</span>
                        <span className="text-white text-sm font-medium" style={{ fontFamily: "Inter" }}>{item.value}</span>
                      </div>
                    ))}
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
