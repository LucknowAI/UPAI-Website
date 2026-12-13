import Link from "next/link";
import { highlights } from "@/content/highlights";
import { allEvents, eventUrl, pastEvents } from "@/lib/events";

// Organisers are coloured by who hosted: gold for AI Community Lucknow, blue
// for Lucknow AI Labs, grey for everyone else.
function hostColour(organisers: string) {
  if (organisers.startsWith("Lucknow AI Labs")) return "text-labs-light";
  if (organisers.startsWith("AI Community Lucknow")) return "text-community";
  return "text-white/65";
}

export default function RecentSection() {
  const total = pastEvents().length;
  const rows = highlights.map((h) => ({ ...h, event: allEvents.find((e) => e.date === h.date) }));

  return (
    <section id="recent" aria-labelledby="recent-title" className="border-t border-white/10">
      <div className="container py-16 md:py-[72px]">
        <h2 id="recent-title" className="text-3xl font-bold tracking-tight text-white md:text-[40px] md:leading-tight">
          Recently
        </h2>
        <ul className="mt-7 border-b border-[#262626]">
          {rows.map((row) => {
            const href = row.event ? eventUrl(row.event) : undefined;
            return (
              <li
                key={row.date}
                className="grid gap-x-8 gap-y-2 border-t border-[#262626] py-5 md:grid-cols-[150px_minmax(0,1fr)_260px]"
              >
                <span className="text-[15px] text-white/65">{row.when}</span>
                <span className="flex flex-col gap-1">
                  <span className="text-lg font-semibold text-white">
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="hover:underline hover:underline-offset-4">
                        {row.title}
                      </a>
                    ) : (
                      row.title
                    )}
                  </span>
                  <span className="text-[15px] text-white/75">{row.text}</span>
                </span>
                {row.event && <span className={`text-sm ${hostColour(row.event.organisers)}`}>{row.event.organisers}</span>}
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-[15px]">
          <Link href="/events" className="text-labs-light underline underline-offset-4 hover:text-white">
            All {total} events
          </Link>
        </p>
      </div>
    </section>
  );
}
