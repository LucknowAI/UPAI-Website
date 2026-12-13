import Link from "next/link";
import { communities, membersAsOf } from "@/content/communities";
import { partnerCommunities } from "@/content/partners";
import { organisation } from "@/content/organisation";

// "How we're organised": the Foundation, the two communities it runs, and partner communities.
export default function StructureSection() {
  return (
    <section id="organisation" className="py-16 md:py-24 scroll-mt-20">
      <div className="container max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white">How we&apos;re organised</h2>
        <p className="mt-3 max-w-3xl text-lg text-gray-300">
          One foundation, two communities in Lucknow, and partner communities we work alongside.
        </p>

        <div className="mt-10 rounded-xl border border-white/15 bg-white/[0.04] p-6 text-center md:mx-auto md:max-w-xl">
          <p className="text-xl font-semibold text-white">{organisation.legalName}</p>
          <p className="mt-1 text-gray-300">
            A {organisation.type}. It holds the money, contracts and partnerships, and is run by
            three directors.
          </p>
        </div>

        <div aria-hidden="true" className="hidden md:block">
          <div className="mx-auto h-8 w-px bg-white/20" />
          <div className="mx-auto h-px w-1/2 bg-white/20" />
          <div className="mx-auto flex w-1/2 justify-between">
            <div className="h-8 w-px bg-white/20" />
            <div className="h-8 w-px bg-white/20" />
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:mt-0 md:grid-cols-2">
          {communities.map((community) => (
            <div key={community.name} className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-xl font-semibold text-white">{community.name}</p>
              <p className="text-sm text-gray-400">{community.role}</p>
              <p className="mt-4 text-gray-300">{community.summary}</p>
              <p className="mt-4 text-gray-400">
                <span className="text-lg font-semibold text-white">{community.members}</span> members
                on Commudle
              </p>
              <Link
                href={community.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-blue-400 underline-offset-4 hover:underline"
              >
                {community.site}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-8 text-gray-300">
          Partner communities: {partnerCommunities.map((p) => p.name).join(" and ")}. They are
          independent, and we co-run events with them.
        </p>
        <p className="mt-2 text-sm text-gray-400">Member counts from Commudle, {membersAsOf}.</p>
      </div>
    </section>
  );
}
