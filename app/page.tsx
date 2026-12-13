import Navbar from "@/components/navbar";
import HeroSection from "@/components/sections/hero-section";
import StatsSection from "@/components/sections/stats-section";
import HowItWorksSection from "@/components/sections/how-it-works-section";
import EventsSection from "@/components/sections/events-section";
import PartnersSection from "@/components/sections/partners-section";
import SupportCtaSection from "@/components/sections/support-cta-section";
import Footer from "@/components/footer";
import StructuredData from "./structured-data";
import { Metadata } from "next";

// Rebuild at most twice a day so the next event and the stats stay current.
export const revalidate = 43200;

export const metadata: Metadata = {
  title: "UPAI Labs Foundation | AI talent and research in Uttar Pradesh",
  description:
    "UPAI Labs Foundation is a Section 8 not-for-profit in Lucknow. It runs AI Community Lucknow and Lucknow AI Labs, building AI talent, open source and research in Uttar Pradesh.",
  alternates: { canonical: "/" },
};

const divider = (
  <div className="h-px w-full max-w-5xl mx-auto bg-gradient-to-r from-transparent via-white/10 to-transparent" />
);

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <StructuredData />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <div className="space-y-12 md:space-y-16 pb-16">
          <StatsSection />
          {divider}
          <HowItWorksSection />
          {divider}
          <EventsSection />
          {divider}
          <PartnersSection />
          <SupportCtaSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
