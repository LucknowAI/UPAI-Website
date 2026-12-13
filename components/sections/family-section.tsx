import { ArrowUpRight } from "lucide-react";
import { HexMark } from "@/components/ui/hex";
import { communities, membersAsOf, type Community } from "@/content/communities";
import { partnerCommunities } from "@/content/partners";

// How UPAI Labs is organised, drawn as a honeycomb: the Foundation in the
// middle, the two communities it runs below it, partner communities above,
// and the colleges and companies we work with at the top and bottom.
const W = 150;
const H = 130;
const G = 1.07;

type Cell = { lines: string[]; x: number; y: number; tone: "foundation" | "community" | "labs" | "partner" };

const cells: Cell[] = [
  { lines: ["Colleges"], x: 0, y: -H * G, tone: "partner" },
  { lines: ["GDG", "Lucknow"], x: -0.75 * W * G, y: (-H / 2) * G, tone: "partner" },
  { lines: ["CIC", "Lucknow"], x: 0.75 * W * G, y: (-H / 2) * G, tone: "partner" },
  { lines: ["UPAI Labs", "Foundation"], x: 0, y: 0, tone: "foundation" },
  { lines: ["AI Community", "Lucknow"], x: -0.75 * W * G, y: (H / 2) * G, tone: "community" },
  { lines: ["Lucknow", "AI Labs"], x: 0.75 * W * G, y: (H / 2) * G, tone: "labs" },
  { lines: ["Companies"], x: 0, y: H * G, tone: "partner" },
];

const shape: Record<Cell["tone"], string> = {
  foundation: "fill-white",
  community: "fill-community",
  labs: "fill-labs",
  partner: "fill-white/[0.03] stroke-white/50",
};
const ink: Record<Cell["tone"], string> = {
  foundation: "fill-black",
  community: "fill-black",
  labs: "fill-white",
  partner: "fill-white/75",
};

function points(x: number, y: number) {
  return [
    [x - W / 2, y],
    [x - W / 4, y - H / 2],
    [x + W / 4, y - H / 2],
    [x + W / 2, y],
    [x + W / 4, y + H / 2],
    [x - W / 4, y + H / 2],
  ]
    .map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`)
    .join(" ");
}

function HoneycombMap() {
  return (
    <svg
      viewBox="-200 -210 400 420"
      role="img"
      aria-labelledby="map-title"
      className="mx-auto w-full max-w-[360px] font-display"
    >
      <title id="map-title">
        UPAI Labs Foundation in the middle. Below it, the two communities it runs: AI Community
        Lucknow and Lucknow AI Labs. Above it, partner communities GDG Lucknow and CIC Lucknow,
        then colleges and companies.
      </title>
      {cells.map((cell) => (
        <g key={cell.lines.join(" ")}>
          <polygon points={points(cell.x, cell.y)} className={shape[cell.tone]} strokeWidth={2} />
          {cell.lines.map((line, i) => (
            <text
              key={line}
              x={cell.x}
              y={cell.y + (i - (cell.lines.length - 1) / 2) * 19 + 5}
              textAnchor="middle"
              className={`${ink[cell.tone]} text-[15px] font-semibold`}
            >
              {line}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}

function CommunityColumn({ community }: { community: Community }) {
  const accent = community.tone === "community" ? "hover:text-community" : "hover:text-labs-light";
  return (
    <div>
      <h3 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-white">
        <HexMark tone={community.tone} />
        {community.name}
      </h3>
      <p className="mt-1 text-white/60">{community.role}</p>
      <p className="mt-4 leading-relaxed text-white/80">{community.summary}</p>
      <ul className="mt-6 space-y-4">
        {community.activities.map((a) => (
          <li key={a.title}>
            <p className="font-medium text-white">{a.title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-white/65">{a.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-white/65">
        <span className="font-display text-xl font-bold text-white">{community.members}</span> members
        on Commudle
      </p>
      <a
        href={community.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-2 inline-flex items-center gap-1 text-white underline underline-offset-4 ${accent}`}
      >
        {community.site}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}

export default function FamilySection({
  id = "how-we-work",
  heading = "How UPAI Labs works",
}: {
  id?: string;
  heading?: string;
}) {
  const [community, labs] = communities;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-16 md:py-24">
      <div className="container">
        <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          {heading}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/75">
          UPAI Labs Foundation is the registered not-for-profit. It holds the money, contracts and
          partnerships, and is run by three directors. The work happens in two communities in
          Lucknow, alongside partner communities, colleges and companies.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_minmax(0,360px)_1fr] lg:items-start lg:gap-10">
          <div className="lg:order-2">
            <HoneycombMap />
            <p className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-white/60">
              <span className="inline-flex items-center gap-1.5">
                <HexMark tone="community" />
                <HexMark tone="labs" />
                Run by UPAI Labs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HexMark tone="partner" />
                Partners
              </span>
            </p>
          </div>
          <div className="lg:order-1">
            <CommunityColumn community={community} />
          </div>
          <div className="lg:order-3">
            <CommunityColumn community={labs} />
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <h3 className="flex items-center gap-2 text-xl font-bold text-white">
            <HexMark tone="partner" />
            Partner communities
          </h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-white/75">
            {partnerCommunities.map((p) => p.name).join(" and ")} are independent communities. We
            co-run events with them, and work with colleges and companies across the city.
          </p>
          <p className="mt-3 text-sm text-white/50">Member counts from Commudle, {membersAsOf}.</p>
        </div>
      </div>
    </section>
  );
}
