import Link from "next/link";
import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { HexMark } from "@/components/ui/hex";
import { communities, membersAsOf } from "@/content/communities";
import { joinWings, otherWays, type JoinLink, type JoinWing } from "@/content/join";

export const metadata: Metadata = pageMeta({
  title: "Join us | UPAI Labs",
  description:
    "Join AI Community Lucknow for events and workshops, or Lucknow AI Labs to build, do research and find a mentor. Every channel for both wings of the UPAI Labs Lucknow chapter.",
  path: "/join",
});

const link = "text-labs-light underline underline-offset-4 hover:text-white";

const WING_STYLE = {
  community: { top: "border-t-community", label: "text-community", button: "bg-community text-black hover:bg-white" },
  labs: { top: "border-t-labs", label: "text-labs-light", button: "bg-labs text-white hover:bg-white hover:text-black" },
} as const;

function External({ item, className, name }: { item: JoinLink; className: string; name?: string }) {
  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={name} className={className}>
      {item.label}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

function WingCard({ wing }: { wing: JoinWing }) {
  const community = communities.find((c) => c.name === wing.community);
  if (!community) return null;
  const style = WING_STYLE[community.tone];
  const id = community.tone === "community" ? "acl" : "lai";
  return (
    <article
      aria-labelledby={id}
      className={`flex flex-col gap-[18px] rounded-2xl border border-t-[3px] border-[#2a2a2a] ${style.top} bg-[#070707] p-6 md:p-8`}
    >
      <p className={`flex items-center gap-2.5 text-[15px] font-semibold ${style.label}`}>
        <HexMark tone={community.tone} />
        {community.wing}
      </p>
      <h2 id={id} className="text-3xl font-bold tracking-tight text-white md:text-[36px]">
        {community.name}
      </h2>
      <p className="text-[17px] leading-relaxed text-white/85">{wing.audience}</p>
      <p className="text-[15px] text-white/65">
        <b className={`font-display text-xl ${style.label}`}>{community.members}</b> members on Commudle, {membersAsOf}
      </p>
      <External
        item={wing.primary}
        className={`inline-flex items-center gap-1 self-start rounded-full px-5 py-3.5 text-[15px] font-semibold transition-colors sm:px-7 sm:text-base ${style.button}`}
      />
      <dl className="mt-1.5">
        {wing.groups.map((group) => (
          <div key={group.name} className="grid grid-cols-[76px_1fr] items-start gap-3 border-t border-[#222] py-3.5">
            <dt className="pt-2 text-sm text-white/60">{group.name}</dt>
            <dd className="flex flex-wrap gap-2">
              {group.links.map((item) => (
                <External
                  key={item.href}
                  item={item}
                  name={`${item.label}, ${community.name}`}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#3a3a3a] px-3.5 py-1.5 text-sm text-white transition-colors hover:border-white/70"
                />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export default function JoinPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />
      <main className="flex-1">
        <section className="container flex flex-col gap-[18px] pb-10 pt-28 md:pt-36">
          <h1 className="text-5xl font-extrabold leading-none tracking-[-0.03em] text-white md:text-[64px]">Join us</h1>
          <p className="max-w-[760px] text-xl leading-normal text-white/90 md:text-[21px]">
            Our Lucknow chapter has two wings. New to AI? Start with AI Community Lucknow. Already building, or want to do
            research? Start with Lucknow AI Labs.
          </p>
          <p className="text-[15px] text-white/65">
            Joining either is free.{" "}
            <Link href="/events" className={link}>
              See what&apos;s coming up on the events page
            </Link>
          </p>
        </section>

        <section aria-label="Our two wings" className="container grid items-start gap-6 pb-16 md:grid-cols-2">
          {joinWings.map((wing) => (
            <WingCard key={wing.community} wing={wing} />
          ))}
        </section>

        <section aria-labelledby="more" className="border-t border-white/10">
          <div className="container pb-20 pt-14">
            <h2 id="more" className="text-3xl font-bold tracking-tight text-white md:text-[36px]">
              Other ways to take part
            </h2>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherWays.map((way) => {
                const external = way.link.href.startsWith("http");
                return (
                  <li key={way.title} className="flex flex-col gap-2.5 rounded-[14px] border border-[#2a2a2a] p-6">
                    <h3 className="text-[19px] font-bold text-white">{way.title}</h3>
                    <p className="flex-1 text-[15px] leading-relaxed text-white/75">{way.text}</p>
                    {external ? (
                      <External item={way.link} className={`inline-flex items-center gap-0.5 self-start ${link}`} />
                    ) : (
                      <Link href={way.link.href} className={`self-start ${link}`}>
                        {way.link.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-[15px] text-white/65">
              Representing a college or a company?{" "}
              <Link href="/partner" className={link}>
                Partner with us
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
