import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "مَقام — MAQAM | Haute Parfumerie",
  description:
    "اكتشف أرقى العطور العالمية في مَقام. Dior Sauvage, Bleu de Chanel, Acqua di Giò, YSL Y — جودة مضمونة، توصيل سريع، وأسعار تنافسية. Discover the world's finest fragrances.",
  keywords: ["عطور", "perfume", "مقام", "MAQAM", "Dior Sauvage", "Bleu de Chanel", "YSL", "Acqua di Gio"],
  openGraph: {
    title: "مَقام — MAQAM | Haute Parfumerie",
    description: "اكتشف أرقى العطور العالمية في مَقام",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>
          <AuthProvider>
            <CartProvider>
              {children}
            </CartProvider>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
