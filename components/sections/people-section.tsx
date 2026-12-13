import { directors } from "@/content/people";

export default function PeopleSection() {
  return (
    <section id="people" className="py-16 md:py-24">
      <div className="container max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Who runs it</h2>
        <p className="mt-3 max-w-3xl text-lg text-gray-300">
          UPAI Labs Foundation has three directors. They work with a team of volunteers, interns and
          community organisers.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {directors.map((person) => (
            <div key={person.name} className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-lg font-semibold text-white">{person.name}</p>
              <p className="text-sm text-gray-400">{person.role}</p>
              <p className="mt-3 text-gray-300">{person.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
