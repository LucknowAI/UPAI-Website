import Navbar from "@/components/navbar";
import AboutSection from "@/components/sections/about-section";
import StructureSection from "@/components/sections/structure-section";
import PeopleSection from "@/components/sections/people-section";
import PartnersSection from "@/components/sections/partners-section";
import Footer from "@/components/footer";
import { Metadata } from "next";

// Rebuild at most twice a day so the calculated numbers stay current.
export const revalidate = 43200;

export const metadata: Metadata = {
  title: "About | UPAI Labs",
  description:
    "About UPAI Labs Foundation, a Section 8 not-for-profit in Lucknow: how it is organised, who runs it, its partners and its registration details.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-1 pt-20">
        <div className="space-y-12 md:space-y-16 pb-16">
          <AboutSection />
          <StructureSection />
          <PeopleSection />
          <PartnersSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
