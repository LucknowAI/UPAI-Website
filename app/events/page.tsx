import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import EventsSection from "@/components/sections/events-section";
import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";

// Rebuild at most twice a day so "upcoming" stays accurate without a new deploy.
export const revalidate = 43200;

export const metadata: Metadata = pageMeta({
  title: "Events | UPAI Labs",
  description:
    "Meetups, workshops, study jams, paper reading sessions, summits and hackathons run by AI Community Lucknow and Lucknow AI Labs, the two wings of UPAI Labs, since November 2023.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-1 pt-20">
        <EventsSection variant="full" />
      </main>
      <Footer />
    </div>
  );
}
