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
    <section id="partners" className="py-16 md:py-24">
      <div className="container max-w-5xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Partners</h2>
          <p className="text-lg text-gray-300">Communities and organisations we have run events with.</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">Partner communities</h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {partnerCommunities.map((partner) => (
              <Tile key={partner.name} partner={partner} />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
            Organisations we&apos;ve worked with
          </h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {organisations.map((partner) => (
              <Tile key={partner.name} partner={partner} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
