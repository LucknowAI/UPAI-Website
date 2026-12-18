import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import CtaSection from "@/components/sections/cta-section";
import { HEX_CLIP, HexMark } from "@/components/ui/hex";
import { communities, membersAsOf } from "@/content/communities";
import { partnerCommunities } from "@/content/partners";
import { projects } from "@/content/projects";

export const metadata: Metadata = pageMeta({
  title: "What we do | UPAI Labs",
  description:
    "How UPAI Labs works: a community wing that opens the door to AI and technology, and a research and development wing for AI research, open source and mentorship, city by city across Uttar Pradesh.",
  path: "/what-we-do",
});

const path = [
  {
    step: "1",
    title: "Learn",
    text: "Awareness sessions, workshops and study jams with AI Community Lucknow.",
    hex: "bg-community text-black",
  },
  {
    step: "2",
    title: "Build",
    text: "Hackathons and open-source projects, run by both wings together.",
    hex: "bg-white text-black",
  },
  {
    step: "3",
    title: "Research and mentor",
    text: "Paper reading, research on Indian languages and mentorship at Lucknow AI Labs.",
    hex: "bg-labs text-white",
  },
];

function OutLink({ href, label, className }: { href: string; label: string; className: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-0.5 underline underline-offset-4 hover:text-white ${className}`}>
      {label}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

export default function WhatWeDoPage() {
  const [community, labs] = communities;
  const partnerNames = partnerCommunities.map((p) => p.name);
  const partnerList = `${partnerNames.slice(0, -1).join(", ")} and the ${partnerNames[partnerNames.length - 1]} in Lucknow`;

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />
      <main className="flex-1">
        <section className="container flex flex-col gap-[18px] pb-12 pt-28 md:pt-36">
          <h1 className="text-5xl font-extrabold leading-none tracking-[-0.03em] text-white md:text-[64px]">What we do</h1>
          <p className="max-w-[760px] text-xl leading-normal text-white/90 md:text-[21px]">
            Every chapter has two wings. In Lucknow, our first chapter, AI Community Lucknow is the community wing that
            opens the door to AI and technology for anyone, and Lucknow AI Labs is the research and development wing
            where people build and do AI research. New chapters in other Uttar Pradesh cities will follow the same
            pattern.
          </p>
        </section>

        <section aria-labelledby="path" className="container pb-16 pt-6">
          <h2 id="path" className="text-[22px] font-bold text-white/85">
            The path, from a first session to research
          </h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            {path.map((item) => (
              <li key={item.step} className="flex flex-col gap-2.5 rounded-[14px] border border-[#2a2a2a] p-6">
                <span className="flex items-center gap-2.5 font-display text-xl font-bold text-white">
                  <span
                    aria-hidden="true"
                    className={`flex h-[30px] w-[34px] items-center justify-center text-[15px] ${item.hex}`}
                    style={{ clipPath: HEX_CLIP }}
                  >
                    {item.step}
                  </span>
                  {item.title}
                </span>
                <span className="text-[15px] leading-relaxed text-white/75">{item.text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="acl" className="border-t border-white/10">
          <div className="container grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
            <div className="flex min-w-0 flex-col gap-4">
              <h2 id="acl" className="flex items-center gap-3 text-3xl font-bold tracking-tight text-white md:text-[40px] md:leading-tight">
                <HexMark tone="community" />
                {community.name}
              </h2>
              <p className="text-lg leading-relaxed text-white/85">{community.summary}</p>
              <dl className="mt-2 flex flex-col gap-4">
                {community.activities.map((a) => (
                  <div key={a.title}>
                    <dt className="text-[17px] font-semibold text-white">{a.title}</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-white/75">{a.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-[15px]">
                <span className="text-white/65">
                  <b className="font-display text-xl text-community">{community.members}</b> members on Commudle
                </span>
                <OutLink href={community.href} label={community.site} className="text-community" />
                <OutLink href="https://www.commudle.com/communities/tfug-lucknow/events" label="Its events on Commudle" className="text-community" />
              </p>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border-b-4 border-community">
              <Image src="/event.jpg" alt="A community meetup in Lucknow" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </div>
        </section>

        <section aria-labelledby="lai" className="border-t border-white/10">
          <div className="container py-16">
            <h2 id="lai" className="flex items-center gap-3 text-3xl font-bold tracking-tight text-white md:text-[40px] md:leading-tight">
              <HexMark tone="labs" />
              {labs.name}
            </h2>
            <p className="mt-4 max-w-[760px] text-lg leading-relaxed text-white/85">{labs.summary}</p>
            <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {labs.activities.map((a) => (
                <li key={a.title} className="flex flex-col gap-1.5 border-t-2 border-labs pt-3.5">
                  <span className="text-[17px] font-semibold text-white">{a.title}</span>
                  <span className="text-[15px] leading-relaxed text-white/75">{a.text}</span>
                  {a.link && (
                    <Link href={a.link.href} className="text-sm text-labs-light underline underline-offset-4 hover:text-white">
                      {a.link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-7 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-[15px]">
              <span className="text-white/65">
                <b className="font-display text-xl text-labs-light">{labs.members}</b> members on Commudle
              </span>
              <span className="text-white/65">
                <b className="font-display text-xl text-white">{projects.length}</b> open-source projects
              </span>
              <OutLink href={labs.href} label={labs.site} className="text-labs-light" />
              <OutLink href="https://github.com/LucknowAI" label="GitHub" className="text-labs-light" />
            </p>
            <p className="mt-4 text-sm text-white/50">Member counts from Commudle, {membersAsOf}.</p>
          </div>
        </section>

        <section aria-labelledby="with" className="border-t border-white/10">
          <div className="container py-16">
            <h2 id="with" className="text-2xl font-bold text-white md:text-[30px]">
              Alongside partner communities and colleges
            </h2>
            <p className="mt-3.5 max-w-[820px] text-[17px] leading-[1.65] text-white/80">
              {partnerList} are independent communities; we co-run events with them, from DevFest Lucknow to Build with
              AI. We also take workshops to campuses, including SRMCEM, BBD and LPCPS.
            </p>
          </div>
        </section>

        <CtaSection
          id="reach-title"
          heading="Help this work reach more cities in Uttar Pradesh"
          actions={[
            { label: "Support our work", href: "/support", style: "gold" },
            { label: "Bring it to your campus", href: "/partner", style: "outline" },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
