import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HexMark } from "@/components/ui/hex";
import { chapter, communities } from "@/content/communities";
import { partnerCommunities } from "@/content/partners";

const link = "text-labs-light underline underline-offset-4 hover:text-white";

// Home: UPAI Labs grows city by city. Each chapter has a community wing and a
// research and development wing; partner communities are independent groups
// we run events with. The map is Uttar Pradesh as a honeycomb, with Lucknow lit.
export default function ChaptersSection() {
  return (
    <section id="chapters" aria-labelledby="chapters-title" className="border-t border-white/10">
      <div className="container py-16 md:py-[72px]">
        <h2 id="chapters-title" className="text-3xl font-bold tracking-tight text-white md:text-[40px] md:leading-tight">
          One foundation, growing city by city
        </h2>
        <p className="mt-3.5 max-w-[780px] text-lg leading-relaxed text-white/75">
          Every UPAI Labs chapter has two wings: a community wing that brings people into AI and
          technology, and a research and development wing where they build.
        </p>

        <div className="mt-9 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <figure className="flex flex-col items-center gap-4">
            <Image
              src="/up-hexmap.svg"
              alt="Map of Uttar Pradesh drawn as hexagons. Lucknow, our first chapter, is lit in gold and blue."
              width={576}
              height={555}
              unoptimized
              className="h-auto w-full max-w-[440px]"
            />
            <figcaption className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/65">
              <span className="inline-flex items-center gap-2">
                <HexMark tone="both" className="text-lg" />
                Lucknow, chapter 1
              </span>
              <span className="inline-flex items-center gap-2">
                <HexMark tone="next" className="text-lg" />
                The rest of Uttar Pradesh, room for the next chapters
              </span>
            </figcaption>
          </figure>

          <div className="flex min-w-0 flex-col gap-5">
            <div className="flex flex-col gap-6 rounded-2xl border border-[#2a2a2a] p-6 md:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[28px] font-bold text-white">{chapter.name}</h3>
                <span className="text-sm text-white/60">{chapter.since}</span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {communities.map((wing) => {
                  const gold = wing.tone === "community";
                  return (
                    <div
                      key={wing.name}
                      className={`flex flex-col gap-2 border-t-[3px] pt-4 ${gold ? "border-community" : "border-labs"}`}
                    >
                      <span
                        className={`inline-flex items-center gap-2 text-sm font-semibold ${
                          gold ? "text-community" : "text-labs-light"
                        }`}
                      >
                        <HexMark tone={wing.tone} />
                        {wing.wing}
                      </span>
                      <h4 className="font-display text-[22px] font-bold text-white">{wing.name}</h4>
                      <p className="text-[15px] leading-relaxed text-white/80">{wing.short}</p>
                      <p className="text-[15px] text-white/65">
                        <span className="font-display text-xl font-bold text-white">{wing.members}</span> members
                      </p>
                      <a
                        href={wing.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-0.5 self-start text-[15px] underline underline-offset-4 hover:text-white ${
                          gold ? "text-community" : "text-labs-light"
                        }`}
                      >
                        {wing.site}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl border border-dashed border-[#4a4a4a] px-6 py-[22px] md:px-7">
              <div className="flex max-w-[440px] flex-col gap-1.5">
                <h3 className="text-xl font-bold text-white">Next chapters</h3>
                <p className="text-[15px] leading-relaxed text-white/80">
                  More cities across Uttar Pradesh, each with its own community wing and research and
                  development wing.
                </p>
              </div>
              <Link href="/partner#chapter" className={`text-[15px] ${link}`}>
                Start a chapter in your city
              </Link>
            </div>
          </div>
        </div>

        <h3 className="mt-10 text-[17px] font-semibold text-white/85">Partner communities we run events with</h3>
        <ul className="mt-3.5 flex flex-wrap gap-3">
          {partnerCommunities.map((p) => (
            <li
              key={p.name}
              className="inline-flex items-center gap-2 rounded-full border border-[#3a3a3a] px-4 py-2 text-[15px] text-white/90"
            >
              <HexMark tone="partner" />
              {p.name}
            </li>
          ))}
        </ul>

        <p className="mt-7 flex flex-wrap gap-6 text-[15px]">
          <Link href="/what-we-do" className={link}>
            What each wing does
          </Link>
          <Link href="/partner" className={link}>
            All our partners
          </Link>
        </p>
      </div>
    </section>
  );
}
