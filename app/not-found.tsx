import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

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
              className="rounded-md bg-primary px-5 py-2.5 font-medium text-primary-foreground hover:bg-primary/90"
            >
              Go to the home page
            </Link>
            <Link
              href="/events"
              className="rounded-md border border-white/20 px-5 py-2.5 font-medium text-white hover:border-white/40"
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
