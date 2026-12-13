import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, Building2, CalendarHeart, Gift, Wrench } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import RazorpayButton from "@/components/razorpay-button";
import { costs, support } from "@/content/support";
import { organisation } from "@/content/organisation";

export const metadata: Metadata = {
  title: "Support us | UPAI Labs",
  description:
    "Give to UPAI Labs Foundation, a Section 8 not-for-profit building AI talent, open source and research in Uttar Pradesh.",
  alternates: { canonical: "/support" },
};

const card = "rounded-xl border border-white/10 bg-white/[0.03] p-6";
const linkButton =
  "inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-2 text-sm font-medium text-white hover:border-white/40 transition-colors";

const notes = [
  {
    title: "Indian citizens only",
    text: "We are not registered under the Foreign Contribution (Regulation) Act, so we can't accept money from foreign nationals, OCI or PIO card holders, or foreign accounts. Indian citizens living abroad can give from their own savings through Indian banking channels.",
  },
  {
    title: "Not tax-deductible yet",
    text: "Our 80G approval is pending. Until it comes through, donations don't qualify for a tax deduction. We will update this page when it does.",
  },
  {
    title: "Private by default",
    text: "We never publish amounts or contact details. We thank you by name only if you ask us to.",
  },
  {
    title: "Receipts",
    text: "You get a receipt by email as soon as your payment goes through.",
  },
];

export default function SupportPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="container max-w-5xl mx-auto px-4 space-y-16">
          <header className="max-w-3xl space-y-5">
            <h1 className="text-4xl md:text-5xl font-bold text-white">Support our work</h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              {organisation.legalName} is a {organisation.type} in Lucknow. Donations pay for free
              community events, open-source projects, research and mentorship for students and
              early-career engineers in Uttar Pradesh.
            </p>
          </header>

          <section aria-labelledby="costs" className="space-y-6">
            <h2 id="costs" className="text-2xl md:text-3xl font-bold text-white">
              What it costs
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {costs.map((item) => (
                <div key={item.amount} className={card}>
                  <p className="text-2xl font-bold text-white">{item.amount}</p>
                  <p className="mt-2 text-gray-300">{item.what}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="ways" className="space-y-6">
            <h2 id="ways" className="text-2xl md:text-3xl font-bold text-white">
              Ways to give
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className={card}>
                <Gift className="h-6 w-6 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold text-white">One-time gift</h3>
                <p className="mt-2 text-gray-300">Any amount, by UPI, card or net banking.</p>
                <div className="mt-5">
                  {support.donationButtonId ? (
                    <RazorpayButton buttonId={support.donationButtonId} />
                  ) : (
                    <p className="text-gray-300">
                      Write to{" "}
                      <a href={`mailto:${organisation.email}`} className="underline hover:text-white">
                        {organisation.email}
                      </a>{" "}
                      and we will send you our bank details.
                    </p>
                  )}
                </div>
              </div>

              <div className={card}>
                <CalendarHeart className="h-6 w-6 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold text-white">Monthly support</h3>
                <p className="mt-2 text-gray-300">
                  A fixed amount every month helps us plan the year ahead. Cancel any time.
                </p>
                <div className="mt-5">
                  {support.monthlyUrl ? (
                    <Link href={support.monthlyUrl} className={linkButton}>
                      Become a monthly patron <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <Link href="/contact_us?topic=general" className={linkButton}>
                      Write to us to set it up <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>

              <div className={card}>
                <Building2 className="h-6 w-6 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold text-white">Companies and sponsors</h3>
                <p className="mt-2 text-gray-300">
                  Sponsor an event or a programme. We send you a letter of acknowledgement and you
                  pay by bank transfer.
                </p>
                <p className="mt-2 text-gray-300">
                  We can&apos;t receive CSR funds directly yet. The CSR rules ask for a three-year
                  track record, so we expect to qualify in 2028.
                </p>
                <div className="mt-5">
                  <Link href="/contact_us?topic=partnership" className={linkButton}>
                    Talk to us about sponsorship <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className={card}>
                <Wrench className="h-6 w-6 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold text-white">Time and resources</h3>
                <p className="mt-2 text-gray-300">
                  A venue for an event, cloud credits, equipment for workshops, or your time as a
                  mentor or speaker.
                </p>
                <div className="mt-5">
                  <Link href="/contact_us?topic=volunteer" className={linkButton}>
                    Offer help <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="before" className="space-y-6">
            <h2 id="before" className="text-2xl md:text-3xl font-bold text-white">
              Before you give
            </h2>
            <dl className="grid gap-6 md:grid-cols-2">
              {notes.map((note) => (
                <div key={note.title}>
                  <dt className="font-semibold text-white">{note.title}</dt>
                  <dd className="mt-1 text-gray-300 leading-relaxed">{note.text}</dd>
                </div>
              ))}
            </dl>
            <p className="text-gray-300">
              Please read our{" "}
              <Link href="/terms" className="underline hover:text-white">terms</Link>,{" "}
              <Link href="/refund-policy" className="underline hover:text-white">refund policy</Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline hover:text-white">privacy policy</Link>{" "}
              before you give.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
