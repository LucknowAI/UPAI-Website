import { projects } from "@/content/projects";
import { hasType, pastEvents } from "@/lib/events";

// Numbers are calculated from the content files, so they always match what the
// site lists. The member count is AI Community Lucknow's figure on Commudle.
export default function StatsSection() {
  const past = pastEvents();
  const hackathons = past.filter((e) => hasType(e, "hackathon")).length;

  const stats = [
    { value: "5,000+", label: "members in AI Community Lucknow", tone: "border-community text-community" },
    { value: String(past.length), label: "events since November 2023", tone: "border-[#3a3a3a] text-white" },
    { value: String(hackathons), label: "hackathons", tone: "border-[#3a3a3a] text-white" },
    { value: String(projects.length), label: "open-source projects", tone: "border-labs-light text-labs-light" },
  ];

  return (
    <section id="impact" aria-labelledby="impact-title" className="pb-16 md:pb-[72px]">
      <div className="container">
        <h2 id="impact-title" className="text-[22px] font-bold text-white/85">
          Impact so far
        </h2>
        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className={`flex min-w-0 flex-col-reverse gap-1.5 border-l pl-5 ${stat.tone}`}>
              <dt className="text-[15px] text-white/70">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-[56px] md:leading-none">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
