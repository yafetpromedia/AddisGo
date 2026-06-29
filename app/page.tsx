import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { LiveStatsBar } from "@/components/sections/LiveStatsBar";
import { RouteFinderSection } from "@/components/sections/RouteFinderSection";
import { InteractiveJourney } from "@/components/sections/InteractiveJourney";
import { PhoneMockupSection } from "@/components/sections/PhoneMockupSection";
import { WhyAddisGo } from "@/components/sections/WhyAddisGo";
import { TransportGallery } from "@/components/sections/TransportGallery";
import { MapSection } from "@/components/sections/MapSection";
import { WhoUses } from "@/components/sections/WhoUses";
import { JourneyStatsSection } from "@/components/sections/JourneyStatsSection";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { AdminDashboard } from "@/components/sections/AdminDashboard";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQSection } from "@/components/sections/FAQSection";
import { DownloadSection } from "@/components/sections/DownloadSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <LiveStatsBar />
        <RouteFinderSection />
        <InteractiveJourney />
        <PhoneMockupSection />
        <WhyAddisGo />
        <TransportGallery />
        <MapSection />
        <WhoUses />
        <JourneyStatsSection />
        <CommunitySection />
        <AdminDashboard />
        <Testimonials />
        <Pricing />
        <FAQSection />
        <DownloadSection />
      </main>
      <Footer />
    </>
  );
}
