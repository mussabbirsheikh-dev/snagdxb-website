import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStats from "@/components/TrustStats";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import InspectionProcess from "@/components/InspectionProcess";
import SampleReport from "@/components/SampleReport";
import Technology from "@/components/Technology";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <TrustStats />
      <WhyChooseUs />
      <Services />
      <HowItWorks />
      <InspectionProcess />
      <SampleReport />
      <Technology />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
