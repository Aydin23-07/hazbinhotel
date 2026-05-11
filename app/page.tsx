import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import HeroSection from "@/app/components/sections/HeroSection";
import FilmsSection from "@/app/components/sections/FilmsSection";
import ShortsSection from "@/app/components/sections/ShortsSection";

/**
 * Hazbin Mehmonxonasi — Bosh sahifa
 * 3 ta asosiy section: Hero, Filmlar (>10 min), Shorts (<10 min)
 */
export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <FilmsSection />
        <ShortsSection />
      </main>
      <Footer />
    </>
  );
}
