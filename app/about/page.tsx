import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import OrganisedMap from "@/components/sections/organised-map";
import CtaSection from "@/components/sections/cta-section";
import { HEX_CLIP } from "@/components/ui/hex";
import { directors } from "@/content/people";
import { organisation } from "@/content/organisation";
import { projects } from "@/content/projects";
import { pastEvents } from "@/lib/events";

// Rebuild at most twice a day so the numbers in the timeline stay current.
export const revalidate = 43200;

export const metadata: Metadata = pageMeta({
  title: "About | UPAI Labs",
  description:
    "About UPAI Labs Foundation, a Section 8 not-for-profit in Lucknow: how it started, its mission, how it is organised in city chapters with two wings, and who runs it.",
  path: "/about",
});

const section = "border-t border-white/10";
const inner = "container py-14 md:py-16";
const body = "text-[17px] leading-[1.65] text-white/80";
const link = "text-labs-light underline underline-offset-4 hover:text-white";

function initials(name: string) {
  const parts = name.split(" ");
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function AboutPage() {
  const events = pastEvents().length;

  const story = [
    {
      when: "October 2023",
      text: "The idea, over many conversations about why Lucknow had no place to meet, share ideas and build.",
      line: "border-community",
    },
    { when: "November 2023", text: "The first meetup of Lucknow AI Labs.", line: "border-community" },
    {
      when: "March 2025",
      text: "UPAI Labs Foundation is incorporated as a Section 8 company, a permanent home for the work.",
      line: "border-labs",
    },
    {
      when: "Today",
      text: `One chapter with two wings, ${events} events and ${projects.length} open-source projects.`,
      line: "border-white",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />
      <main className="flex-1">
        <section className="container grid items-center gap-12 pb-14 pt-28 md:pb-16 md:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
          <div className="flex min-w-0 flex-col gap-5">
            <h1 className="text-5xl font-extrabold leading-none tracking-[-0.03em] text-white md:text-[64px]">
              About UPAI Labs
            </h1>
            <p className="max-w-[600px] text-xl leading-normal text-white/90 md:text-[21px]">
              UPAI Labs Foundation is a Section 8 not-for-profit company that helps students and engineers in
              India&apos;s Tier-2 cities learn, build and do research in AI and technology, starting with Uttar
              Pradesh.
            </p>
            <p className="max-w-[600px] text-[17px] leading-[1.65] text-white/75">
              Its founders saw first-hand how little mentorship and research culture exists outside the metros, and
              started UPAI Labs to open up AI and technology education, open-source research and collaboration to
              everyone.
            </p>
          </div>
          <div className="relative aspect-video w-full overflow-hidden rounded-[14px]">
            <Image
              src="/team.jpg"
              alt="The UPAI Labs team"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        <section aria-labelledby="story" className={section}>
          <div className={inner}>
            <h2 id="story" className="text-3xl font-bold tracking-tight text-white md:text-[36px]">
              How it started
            </h2>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {story.map((item) => (
                <li key={item.when} className={`flex flex-col gap-2 border-t-2 pt-4 ${item.line}`}>
                  <span className="font-display text-lg font-bold text-white">{item.when}</span>
                  <span className="text-[15px] leading-relaxed text-white/75">{item.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={section}>
          <div className={`${inner} grid gap-10 md:grid-cols-2`}>
            <div>
              <h2 className="text-2xl font-bold text-white md:text-[30px]">Our mission</h2>
              <p className={`mt-3.5 ${body}`}>
                To advance AI and technology education, open-source work and AI research through community workshops,
                hackathons, mentorship, internships and partnerships with colleges and industry, starting in Lucknow
                and growing city by city across Uttar Pradesh.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white md:text-[30px]">Our vision</h2>
              <p className={`mt-3.5 ${body}`}>
                A self-sustaining AI and technology ecosystem in every high-potential Tier-2 city of India, where
                students get mentorship, professionals collaborate on cutting-edge research, and entrepreneurs build
                AI-powered solutions without needing to relocate to a metro.
              </p>
            </div>
          </div>
        </section>

        <section id="organisation" aria-labelledby="organised" className={`${section} scroll-mt-20`}>
          <div className={`${inner} grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_400px]`}>
            <div className="flex min-w-0 flex-col gap-4">
              <h2 id="organised" className="text-3xl font-bold tracking-tight text-white md:text-[36px]">
                How we are organised
              </h2>
              <p className={body}>
                UPAI Labs Foundation is the registered not-for-profit. It holds the money, contracts and partnerships,
                and is run by three directors.
              </p>
              <p className={body}>
                It works through city chapters, each with two wings. In Lucknow, our first chapter,{" "}
                <b className="font-semibold text-community">AI Community Lucknow</b> is the community wing, open to
                anyone, and <b className="font-semibold text-labs-light">Lucknow AI Labs</b> is the research and
                development wing. More cities across Uttar Pradesh will follow the same pattern.
              </p>
              <p className={body}>
                Partner communities such as GDG Lucknow and CIC Lucknow are independent; we co-run events with them,
                and with colleges and companies.
              </p>
              <p className="text-[15px]">
                <Link href="/what-we-do" className={link}>
                  What each wing does
                </Link>
              </p>
            </div>
            <OrganisedMap />
          </div>
        </section>

        <section id="people" aria-labelledby="team" className={`${section} scroll-mt-20`}>
          <div className={inner}>
            <h2 id="team" className="text-3xl font-bold tracking-tight text-white md:text-[36px]">
              Who runs it
            </h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-3">
              {directors.map((person) => (
                <li key={person.name} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-16 shrink-0 items-center justify-center bg-white/10 font-display text-lg font-bold text-white"
                    style={{ clipPath: HEX_CLIP }}
                  >
                    {initials(person.name)}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-display text-lg font-bold text-white">{person.name}</span>
                    <span className="text-sm text-white/60">{person.role}</span>
                    <span className="mt-2 text-[15px] leading-relaxed text-white/75">{person.line}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={section}>
          <p className="container py-8 text-[15px] text-white/65">
            {organisation.legalName}, CIN {organisation.cin}, registered office {organisation.registeredOffice[0]}.{" "}
            <Link href="/governance" className={link}>
              Registration, tax status and documents
            </Link>
          </p>
        </section>

        <CtaSection
          id="next-title"
          heading="Be part of what comes next"
          subline="Support the work, bring it to your campus or company, or join one of the two wings."
          actions={[
            { label: "Support our work", href: "/support", style: "gold" },
            { label: "Partner with us", href: "/partner", style: "outline" },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
