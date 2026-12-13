import Image from "next/image";
import type { Partner } from "@/content/partners";

// A partner's logo on a tile. Logos made for dark backgrounds sit on a dark
// tile; a partner without a logo is shown by name.
export default function LogoTile({ partner, size = "md" }: { partner: Partner; size?: "sm" | "md" }) {
  const dark = partner.tile === "dark" || !partner.logo;
  const height = size === "sm" ? "h-[76px]" : "h-24";
  const tile = (
    <div
      className={`flex ${height} flex-col items-center justify-center gap-1 rounded-[10px] border px-3 ${
        dark ? "border-white/10 bg-[#111]" : "border-transparent bg-white"
      }`}
    >
      {partner.logo ? (
        <>
          <Image
            src={partner.logo}
            alt={partner.mark ? "" : partner.name}
            width={160}
            height={partner.mark ? 40 : 56}
            unoptimized={partner.logo.endsWith(".svg")}
            className={`w-auto max-w-[85%] object-contain ${
              partner.mark ? (size === "sm" ? "h-7" : "h-9") : size === "sm" ? "h-8" : "h-11"
            }`}
          />
          {partner.mark && (
            <span className={`text-xs font-semibold ${dark ? "text-gray-300" : "text-gray-800"}`}>
              {partner.name}
            </span>
          )}
        </>
      ) : (
        <span className="text-center font-display text-base font-bold text-white/90 md:text-lg">{partner.name}</span>
      )}
    </div>
  );
  if (!partner.href) return tile;
  return (
    <a href={partner.href} target="_blank" rel="noopener noreferrer" className="block rounded-[10px] hover:opacity-90">
      {tile}
    </a>
  );
}
