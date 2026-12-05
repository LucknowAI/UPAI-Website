import Navbar from "@/components/navbar";
import FAQs from "@/components/faq";
import Footer from "@/components/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | UPAI Labs",
  description:
    "Frequently asked questions about UPAI Labs, Lucknow AI Labs, events, partnerships and volunteering.",
  alternates: { canonical: "/faqs" },
}

export default function FAQsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-1 pt-20">
        <div className="space-y-12 md:space-y-16 pb-16">
          {/* FAQs Section */}
          <div className="container max-w-5xl mx-auto px-4 mt-8">
            <h1 className="text-center text-4xl md:text-5xl font-bold text-white">
              Frequently asked questions
            </h1>

            <div className="mt-10">
              <FAQs />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
