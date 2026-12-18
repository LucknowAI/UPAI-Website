import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Page not found | UPAI Labs",
  // Next.js adds noindex to this page itself.
  // Not the home page: without this the layout's canonical ("/") would apply.
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-1 pt-32 pb-24">
        <div className="container max-w-2xl mx-auto px-4 text-center space-y-6">
          <p className="font-medium text-secondary">404</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white">This page doesn&apos;t exist</h1>
          <p className="text-lg text-gray-300">It may have moved, or the link may have a typo.</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/"
              className="rounded-full bg-white px-6 py-3 font-semibold text-black hover:bg-white/90"
            >
              Go to the home page
            </Link>
            <Link
              href="/events"
              className="rounded-full border border-[#555] px-6 py-3 font-semibold text-white hover:border-white/70"
            >
              See our events
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
