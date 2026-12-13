import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import CtaSection from "@/components/sections/cta-section";
import LogoTile from "@/components/ui/logo-tile";
import { HEX_CLIP, HexMark, type HexTone } from "@/components/ui/hex";
import { organisations, partnerCommunities } from "@/content/partners";
import { organisation } from "@/content/organisation";

export const metadata: Metadata = {
  title: "Partner with us | UPAI Labs",
  description:
    "Work with UPAI Labs: host a session on your campus, co-run an event or hackathon, sponsor a programme, collaborate on research, or start a chapter in your city in Uttar Pradesh.",
  alternates: { canonical: "/partner" },
};

const CONVERSATION = "/contact_us?topic=partnership";

const ways: { tone: HexTone; title: string; text: string }[] = [
  {
    tone: "community",
    title: "Host a session on your campus",
    text: "Workshops, study jams and awareness sessions on AI and technology for your students, run by AI Community Lucknow.",
  },
  {
    tone: "partner",
    title: "Co-run an event or hackathon",
    text: "Bring your community or your company's people, and we plan it together, as we do with GDG Lucknow and CIC Lucknow.",
  },
  {
    tone: "foundation",
    title: "Sponsor an event or programme",
    text: "Sponsor a community event, a hackathon or a programme. We send a letter of acknowledgement, and you pay by bank transfer.",
  },
  {
    tone: "labs",
    title: "Collaborate on research",
    text: "Work with Lucknow AI Labs on Indian languages and applied AI problems in Uttar Pradesh.",
  },
];

const steps = [
  { lead: "Write to us", rest: " with your idea and the dates you have in mind." },
  { lead: "We plan it together", rest: ": the format, the speakers and who does what." },
  { lead: "We run it", rest: " and list it on our events page." },
];

export default function PartnerPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />
      <main className="flex-1">
        <section className="container flex flex-col gap-[18px] pb-14 pt-28 md:pt-36">
          <h1 className="text-5xl font-extrabold leading-none tracking-[-0.03em] text-white md:text-[64px]">
            Partner with us
          </h1>
          <p className="max-w-[760px] text-xl leading-normal text-white/90 md:text-[21px]">
            We work with colleges, companies, communities and public programmes to bring AI and technology learning to
            Uttar Pradesh, and to do applied AI research here.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link href={CONVERSATION} className="rounded-full bg-white px-7 py-3.5 font-semibold text-black transition-colors hover:bg-white/90">
              Start a conversation
            </Link>
            <a
              href={`mailto:${organisation.email}`}
              className="rounded-full border border-[#555] px-7 py-3.5 font-semibold text-white transition-colors hover:border-white/70"
            >
              {organisation.email}
            </a>
          </div>
        </section>

        <section aria-labelledby="ways" className="border-t border-white/10">
          <div className="container py-14">
            <h2 id="ways" className="text-3xl font-bold tracking-tight text-white md:text-[36px]">
              Ways to work together
            </h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {ways.map((way) => (
                <div key={way.title} className="flex flex-col gap-2.5 rounded-[14px] border border-[#2a2a2a] p-[26px]">
                  <h3 className="flex items-center gap-2.5 text-[21px] font-bold text-white">
                    <HexMark tone={way.tone} />
                    {way.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-white/75">{way.text}</p>
                </div>
              ))}
              <div
                id="chapter"
                className="flex scroll-mt-24 flex-wrap items-center justify-between gap-4 rounded-[14px] border border-dashed border-[#555] p-[26px] md:col-span-2"
              >
                <div className="flex max-w-[760px] flex-col gap-2">
                  <h3 className="flex items-center gap-2.5 text-[21px] font-bold text-white">
                    <HexMark tone="next" />
                    Start a chapter in your city
                  </h3>
                  <p className="text-[15px] leading-relaxed text-white/75">
                    Bring UPAI Labs to another city in Uttar Pradesh. A chapter has a community wing and a research and
                    development wing, like Lucknow.
                  </p>
                </div>
                <Link
                  href={CONVERSATION}
                  className="rounded-full border border-[#555] px-6 py-3 font-semibold text-white transition-colors hover:border-white/70"
                >
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="how" className="border-t border-white/10">
          <div className="container py-14">
            <h2 id="how" className="text-3xl font-bold tracking-tight text-white md:text-[36px]">
              How it works
            </h2>
            <ol className="mt-7 grid gap-5 md:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step.lead} className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="flex h-[30px] w-[34px] shrink-0 items-center justify-center bg-white font-display font-bold text-black"
                    style={{ clipPath: HEX_CLIP }}
                  >
                    {i + 1}
                  </span>
                  <span className="leading-relaxed text-white/80">
                    <b className="text-white">{step.lead}</b>
                    {step.rest}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="who" className="border-t border-white/10">
          <div className="container py-14">
            <h2 id="who" className="text-3xl font-bold tracking-tight text-white md:text-[36px]">
              Who we have worked with
            </h2>
            <h3 className="mb-3.5 mt-7 text-base font-semibold text-white/75">
              Partner communities, independent groups we run events with
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {partnerCommunities.map((partner) => (
                <li key={partner.name}>
                  <LogoTile partner={partner} />
                </li>
              ))}
            </ul>
            <h3 className="mb-3.5 mt-7 text-base font-semibold text-white/75">Organisations</h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
              {organisations.map((partner) => (
                <li key={partner.name}>
                  <LogoTile partner={partner} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaSection
          id="idea-title"
          heading="Have an idea? Tell us about it."
          actions={[{ label: "Start a conversation", href: CONVERSATION, style: "primary" }]}
        />
      </main>
      <Footer />
    </div>
  );
}
