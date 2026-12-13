import Image from "next/image";
import { organisations, partnerCommunities, type Partner } from "@/content/partners";

function Tile({ partner }: { partner: Partner }) {
  const dark = partner.tile === "dark";
  const tile = (
    <div
      className={`flex h-24 flex-col items-center justify-center gap-1.5 rounded-xl border px-4 ${
        dark ? "border-white/10 bg-[#111]" : "border-transparent bg-white"
      }`}
    >
      <Image
        src={partner.logo}
        alt={partner.mark ? "" : partner.name}
        width={160}
        height={partner.mark ? 40 : 56}
        unoptimized={partner.logo.endsWith(".svg")}
        className={`w-auto max-w-[85%] object-contain ${partner.mark ? "h-9" : "h-11"}`}
      />
      {partner.mark && (
        <span className={`text-xs font-medium ${dark ? "text-gray-300" : "text-gray-700"}`}>
          {partner.name}
        </span>
      )}
    </div>
  );
  if (!partner.href) return tile;
  return (
    <a href={partner.href} target="_blank" rel="noopener noreferrer" className="block hover:opacity-90">
      {tile}
    </a>
  );
}

export default function PartnersSection() {
  return (
    <section id="partners" aria-labelledby="partners-title" className="py-16 md:py-24">
      <div className="container space-y-12">
        <div>
          <h2 id="partners-title" className="text-3xl md:text-4xl font-bold tracking-tight text-white">Partners</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/75">
            Communities, companies, colleges and public programmes that have run or supported our
            events.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-base font-semibold text-white/70">Partner communities</h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
            {partnerCommunities.map((partner) => (
              <Tile key={partner.name} partner={partner} />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-base font-semibold text-white/70">Organisations we&apos;ve worked with</h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
            {organisations.map((partner) => (
              <Tile key={partner.name} partner={partner} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
