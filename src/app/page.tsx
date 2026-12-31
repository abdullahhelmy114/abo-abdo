import { CartDrawer } from "@/components/CartDrawer";
import { CateringSection } from "@/components/CateringSection";
import { ContactSection } from "@/components/ContactSection";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MenuSection } from "@/components/MenuSection";
import { PriceNoticeBanner } from "@/components/PriceNoticeBanner";
import { WeeklyScheduleStrip } from "@/components/WeeklyScheduleStrip";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <PriceNoticeBanner />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <WeeklyScheduleStrip />
        <MenuSection />
        <CateringSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
      <CartDrawer />
    </div>
  );
}
