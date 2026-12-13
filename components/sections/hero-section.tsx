import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Tilt from "@/components/ui/tilt";
import { HEX_CLIP, HexMark } from "@/components/ui/hex";
import { organisation } from "@/content/organisation";

// The honeycomb: places across Uttar Pradesh, with one of our own events in it.
const cells = [
  { src: "/6.jpg", alt: "Bara Imambara, Lucknow", x: 225, y: 225 },
  { src: "/5.jpg", alt: "The ghats of Varanasi", x: 225, y: 75 },
  { src: "/4.jpg", alt: "The Taj Mahal, Agra", x: 360, y: 150 },
  { src: "/3.jpg", alt: "Rumi Darwaza, Lucknow", x: 360, y: 300 },
  { src: "/7.jpg", alt: "Kanpur Museum", x: 225, y: 375 },
  { src: "/33.JPG", alt: "Speakers at the Gen AI Awadh Summit, Lucknow", x: 90, y: 300 },
  { src: "/9.jpg", alt: "Agra Fort", x: 90, y: 150 },
];
// Positions are on a 450 by 450 board, drawn as percentages so the honeycomb scales.
const BOARD = 450;
const HEX = 165;
const pct = (n: number) => `${((n / BOARD) * 100).toFixed(3)}%`;

const facts: [string, string][] = [
  ["Registered as", "Section 8 not-for-profit company"],
  ["CIN", organisation.cin],
  ["Based in", "Lucknow, Uttar Pradesh"],
  ["Registrations", "12A, 80G and CSR-1 applied for"],
];

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="container grid grid-cols-1 items-center gap-12 pt-28 pb-14 md:pt-36 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <p lang="hi" className="inline-block rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-lg text-white/90">
            नमस्ते, एआई उत्तर प्रदेश
          </p>
          <h1 className="mt-6 text-6xl font-extrabold tracking-tight text-white sm:text-7xl md:text-8xl">
            UPAI Labs
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-snug text-white/85 md:text-2xl">
            AI talent, open source and research for Uttar Pradesh, starting with Lucknow.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-white/65">
            {organisation.legalName} is a not-for-profit that runs two communities:{" "}
            <a href="https://aicommunity.lucknow.dev/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-white underline decoration-community/70 underline-offset-4 hover:decoration-community">
              <HexMark tone="community" className="mr-1 align-[-0.05em]" />
              AI Community Lucknow
            </a>{" "}
            and{" "}
            <a href="https://lucknowai.github.io/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-white underline decoration-labs-light/70 underline-offset-4 hover:decoration-labs-light">
              <HexMark tone="labs" className="mr-1 align-[-0.05em]" />
              Lucknow AI Labs
            </a>
            .
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/support" className="rounded-full bg-white px-7 py-3 font-medium text-black transition-colors hover:bg-white/90">
              Support our work
            </Link>
            <Link href="/contact_us?topic=partnership" className="rounded-full border border-white/25 px-7 py-3 font-medium text-white transition-colors hover:border-white/60">
              Partner with us
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/60">
            Want to come to an event?{" "}
            <a href="https://aicommunity.lucknow.dev/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-white underline underline-offset-4 hover:text-community">
              Join AI Community Lucknow
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-[450px]">
          <Tilt>
            <div className="relative aspect-square w-full">
              {cells.map((cell, i) => (
                <div
                  key={cell.src}
                  className="absolute overflow-hidden"
                  style={{
                    width: pct(HEX),
                    height: pct(HEX),
                    left: pct(cell.x - HEX / 2),
                    top: pct(cell.y - HEX / 2),
                    clipPath: HEX_CLIP,
                  }}
                >
                  <Image src={cell.src} alt={cell.alt} fill sizes="(min-width: 480px) 165px, 37vw" priority={i < 3} className="object-cover" />
                </div>
              ))}
            </div>
          </Tilt>
        </div>
      </div>

      <div className="container pb-6">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt className="text-sm text-white/50">{term}</dt>
              <dd className="mt-0.5 text-sm font-medium text-white/90">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
