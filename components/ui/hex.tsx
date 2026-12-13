// The hexagon is UPAI Labs' shape: the hero honeycomb, the map of how we are
// organised, and the small markers that say which community runs what.
// Gold is AI Community Lucknow, blue is Lucknow AI Labs, outline is a partner.

// Flat-top hexagon, used with CSS clip-path.
export const HEX_CLIP = "polygon(25% 6.7%,75% 6.7%,100% 50%,75% 93.3%,25% 93.3%,0% 50%)";

export type HexTone = "community" | "labs" | "both" | "partner" | "foundation";

const FILL: Record<HexTone, string> = {
  community: "fill-community",
  labs: "fill-labs",
  both: "fill-white",
  foundation: "fill-white",
  partner: "fill-transparent",
};

/** A small hexagon used as a marker next to text. */
export function HexMark({ tone, className = "" }: { tone: HexTone; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 21"
      aria-hidden="true"
      className={`inline-block h-[0.8em] w-[0.9em] shrink-0 ${className}`}
    >
      {tone === "both" ? (
        <>
          <polygon points="6,0.5 12,0.5 12,20.5 6,20.5 0.5,10.5" className="fill-community" />
          <polygon points="12,0.5 18,0.5 23.5,10.5 18,20.5 12,20.5" className="fill-labs" />
        </>
      ) : (
        <polygon
          points="6,0.5 18,0.5 23.5,10.5 18,20.5 6,20.5 0.5,10.5"
          className={`${FILL[tone]} ${tone === "partner" ? "stroke-white/60" : ""}`}
          strokeWidth={tone === "partner" ? 1.5 : 0}
        />
      )}
    </svg>
  );
}
