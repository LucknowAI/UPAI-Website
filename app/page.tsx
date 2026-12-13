import Navbar from "@/components/navbar";
import HeroSection from "@/components/sections/hero-section";
import StatsSection from "@/components/sections/stats-section";
import FamilySection from "@/components/sections/family-section";
import EventsSection from "@/components/sections/events-section";
import PeopleSection from "@/components/sections/people-section";
import PartnersSection from "@/components/sections/partners-section";
import GetInvolvedSection from "@/components/sections/get-involved-section";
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
  <div className="container">
    <div className="h-px bg-white/10" />
  </div>
);

// The order follows what a first-time visitor, or a funder, needs to know:
// who we are, what we have done, how we work, the latest work, who runs it,
// who we work with, and how to get involved.
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <StructuredData />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        {divider}
        <StatsSection />
        {divider}
        <FamilySection />
        {divider}
        <EventsSection />
        {divider}
        <PeopleSection onHome />
        {divider}
        <PartnersSection />
        {divider}
        <GetInvolvedSection />
      </main>
      <Footer />
    </div>
  );
}
