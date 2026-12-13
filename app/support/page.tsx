import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import RazorpayButton from "@/components/razorpay-button";
import { HexMark, type HexTone } from "@/components/ui/hex";
import { support } from "@/content/support";
import { organisation } from "@/content/organisation";
import { projects } from "@/content/projects";
import { pastEvents } from "@/lib/events";

// Rebuild at most twice a day so the numbers stay current.
export const revalidate = 43200;

export const metadata: Metadata = {
  title: "Support us | UPAI Labs",
  description:
    "Support UPAI Labs Foundation, a Section 8 not-for-profit that runs free AI events, open-source projects, research and mentorship in Uttar Pradesh.",
  alternates: { canonical: "/support" },
};

const linkClass = "text-white underline underline-offset-4 hover:text-community";

const notes = [
  {
    title: "Indian citizens only",
    text: "We are not registered under the Foreign Contribution (Regulation) Act, so we can't accept money from foreign nationals, OCI or PIO card holders, or foreign accounts. Indian citizens living abroad can give from their own savings through Indian banking channels.",
  },
  {
    title: "Not tax-deductible yet",
    text: "Our 80G approval is pending. Until it comes through, gifts don't qualify for a tax deduction. We will update this page when it does.",
  },
  {
    title: "Private by default",
    text: "We never publish amounts or contact details. We thank you by name only if you ask us to.",
  },
  {
    title: "Receipts",
    text: "We email you a receipt for every gift.",
  },
];

export default function SupportPage() {
  const events = pastEvents().length;

  const outcomes: { tone: HexTone; title: string; text: string; proof: string }[] = [
    {
      tone: "community",
      title: "Free events and workshops",
      text: "Awareness sessions, workshops, study jams and hackathons run by AI Community Lucknow, open to anyone.",
      proof: `${events} events since November 2023`,
    },
    {
      tone: "labs",
      title: "Open source and research",
      text: "Paper reading sessions, open-source projects and the Awadhi language work at Lucknow AI Labs.",
      proof: `${projects.length} open-source projects so far`,
    },
    {
      tone: "both",
      title: "Mentorship and first jobs in AI",
      text: "Mentorship for students and early-career engineers, and paid internships on our own projects.",
      proof: "Across both communities",
    },
  ];

  const uses = [
    "Venues, food and speaker travel for free events",
    "Cloud, compute and data for projects and research",
    "Stipends for interns",
    "Outreach and running the events calendar",
  ];

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="container space-y-20">
          <header className="max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl">Support our work</h1>
            <p className="mt-6 text-lg leading-relaxed text-white/75 md:text-xl">
              {organisation.legalName} is a Section 8 not-for-profit in Lucknow. Your support keeps
              our community events free and helps students and early-career engineers in Uttar
              Pradesh learn, build and do research in AI.
            </p>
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

          <section aria-labelledby="ways">
            <h2 id="ways" className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ways to give
            </h2>
            <div className="mt-10 grid gap-x-12 gap-y-10 border-t border-white/10 pt-10 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-bold text-white">A one-time gift</h3>
                {support.donationButtonId ? (
                  <>
                    <p className="mt-3 leading-relaxed text-white/75">Any amount, by UPI, card or net banking.</p>
                    <div className="mt-5">
                      <RazorpayButton buttonId={support.donationButtonId} />
                    </div>
                  </>
                ) : (
                  <p className="mt-3 leading-relaxed text-white/75">
                    Any amount, by bank transfer. Write to{" "}
                    <a href={`mailto:${organisation.email}`} className={linkClass}>
                      {organisation.email}
                    </a>{" "}
                    and we will send you our bank details.
                  </p>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">Monthly support</h3>
                <p className="mt-3 leading-relaxed text-white/75">
                  A fixed amount every month helps us plan the year ahead. You can stop at any time.
                </p>
                <p className="mt-4">
                  {support.monthlyUrl ? (
                    <Link href={support.monthlyUrl} className={linkClass}>
                      Become a monthly supporter
                    </Link>
                  ) : (
                    <Link href="/contact_us?topic=general" className={linkClass}>
                      Write to us to set it up
                    </Link>
                  )}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">Sponsor an event or programme</h3>
                <p className="mt-3 leading-relaxed text-white/75">
                  Companies can sponsor a community event, a hackathon or a programme. We send you a
                  letter of acknowledgement, and you pay by bank transfer.
                </p>
                <p className="mt-4">
                  <Link href="/contact_us?topic=partnership" className={linkClass}>
                    Talk to us about sponsorship
                  </Link>
                </p>
              </div>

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
              , or read{" "}
              <Link href="/about#governance" className={linkClass}>
                our registration details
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
