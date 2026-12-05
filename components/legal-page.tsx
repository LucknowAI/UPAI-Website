import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { organisation } from "@/content/organisation";

// Shared layout for the policy pages (privacy, terms, refunds, shipping).
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="container max-w-3xl mx-auto px-4 space-y-6 text-gray-300 leading-relaxed">
          <h1 className="text-4xl font-bold text-white">{title}</h1>
          <p className="text-sm text-gray-400">Last updated {updated}</p>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3 pt-4">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}

export function EmailLink() {
  return (
    <a href={`mailto:${organisation.email}`} className="underline hover:text-white">
      {organisation.email}
    </a>
  );
}

export function WhoWeAre() {
  return (
    <p>
      {organisation.legalName} (&quot;we&quot;, &quot;us&quot;) is a {organisation.type} registered
      in India, CIN {organisation.cin}, with its registered office at{" "}
      {organisation.registeredOffice.join(", ")}.
    </p>
  );
}
