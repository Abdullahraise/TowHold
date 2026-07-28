import Navbar from "@/components/Navbar";
import SosFlow from "@/components/SosFlow";
import HowItWorks from "@/components/HowItWorks";
import PricingSection from "@/components/PricingSection";
import TrustSection from "@/components/TrustSection";
import Disclaimer from "@/components/Disclaimer";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <SosFlow />
        <div className="border-t border-border">
          <HowItWorks />
        </div>
        <div className="border-t border-border">
          <PricingSection />
        </div>
        <div className="border-t border-border">
          <TrustSection />
        </div>
        <Disclaimer />
      </div>
      <Footer />
    </main>
  );
}
