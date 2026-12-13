// How UPAI Labs is organised, drawn as a honeycomb: the Foundation in the
// middle; above it the partners it works with; below it the Lucknow chapter's
// two wings and, dashed, the chapters still to come.
const W = 150;
const H = 130;
const G = 1.07;

type Tone = "foundation" | "community" | "labs" | "partner" | "next";
type Cell = { lines: string[]; x: number; y: number; tone: Tone };

const cells: Cell[] = [
  { lines: ["Companies"], x: 0, y: -H * G, tone: "partner" },
  { lines: ["Partner", "communities"], x: -0.75 * W * G, y: (-H / 2) * G, tone: "partner" },
  { lines: ["Colleges"], x: 0.75 * W * G, y: (-H / 2) * G, tone: "partner" },
  { lines: ["UPAI Labs", "Foundation"], x: 0, y: 0, tone: "foundation" },
  { lines: ["AI Community", "Lucknow"], x: -0.75 * W * G, y: (H / 2) * G, tone: "community" },
  { lines: ["Lucknow", "AI Labs"], x: 0.75 * W * G, y: (H / 2) * G, tone: "labs" },
  { lines: ["Next", "chapters"], x: 0, y: H * G, tone: "next" },
];

const shape: Record<Tone, string> = {
  foundation: "fill-white",
  community: "fill-community",
  labs: "fill-labs",
  partner: "fill-black stroke-[#555]",
  next: "fill-none stroke-[#666]",
};
const ink: Record<Tone, string> = {
  foundation: "fill-black",
  community: "fill-black",
  labs: "fill-white",
  partner: "fill-[#d0d0d0]",
  next: "fill-[#9a9a9a]",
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

export default function OrganisedMap() {
  return (
    <svg viewBox="-200 -212 400 424" role="img" aria-labelledby="organised-map-title" className="mx-auto w-full max-w-[400px] font-display">
      <title id="organised-map-title">
        UPAI Labs Foundation in the middle. Above it, the partners it works with: companies, partner
        communities and colleges. Below it, the Lucknow chapter with its two wings, AI Community
        Lucknow and Lucknow AI Labs, and the next chapters to come.
      </title>
      {cells.map((cell) => (
        <g key={cell.lines.join(" ")}>
          <polygon
            points={points(cell.x, cell.y)}
            className={shape[cell.tone]}
            strokeWidth={cell.tone === "partner" || cell.tone === "next" ? 2 : 0}
            strokeDasharray={cell.tone === "next" ? "6 5" : undefined}
          />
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
