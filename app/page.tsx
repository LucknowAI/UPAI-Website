import Navbar from "@/components/navbar";
import HeroSection from "@/components/sections/hero-section";
import StatsSection from "@/components/sections/stats-section";
import ChaptersSection from "@/components/sections/chapters-section";
import RecentSection from "@/components/sections/recent-section";
import OrganisationsStrip from "@/components/sections/organisations-strip";
import CtaSection from "@/components/sections/cta-section";
import Footer from "@/components/footer";
import StructuredData from "./structured-data";
import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";

// Rebuild at most twice a day so the event count stays current.
export const revalidate = 43200;

export const metadata: Metadata = pageMeta({
  title: "UPAI Labs Foundation | AI talent and research in Uttar Pradesh",
  description:
    "UPAI Labs Foundation is a Section 8 not-for-profit building AI and technology talent, open source and research in Uttar Pradesh, city by city, starting with Lucknow.",
  path: "/",
});

// The home page introduces and routes: who we are, the numbers, how we are
// organised, the latest work, who we work with and how to help. Everything
// else lives on its own page.
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <StructuredData />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <ChaptersSection />
        <RecentSection />
        <OrganisationsStrip />
        <CtaSection
          id="help-title"
          heading="Help grow AI talent in Uttar Pradesh"
          subline="From ₹100 a month, or once. Every contribution gets a receipt."
          actions={[
            { label: "Support our work", href: "/support", style: "gold" },
            { label: "Partner with us", href: "/partner", style: "outline" },
            { label: "Join the community", href: "/join", style: "outline" },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
