import Navbar from "@/components/navbar";
import FAQs from "@/components/faq";
import Footer from "@/components/footer";
import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import faqs from "@/Data/faqdata.json";

// The same questions as schema.org FAQPage, for search engines and AI tools.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: (Array.isArray(item.answer) ? item.answer : [item.answer]).join("\n\n"),
    },
  })),
};

export const metadata: Metadata = pageMeta({
  title: "FAQs | UPAI Labs",
  description:
    "Frequently asked questions about UPAI Labs, Lucknow AI Labs, events, partnerships and volunteering.",
  path: "/faqs",
});

export default function FAQsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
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
