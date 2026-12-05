import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { organisation } from "@/content/organisation";

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-secondary">
              {organisation.legalName} · Lucknow
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-6xl">
              AI talent and research, built in Uttar Pradesh.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300 md:text-xl">
              We run AI Community Lucknow, an open community for events and workshops, and Lucknow
              AI Labs, where members build open-source projects and do research. {organisation.legalName}{" "}
              is a Section 8 not-for-profit.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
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
            <p className="mt-6 text-gray-300">
              Looking for events?{" "}
              <Link
                href="https://aicommunity.lucknow.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white underline underline-offset-4 hover:text-secondary"
              >
                Join AI Community Lucknow <ArrowRight className="h-4 w-4" />
              </Link>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-xl">
              <Image
                src="/event.jpg"
                alt="A packed hall at one of our community events in Lucknow"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/team.jpg"
                alt="The UPAI Labs team"
                fill
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/33.JPG"
                alt="Speakers at the Gen AI Awadh Summit, Lucknow"
                fill
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
