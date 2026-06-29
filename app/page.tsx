"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import ProductGrid from "@/components/ProductGrid";
import PerfumeQuiz from "@/components/PerfumeQuiz";
import ReviewSection from "@/components/ReviewSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <main className="min-h-screen bg-midnight">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Modals & Drawers (rendered at root level for z-index) */}
      <CartDrawer />
      <AuthModal />
      <Dashboard />

      {/* Page Sections */}
      <Hero />
      <TrustBadges />
      <ProductGrid />
      <PerfumeQuiz />
      <ReviewSection />
      <Footer />
    </main>
  );
}
