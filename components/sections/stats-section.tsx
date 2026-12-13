import { projects } from "@/content/projects";
import { hasType, pastEvents } from "@/lib/events";

// Numbers are calculated from the content files, so they always match what the
// site actually lists. The member count is AI Community Lucknow's figure on Commudle.
export default function StatsSection() {
  const past = pastEvents();
  const hackathons = past.filter((e) => hasType(e, "hackathon")).length;

  const stats = [
    { value: "5,000+", label: "Members in AI Community Lucknow" },
    { value: String(past.length), label: "Events run or co-run since November 2023" },
    { value: String(hackathons), label: "Hackathons" },
    {
      value: String(projects.length),
      label: `Open-source projects, ${projects.filter((p) => p.active).length} in active development`,
    },
  ];

  return (
    <div>
      <div className="flex justify-center mb-6">
        <div className="px-6 py-2 bg-[#111] border border-white/10 rounded-full shadow-lg">
          <p className="text-xl font-medium text-white"><span className="mr-2">•</span>Impact so far</p>
        </div>
      </div>
      <section className="py-24 relative bg-gradient-to-b from-background to-background/90">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-2">
                <p className="text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Events counted from{" "}
            <a href="/events" className="underline hover:text-primary">our events list</a>,
            run by our two communities or together with partner communities. Member count from Commudle, December 2026.
          </p>
        </div>
      </section>
    </div>
  );
}
