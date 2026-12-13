import Link from "next/link";
import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { organisation } from "@/content/organisation";
import { directors } from "@/content/people";

export const metadata: Metadata = {
  title: "Governance and transparency | UPAI Labs",
  description:
    "How UPAI Labs Foundation is registered, its tax and compliance status, how money is handled, documents available on request and who to contact with a query or grievance.",
  alternates: { canonical: "/governance" },
};

const registration: [string, string][] = [
  ["Legal name", organisation.legalName],
  ["Type", "Section 8 not-for-profit company (Companies Act, 2013)"],
  ["CIN", organisation.cin],
  ["Incorporated", "March 2025, Registrar of Companies, Kanpur"],
  ["Registered office", organisation.registeredOffice.join(", ")],
  ["Directors", directors.map((d) => d.name).join(", ")],
];

// Update the status column as registrations come through.
const status: { name: string; allows: string; status: string; pending: boolean }[] = [
  { name: "12A", allows: "Income tax exemption for the Foundation", status: "Applied for, not yet granted", pending: true },
  { name: "80G", allows: "Tax deduction for donors", status: "Applied for, not yet granted", pending: true },
  {
    name: "CSR-1",
    allows: "Receiving CSR funds from companies",
    status: "Applied for. CSR also asks for a three-year record, so we expect to qualify in 2028.",
    pending: true,
  },
  { name: "FCRA", allows: "Receiving foreign contributions", status: "Not registered. We accept gifts from Indian citizens only.", pending: false },
];

const documents = [
  "Certificate of incorporation and Section 8 licence",
  "PAN and other registration papers",
  "12A and 80G certificates, once granted",
];

const policies = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms of use", href: "/terms" },
  { label: "Cancellation and refunds", href: "/refund-policy" },
  { label: "Shipping", href: "/shipping-policy" },
];

const link = "text-white underline underline-offset-4 hover:text-community";

export default function GovernancePage() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />
      <main className="flex-1">
        <section className="container flex flex-col gap-4 pb-14 pt-28 md:pt-36">
          <h1 className="text-4xl font-extrabold leading-tight tracking-[-0.03em] text-white md:text-[56px] md:leading-none">
            Governance and transparency
          </h1>
          <p className="max-w-[760px] text-xl leading-normal text-white/90 md:text-[21px]">
            {organisation.legalName} is a registered Section 8 company. This page sets out how it is registered, who is
            responsible and how money is handled.
          </p>
        </section>

        <section aria-labelledby="registration" className="border-t border-white/10">
          <div className="container py-14">
            <h2 id="registration" className="text-2xl font-bold text-white md:text-[32px]">
              Registration
            </h2>
            <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {registration.map(([term, value]) => (
                <div key={term}>
                  <dt className="text-sm text-white/60">{term}</dt>
                  <dd className="mt-1 text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="status" className="border-t border-white/10">
          <div className="container py-14">
            <h2 id="status" className="text-2xl font-bold text-white md:text-[32px]">
              Tax and compliance status
            </h2>
            {/* Focusable so keyboard users can scroll the table on a phone. */}
            <div tabIndex={0} role="region" aria-label="Table of registrations and their status" className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-left text-[15px]">
                <thead className="bg-[#111] text-white/65">
                  <tr>
                    <th scope="col" className="w-[22%] px-5 py-3 font-medium">
                      Registration
                    </th>
                    <th scope="col" className="w-[34%] px-5 py-3 font-medium">
                      What it allows
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {status.map((row) => (
                    <tr key={row.name} className="align-top">
                      <th scope="row" className="px-5 py-4 font-semibold text-white">
                        {row.name}
                      </th>
                      <td className="px-5 py-4 text-white/80">{row.allows}</td>
                      <td className={`px-5 py-4 ${row.pending ? "text-community" : "text-white/80"}`}>{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section aria-labelledby="handled" className="border-t border-white/10">
          <div className="container py-14">
            <h2 id="handled" className="text-2xl font-bold text-white md:text-[32px]">
              How money is handled
            </h2>
            <ul className="mt-6 flex max-w-[900px] list-disc flex-col gap-3 pl-5 text-[17px] leading-relaxed text-white/85">
              <li>
                As a Section 8 company, the Foundation must use all its income for its objects. It cannot pay any profit or
                dividend to its members.
              </li>
              <li>Every gift gets a receipt by email.</li>
              <li>Donation records are kept for eight years, as company law requires for the books of account.</li>
            </ul>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="container grid gap-12 py-14 md:grid-cols-2">
            <div className="flex flex-col gap-3.5">
              <h2 className="text-2xl font-bold text-white md:text-[28px]">Documents on request</h2>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-white/85">
                {documents.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <a
                href={`mailto:${organisation.email}?subject=Documents%20request`}
                className="mt-2 self-start rounded-full border border-[#555] px-6 py-3 font-semibold text-white transition-colors hover:border-white/70"
              >
                Ask for documents
              </a>
            </div>
            <div className="flex flex-col gap-3.5">
              <h2 className="text-2xl font-bold text-white md:text-[28px]">Queries and grievances</h2>
              {organisation.grievanceContact ? (
                <p className="text-[17px] leading-relaxed text-white/85">
                  {organisation.grievanceContact}
                  <br />
                  <a href={`mailto:${organisation.email}`} className={link}>
                    {organisation.email}
                  </a>
                  {organisation.phone && (
                    <>
                      <br />
                      <a href={`tel:${organisation.phone.replace(/\s/g, "")}`} className={link}>
                        {organisation.phone}
                      </a>
                    </>
                  )}
                </p>
              ) : (
                <p className="text-[17px] leading-relaxed text-white/85">
                  Write to{" "}
                  <a href={`mailto:${organisation.email}`} className={link}>
                    {organisation.email}
                  </a>{" "}
                  with any query or grievance about the Foundation.
                </p>
              )}
            </div>
          </div>
        </section>

        <section aria-labelledby="policies" className="border-t border-white/10">
          <div className="container pb-20 pt-14">
            <h2 id="policies" className="text-2xl font-bold text-white md:text-[32px]">
              Policies
            </h2>
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-[17px]">
              {policies.map((p) => (
                <Link key={p.href} href={p.href} className={link}>
                  {p.label}
                </Link>
              ))}
              <a
                href="https://lucknowai.github.io/code-of-conduct/"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-0.5 ${link}`}
              >
                Code of conduct
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
