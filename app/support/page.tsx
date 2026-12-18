import Link from "next/link";
import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import RazorpayButton from "@/components/razorpay-button";
import { Check } from "lucide-react";
import { HexMark } from "@/components/ui/hex";
import { notes, support, outcomes as supportOutcomes, uses } from "@/content/support";
import { organisation } from "@/content/organisation";
import { projects } from "@/content/projects";
import { pastEvents } from "@/lib/events";

// Rebuild at most twice a day so the numbers stay current.
export const revalidate = 43200;

export const metadata: Metadata = pageMeta({
  title: "Support us | UPAI Labs",
  description:
    "Support UPAI Labs Foundation, a Section 8 not-for-profit that runs community AI and technology events, open-source projects, AI research and mentorship in Uttar Pradesh.",
  path: "/support",
});

const assurances = [
  "Every rupee goes to the work: as a Section 8 company we can't pay profits to anyone",
  "A receipt by email for every contribution",
  "Indian citizens only for now, and not tax-deductible yet: our 80G approval is pending",
];

const linkClass = "text-labs-light underline underline-offset-4 hover:text-white";

export default function SupportPage() {
  const events = pastEvents().length;

  const proof: Record<string, string> = {
    community: `${events} events since November 2023`,
    labs: `${projects.length} open-source projects so far`,
    both: "Across both wings",
  };
  const outcomes = supportOutcomes.map((item) => ({ ...item, proof: proof[item.tone] }));

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="container space-y-20">
          <header className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-16">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl">Support our work</h1>
              <p className="mt-6 text-lg leading-relaxed text-white/75 md:text-xl">
                {organisation.legalName} is a Section 8 not-for-profit in Lucknow. Your support keeps
                most of our community events free and tickets low for the bigger in-person ones, and
                helps students and early-career engineers in Uttar Pradesh learn and build in AI and
                technology, and do AI research.
              </p>
              <ul className="mt-6 space-y-2 text-[15px] text-white/80">
                {assurances.map((a) => (
                  <li key={a} className="flex gap-2">
                    <Check className="mt-1 h-4 w-4 flex-none text-community" aria-hidden="true" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <section id="give" aria-labelledby="give-title" className="scroll-mt-28 rounded-2xl border border-white/15 bg-white/[0.03] p-6 md:p-7">
              <h2 id="give-title" className="text-2xl font-bold text-white">Choose how to support</h2>
              <div className="relative mt-6 rounded-2xl border-2 border-community bg-community/5 p-5 pt-6">
                <span className="absolute -top-3 left-4 rounded-full bg-community px-2.5 py-0.5 text-xs font-bold text-black">
                  Helps us most
                </span>
                <h3 className="text-xl font-bold text-white">Every month</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                  From ₹100 a month by UPI AutoPay or card. Steady support lets us plan events and
                  projects ahead. Change or stop anytime from any receipt.
                </p>
                {support.monthlyUrl ? (
                  <a
                    href={support.monthlyUrl}
                    className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-community px-5 py-3 text-center font-bold text-black hover:bg-white"
                  >
                    Become a monthly patron
                  </a>
                ) : (
                  <Link href="/contact_us?topic=general" className={`mt-4 inline-block ${linkClass}`}>
                    Write to us to set it up
                  </Link>
                )}
              </div>
              <div className="mt-4 rounded-2xl border border-white/15 p-5">
                <h3 className="text-xl font-bold text-white">Once</h3>
                {support.donationUrl ? (
                  <>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/80">Any amount, by UPI, card or net banking.</p>
                    <a
                      href={support.donationUrl}
                      className="mt-4 flex min-h-12 items-center justify-center rounded-full border border-white px-5 py-3 text-center font-semibold text-white hover:border-community hover:text-community"
                    >
                      Contribute once
                    </a>
                  </>
                ) : support.donationButtonId ? (
                  <>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/80">Any amount, by UPI, card or net banking.</p>
                    <div className="mt-4">
                      <RazorpayButton buttonId={support.donationButtonId} />
                    </div>
                  </>
                ) : (
                  <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                    Any amount, by bank transfer. Write to{" "}
                    <a href={`mailto:${organisation.email}`} className={linkClass}>
                      {organisation.email}
                    </a>{" "}
                    and we will send you our bank details.
                  </p>
                )}
              </div>
              <p className="mt-4 text-center text-[13px] text-white/60">
                Payments are handled by Razorpay. We never see your card or UPI details.
              </p>
            </section>
          </header>

          <section aria-labelledby="possible">
            <h2 id="possible" className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              What your support makes possible
            </h2>
            <ul className="mt-10 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
              {outcomes.map((item) => (
                <li key={item.title}>
                  <h3 className="flex items-center gap-2 text-xl font-bold text-white">
                    <HexMark tone={item.tone} />
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-white/75">{item.text}</p>
                  <p className="mt-3 text-sm font-medium text-white/55">{item.proof}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="uses" className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 id="uses" className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                How we use the money
              </h2>
              <p className="mt-4 leading-relaxed text-white/75">
                As a Section 8 company, we must spend all our income on these aims, and we can&apos;t
                pay any profit or dividend to our members.
              </p>
            </div>
            <ul className="space-y-3 border-t border-white/10 pt-6 md:border-t-0 md:border-l md:pl-10 md:pt-0">
              {uses.map((use) => (
                <li key={use} className="flex items-start gap-3 text-lg text-white/85">
                  <HexMark tone="partner" className="mt-1.5" />
                  {use}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="other">
            <h2 id="other" className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Other ways to help
            </h2>
            <div className="mt-10 grid gap-x-12 gap-y-10 border-t border-white/10 pt-10 md:grid-cols-3">
              <div>
                <h3 className="text-xl font-bold text-white">Time and resources</h3>
                <p className="mt-3 leading-relaxed text-white/75">
                  A venue for an event, cloud credits, equipment for workshops, or your time as a
                  mentor or speaker.
                </p>
                <p className="mt-4">
                  <Link href="/contact_us?topic=volunteer" className={linkClass}>
                    Offer help
                  </Link>
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Sponsor an event or programme</h3>
                <p className="mt-3 leading-relaxed text-white/75">
                  For companies: back a hackathon, a workshop series or a summit, with your name on it.
                </p>
                <p className="mt-4">
                  <Link href="/partner" className={linkClass}>
                    See Partner with us
                  </Link>
                </p>
              </div>
              {support.monthlyUrl && (
                <div>
                  <h3 className="text-xl font-bold text-white">Already a patron?</h3>
                  <p className="mt-3 leading-relaxed text-white/75">
                    See your receipts, change your amount or stop, from the link in any receipt.
                  </p>
                  <p className="mt-4">
                    <a href={`${support.monthlyUrl}/manage`} className={linkClass}>
                      Manage my support
                    </a>
                  </p>
                </div>
              )}
            </div>
          </section>

          <section aria-labelledby="grants" className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
            <h2 id="grants" className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              Planning a grant or CSR programme?
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-white/75">
              We are happy to share our registration documents, our plans and recaps of past events.
              We can&apos;t receive CSR funds directly yet: the CSR rules ask for a three-year track
              record, so we expect to qualify in 2028. Write to{" "}
              <a href={`mailto:${organisation.email}`} className={linkClass}>
                {organisation.email}
              </a>
              , or read about our{" "}
              <Link href="/governance" className={linkClass}>
                governance and transparency
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="before">
            <h2 id="before" className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Before you give
            </h2>
            <dl className="mt-10 grid gap-x-12 gap-y-8 border-t border-white/10 pt-10 md:grid-cols-2">
              {notes.map((note) => (
                <div key={note.title}>
                  <dt className="font-semibold text-white">{note.title}</dt>
                  <dd className="mt-1 leading-relaxed text-white/75">{note.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-white/75">
              Please read our{" "}
              <Link href="/terms" className={linkClass}>terms</Link>,{" "}
              <Link href="/refund-policy" className={linkClass}>refund policy</Link>{" "}
              and{" "}
              <Link href="/privacy" className={linkClass}>privacy policy</Link>{" "}
              before you give.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
