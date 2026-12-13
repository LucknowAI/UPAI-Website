import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Tilt from "@/components/ui/tilt";
import { HEX_CLIP } from "@/components/ui/hex";

// The honeycomb: Uttar Pradesh and our own events. Lucknow's Rumi Darwaza in
// the middle; the Taj Mahal and the Varanasi ghats; the Gen AI Awadh Summit,
// a community meetup and our workshop at AVINYA 2K26, IIT Kanpur.
const cells = [
  { src: "/honeycomb/rumi-darwaza.jpg", x: 225, y: 225 },
  { src: "/honeycomb/awadh-summit.jpg", x: 225, y: 75 },
  { src: "/honeycomb/taj-mahal.jpg", x: 360, y: 150 },
  { src: "/honeycomb/awadh-speaker.jpg", x: 360, y: 300 },
  { src: "/honeycomb/community-meetup.jpg", x: 225, y: 375 },
  { src: "/honeycomb/varanasi-ghats.jpg", x: 90, y: 300 },
  { src: "/honeycomb/avinya-workshop.jpg", x: 90, y: 150 },
];
const HONEYCOMB_LABEL =
  "A honeycomb of Uttar Pradesh and our events: Rumi Darwaza in Lucknow, two moments from the Gen AI Awadh Summit, the Taj Mahal, a community meetup, the ghats of Varanasi and our workshop at AVINYA 2K26, IIT Kanpur";

// Positions are on a 450 by 450 board, drawn as percentages so the honeycomb scales.
const BOARD = 450;
const HEX = 165;
const pct = (n: number) => `${((n / BOARD) * 100).toFixed(3)}%`;

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="container grid grid-cols-1 items-center gap-12 pt-28 pb-12 md:pt-36 lg:grid-cols-[minmax(0,1fr)_450px] lg:gap-12">
        <div className="flex min-w-0 flex-col gap-5">
          <p
            lang="hi"
            className="self-start rounded-full border border-[#333] bg-[#0d0d0d] px-[18px] py-[7px] text-lg text-white/90"
          >
            नमस्ते, एआई उत्तर प्रदेश
          </p>
          <h1 className="text-6xl font-extrabold leading-[0.95] tracking-[-0.03em] text-white sm:text-7xl md:text-8xl xl:text-[104px]">
            UPAI Labs
          </h1>
          <p className="max-w-[560px] text-xl leading-snug text-white/90 md:text-[26px] md:leading-[1.35]">
            AI talent, open source and research for Uttar Pradesh, starting with Lucknow.
          </p>
          <p className="text-white/65">A Section 8 not-for-profit, based in Lucknow.</p>
          <div className="mt-1 flex flex-wrap gap-3">
            <Link
              href="/support"
              className="rounded-full bg-white px-7 py-3.5 font-semibold text-black transition-colors hover:bg-white/90"
            >
              Support our work
            </Link>
            <Link
              href="/partner"
              className="rounded-full border border-[#555] px-7 py-3.5 font-semibold text-white transition-colors hover:border-white/70"
            >
              Partner with us
            </Link>
          </div>
          <p className="text-sm text-white/65">
            Want to come to an event?{" "}
            <a
              href="https://aicommunity.lucknow.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-community underline underline-offset-4 hover:text-white"
            >
              Join AI Community Lucknow
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-[450px]">
          <Tilt>
            <div role="img" aria-label={HONEYCOMB_LABEL} className="relative aspect-square w-full">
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
                  <Image
                    src={cell.src}
                    alt=""
                    fill
                    sizes="(min-width: 480px) 165px, 37vw"
                    priority={i < 3}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
}
