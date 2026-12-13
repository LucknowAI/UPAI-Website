import Link from "next/link";
import LogoTile from "@/components/ui/logo-tile";
import { homeOrganisations } from "@/content/partners";

// Home: one row of organisations. The full list is on Partner with us.
export default function OrganisationsStrip() {
  return (
    <section id="organisations" aria-labelledby="organisations-title" className="border-t border-white/10">
      <div className="container py-16 md:py-[72px]">
        <h2 id="organisations-title" className="text-[22px] font-bold text-white/85">
          Organisations we have worked with
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {homeOrganisations.map((partner) => (
            <li key={partner.name}>
              <LogoTile partner={partner} size="sm" />
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[15px]">
          <Link href="/partner" className="text-labs-light underline underline-offset-4 hover:text-white">
            All partners, and how to work with us
          </Link>
        </p>
      </div>
    </section>
  );
}
