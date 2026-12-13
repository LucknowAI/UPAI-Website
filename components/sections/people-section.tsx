import Link from "next/link";
import { directors } from "@/content/people";
import { HEX_CLIP } from "@/components/ui/hex";

function initials(name: string) {
  const parts = name.split(" ");
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function PeopleSection({ onHome = false }: { onHome?: boolean }) {
  return (
    <section id="people" aria-labelledby="people-title" className="scroll-mt-20 py-16 md:py-24">
      <div className="container">
        <h2 id="people-title" className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Who runs it
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/75">
          UPAI Labs Foundation has three directors, registered with the Registrar of Companies. They
          work with a team of volunteers, interns and community organisers.
        </p>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {directors.map((person) => (
            <li key={person.name} className="flex gap-4">
              <div
                aria-hidden="true"
                className="flex h-14 w-16 shrink-0 items-center justify-center bg-white/10 font-display text-lg font-bold text-white"
                style={{ clipPath: HEX_CLIP }}
              >
                {initials(person.name)}
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">{person.name}</p>
                <p className="text-sm text-white/55">{person.role}</p>
                <p className="mt-2 leading-relaxed text-white/75">{person.line}</p>
              </div>
            </li>
          ))}
        </ul>
        {onHome && (
          <p className="mt-10">
            <Link href="/about#governance" className="text-white underline underline-offset-4 hover:text-community">
              Registration and governance details
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
