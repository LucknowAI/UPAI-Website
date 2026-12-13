import { organisation } from "@/content/organisation";
import { directors } from "@/content/people";

const facts: [string, string][] = [
  ["Legal name", organisation.legalName],
  ["Type", "Section 8 not-for-profit company (Companies Act, 2013)"],
  ["CIN", organisation.cin],
  ["Incorporated", "March 2025, Registrar of Companies, Kanpur"],
  ["Registered office", organisation.registeredOffice.join(", ")],
  ["Directors", directors.map((d) => d.name).join(", ")],
  ["Communities", "AI Community Lucknow, Lucknow AI Labs"],
  ["Tax registrations", "12A, 80G and CSR-1 applied for, not yet granted"],
  ["Foreign contributions", "Not registered under FCRA"],
];

export default function GovernanceSection() {
  return (
    <section id="governance" aria-labelledby="governance-title" className="scroll-mt-20 py-16 md:py-24">
      <div className="container">
        <h2 id="governance-title" className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Registration and governance
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/75">
          As a Section 8 company, the Foundation must use all its income for its objects. It cannot
          pay any profit or dividend to its members.
        </p>
        <dl className="mt-10 grid gap-x-10 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt className="text-sm text-white/55">{term}</dt>
              <dd className="mt-1 text-white">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-3xl text-white/75">
          Funders and partners can ask for copies of our registration documents at{" "}
          <a href={`mailto:${organisation.email}`} className="text-white underline underline-offset-4 hover:text-community">
            {organisation.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
