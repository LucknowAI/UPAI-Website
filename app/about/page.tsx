import Navbar from "@/components/navbar";
import AboutSection from "@/components/sections/about-section";
import FamilySection from "@/components/sections/family-section";
import PeopleSection from "@/components/sections/people-section";
import GovernanceSection from "@/components/sections/governance-section";
import PartnersSection from "@/components/sections/partners-section";
import Footer from "@/components/footer";
import { Metadata } from "next";

// Rebuild at most twice a day so the calculated numbers stay current.
export const revalidate = 43200;

export const metadata: Metadata = {
  title: "About | UPAI Labs",
  description:
    "About UPAI Labs Foundation, a Section 8 not-for-profit in Lucknow: how it is organised, who runs it, its registration details and its partners.",
  alternates: { canonical: "/about" },
}

const divider = (
  <div className="container">
    <div className="h-px bg-white/10" />
  </div>
);

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-1 pt-20">
        <AboutSection />
        {divider}
        <FamilySection id="organisation" heading="How we're organised" />
        {divider}
        <PeopleSection />
        {divider}
        <GovernanceSection />
        {divider}
        <PartnersSection />
      </main>
      <Footer />
    </div>
  );
}
