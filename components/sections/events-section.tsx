import Link from "next/link";
import {
  type EventItem,
  TYPE_LABELS,
  eventTypes,
  eventUrl,
  formatEventDate,
  pastEvents,
  upcomingEvents,
} from "@/lib/events";

function EventTitle({ event }: { event: EventItem }) {
  const href = eventUrl(event);
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-secondary underline-offset-4 hover:underline">
      {event.title}
    </a>
  ) : (
    <>{event.title}</>
  );
}

function TypeBadges({ event }: { event: EventItem }) {
  return (
    <>
      {eventTypes(event).map((type) => (
        <TypeBadge key={type} type={type} />
      ))}
    </>
  );
}

function TypeBadge({ type }: { type: string }) {
  const label = TYPE_LABELS[type];
  if (!label) return null;
  const hackathon = type === "hackathon";
  return (
    <span
      className={`ml-2 inline-block px-2 py-0.5 text-xs font-medium rounded-full border align-[0.1em] ${
        hackathon ? "border-secondary/40 text-secondary" : "border-white/15 text-gray-400"
      }`}
    >
      {label}
    </span>
  );
}

function UpcomingCard({ event }: { event: EventItem }) {
  const href = eventUrl(event);
  return (
    <div className="rounded-2xl bg-[#111] border border-secondary/40 p-6 md:p-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-secondary mb-2">Upcoming</p>
      <h3 className="text-2xl font-bold text-white">
        <EventTitle event={event} />
      </h3>
      <p className="mt-2 text-white">
        {formatEventDate(event.date, true)}
        {event.note ? ` · ${event.note}` : ""}
      </p>
      {(event.format || event.venue) && (
        <p className="text-gray-400 text-sm mt-1">
          {[event.format && event.format[0].toUpperCase() + event.format.slice(1), event.venue]
            .filter(Boolean)
            .join(" · ")}
        </p>
      )}
      <p className="text-gray-400 text-sm mt-1">{event.organisers}</p>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block px-5 py-2 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
        >
          Details and registration
        </a>
      )}
    </div>
  );
}

export default function EventsSection({ variant = "home" }: { variant?: "home" | "full" }) {
  const upcoming = upcomingEvents();
  const past = pastEvents();
  const full = variant === "full";

  const byYear = past.reduce<Record<string, EventItem[]>>((acc, e) => {
    (acc[e.date.slice(0, 4)] ||= []).push(e);
    return acc;
  }, {});
  const years = Object.keys(byYear).sort().reverse();
  const Heading = full ? "h1" : "h2";

  return (
    <section id="events" className="py-16 md:py-24 relative">
      <div className="container">
        <div className="mb-10">
          <Heading className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            {past.length} events since November 2023
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/75">
            Meetups, workshops, study jams, paper reading sessions, summits and hackathons, most of
            them in Lucknow, run by AI Community Lucknow and Lucknow AI Labs, often together with GDG
            Lucknow, CIC Lucknow and colleges across the city.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {upcoming.length > 0 ? (
            upcoming.map((e) => <UpcomingCard key={e.date + e.title} event={e} />)
          ) : (
            <p className="text-white/65">
              New events are announced on Commudle by{" "}
              <a href="https://www.commudle.com/communities/tfug-lucknow/events" target="_blank" rel="noopener noreferrer" className="text-labs-light underline underline-offset-4 hover:text-white">
                AI Community Lucknow
              </a>{" "}
              and{" "}
              <a href="https://www.commudle.com/communities/upai-labs/events" target="_blank" rel="noopener noreferrer" className="text-labs-light underline underline-offset-4 hover:text-white">
                Lucknow AI Labs
              </a>
              .
            </p>
          )}
        </div>

        {!full && (
          <div className="mt-12">
            <h3 className="text-xl font-bold mb-4">Recent events</h3>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {past.slice(0, 5).map((e) => (
                <li key={e.date + e.title} className="py-3 flex flex-col md:flex-row md:items-center gap-1 md:gap-6">
                  <span className="text-gray-400 text-sm md:w-40 shrink-0">{formatEventDate(e.date)}</span>
                  <span className="text-white">
                    <EventTitle event={e} />
                    <TypeBadges event={e} />
                    {e.note && <span className="block text-sm text-white/55 mt-0.5">{e.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link href="/events" className="text-labs-light underline underline-offset-4 hover:text-white">
                See all {past.length} events
              </Link>
            </div>
          </div>
        )}

        {full &&
          years.map((year) => (
            <div key={year} className="mt-12">
              <h2 className="text-2xl font-bold mb-4">{year}</h2>
              <div className="overflow-x-auto rounded-2xl border border-white/10">
                {/* On phones each row stacks into a card; from sm up it is a normal table. */}
                <table className="block w-full text-sm sm:table">
                  <thead className="hidden bg-[#111] text-left text-gray-400 sm:table-header-group">
                    <tr>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium">Event</th>
                      <th className="px-4 py-3 font-medium">Organised by</th>
                    </tr>
                  </thead>
                  <tbody className="block divide-y divide-white/10 sm:table-row-group">
                    {byYear[year].map((e) => (
                      <tr key={e.date + e.title} className="block px-4 py-4 align-top sm:table-row sm:p-0">
                        <td className="block whitespace-nowrap text-gray-400 sm:table-cell sm:px-4 sm:py-3">
                          {formatEventDate(e.date).replace(/ \d{4}$/, "")}
                        </td>
                        <td className="block pt-1 text-white sm:table-cell sm:px-4 sm:py-3">
                          <EventTitle event={e} />
                          <TypeBadges event={e} />
                          {e.venue && <div className="text-gray-400 text-xs mt-1">{e.venue}</div>}
                          {e.note && <div className="text-gray-400 text-xs mt-1">{e.note}</div>}
                        </td>
                        <td className="block pt-2 text-gray-400 sm:table-cell sm:px-4 sm:py-3">
                          <span className="sm:hidden">Organised by </span>
                          {e.organisers}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

        {full && (
          <p className="mt-10 text-white/55 text-sm max-w-3xl">
            &ldquo;Organised by&rdquo; shows the host named on the event page or on Commudle. AI
            Community Lucknow was earlier called TFUG Lucknow. Event recaps live on the{" "}
            <a href="https://lucknowai.github.io/events/" className="underline hover:text-white">
              Lucknow AI Labs site
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
