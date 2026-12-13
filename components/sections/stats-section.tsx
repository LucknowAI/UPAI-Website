import { projects } from "@/content/projects";
import { hasType, pastEvents } from "@/lib/events";
import { membersAsOf } from "@/content/communities";

// Numbers are calculated from the content files, so they always match what the
// site actually lists. The member count is AI Community Lucknow's figure on Commudle.
export default function StatsSection() {
  const past = pastEvents();
  const hackathons = past.filter((e) => hasType(e, "hackathon")).length;
  const active = projects.filter((p) => p.active).length;

  const stats = [
    { value: "5,000+", label: "members in AI Community Lucknow" },
    { value: String(past.length), label: "events run or co-run since November 2023" },
    { value: String(hackathons), label: "hackathons, including Hack-e-Awadh" },
    { value: String(projects.length), label: `open-source projects, ${active} in active development` },
  ];

  return (
    <section id="impact" aria-labelledby="impact-title" className="py-16 md:py-20">
      <div className="container">
        <h2 id="impact-title" className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Impact so far
        </h2>
        <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex min-w-0 flex-col-reverse border-l border-white/15 pl-4 sm:pl-5">
              <dt className="mt-2 max-w-[16rem] text-white/65">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-3xl text-sm text-white/50">
          Events are counted from{" "}
          <a href="/events" className="underline underline-offset-4 hover:text-white">our events list</a>
          , run by our two communities or with partner communities. Member count from Commudle, {membersAsOf}.
        </p>
      </div>
    </section>
  );
}
