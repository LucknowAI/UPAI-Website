import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="pt-12 pb-16 md:pt-16 md:pb-24">
      <div className="container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              Building the AI ecosystem of Tier-2 India
            </h1>
            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-white/75">
              <p>
                UPAI Labs Foundation is a Section 8 not-for-profit company that builds AI ecosystems
                in India&apos;s Tier-2 cities, starting with Uttar Pradesh. Its founders saw
                first-hand how little mentorship and research culture exists outside the metros, and
                started UPAI Labs to open up AI education, open-source research and collaboration to
                everyone.
              </p>
              <p>
                In Lucknow we run two communities: AI Community Lucknow, the open community for
                awareness sessions, workshops, events and hackathons, and Lucknow AI Labs, where
                members build open-source projects and do research. Lucknow AI Labs held its first
                meetup in November 2023, and the Foundation was incorporated in March 2025.
              </p>
            </div>
          </div>

          <div className="grid max-w-md grid-cols-2 gap-4 self-center lg:max-w-none">
            <div className="relative h-44 overflow-hidden rounded-xl">
              <Image src="/event.jpg" alt="A community meetup in Lucknow" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <Link
              href="https://www.youtube.com/@lucknowailabs/videos"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-44 flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/30"
            >
              <Play className="h-6 w-6 text-community" aria-hidden="true" />
              <span>
                <span className="block font-semibold text-white">Talks and sessions</span>
                <span className="block text-sm text-white/65">Watch on YouTube</span>
              </span>
            </Link>
            <div className="relative col-span-2 h-56 overflow-hidden rounded-xl">
              <Image src="/team.jpg" alt="The UPAI Labs team" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 md:mt-20 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">Our mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              To advance AI literacy, open-source research and deep-tech collaboration through
              community workshops, hackathons, mentorship and internship programmes and ecosystem
              partnerships, starting in Lucknow and growing city by city across Uttar Pradesh.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">Our vision</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              A self-sustaining AI ecosystem in every high-potential Tier-2 city of India, where
              students get mentorship, professionals collaborate on cutting-edge research, and
              entrepreneurs build AI-powered solutions without needing to relocate to a metro.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
