import Link from "next/link";
import { costs } from "@/content/support";

export default function SupportCtaSection() {
  return (
    <section id="support" className="py-16 md:py-24">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Back this work</h2>
          <p className="mt-3 max-w-3xl text-lg text-gray-300">
            Donations and sponsorships pay for free events, open-source projects and research in
            Lucknow.
          </p>
          <dl className="mt-8 grid gap-6 md:grid-cols-3">
            {costs.map((item) => (
              <div key={item.amount}>
                <dt className="text-xl font-bold text-white">{item.amount}</dt>
                <dd className="mt-1 text-gray-300">{item.what}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/support"
              className="rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Support our work
            </Link>
            <Link
              href="/contact_us?topic=partnership"
              className="rounded-md border border-white/25 px-6 py-3 font-medium text-white hover:border-white/50 transition-colors"
            >
              Partner with us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
