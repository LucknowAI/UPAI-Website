// Draws Uttar Pradesh as a honeycomb (public/up-hexmap.svg), with each chapter's
// city lit in gold and blue: one hexagon, two wings.
//
//   node scripts/up-hexmap.mjs
//
// To light a new chapter, add its city to CHAPTERS and run the script again.
// The outline is Natural Earth's (public domain), in scripts/data.
import { readFileSync, writeFileSync } from "node:fs";

const CHAPTERS = [{ name: "Lucknow", lon: 80.9462, lat: 26.8467 }];

const geo = JSON.parse(readFileSync(new URL("./data/uttar-pradesh.geojson", import.meta.url), "utf8"));
const ring = geo.geometry.coordinates[0];

const K = Math.cos((26.8 * Math.PI) / 180); // shrink longitude to keep the shape true
const xs = ring.map(([lon]) => lon * K);
const ys = ring.map(([, lat]) => lat);
const minX = Math.min(...xs);
const maxY = Math.max(...ys);
const W = Math.max(...xs) - minX;
const H = maxY - Math.min(...ys);
const project = (lon, lat) => [lon * K - minX, maxY - lat];
const pts = ring.map(([lon, lat]) => project(lon, lat));

function inside(x, y) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[j];
    if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) c = !c;
  }
  return c;
}

// Flat-top hexagons; keep one when most of it lies inside the state.
const COLS = 26;
const s = W / (COLS * 1.5);
const hh = Math.sqrt(3) * s;
const cells = [];
for (let col = -1; col < COLS + 2; col++) {
  for (let row = -1; row < Math.floor(H / hh) + 3; row++) {
    const cx = col * 1.5 * s;
    const cy = row * hh + (col % 2 ? hh / 2 : 0);
    const samples = [[cx, cy]];
    for (let k = 0; k < 6; k++) samples.push([cx + 0.6 * s * Math.cos((k * Math.PI) / 3), cy + 0.6 * s * Math.sin((k * Math.PI) / 3)]);
    if (samples.filter(([x, y]) => inside(x, y)).length >= 4) cells.push({ cx, cy });
  }
}

const nearest = (lon, lat) => {
  const [x, y] = project(lon, lat);
  return cells.reduce((best, c) => ((c.cx - x) ** 2 + (c.cy - y) ** 2 < (best.cx - x) ** 2 + (best.cy - y) ** 2 ? c : best));
};
const lit = new Set(CHAPTERS.map((c) => nearest(c.lon, c.lat)));

const scale = 560 / W;
const pad = 8;
const f = (n) => (n * scale + pad).toFixed(1);
const r = s * 0.86;
const corner = (cx, cy, rr, deg) => `${f(cx + rr * Math.cos((deg * Math.PI) / 180))},${f(cy + rr * Math.sin((deg * Math.PI) / 180))}`;
const hex = (cx, cy, rr) => [0, 60, 120, 180, 240, 300].map((d) => corner(cx, cy, rr, d)).join(" ");

const body = cells.filter((c) => !lit.has(c)).map((c) => `<polygon points="${hex(c.cx, c.cy, r)}"/>`);
const chapters = [...lit].map(({ cx, cy }) => {
  const top = `${f(cx)},${f(cy - (r * Math.sqrt(3)) / 2)}`;
  const bottom = `${f(cx)},${f(cy + (r * Math.sqrt(3)) / 2)}`;
  return [
    `<polygon points="${top} ${corner(cx, cy, r, 240)} ${corner(cx, cy, r, 180)} ${corner(cx, cy, r, 120)} ${bottom}" fill="#FFCC33"/>`,
    `<polygon points="${top} ${corner(cx, cy, r, 300)} ${corner(cx, cy, r, 0)} ${corner(cx, cy, r, 60)} ${bottom}" fill="#2662D9"/>`,
    `<polygon points="${hex(cx, cy, s * 1.32)}" fill="none" stroke="#ffffff" stroke-width="1.6"/>`,
  ].join("\n");
});

const vw = Math.round(W * scale + 2 * pad);
const vh = Math.round(H * scale + 2 * pad);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${vw}" height="${vh}">
<g fill="#262626">
${body.join("\n")}
</g>
${chapters.join("\n")}
</svg>
`;
writeFileSync(new URL("../public/up-hexmap.svg", import.meta.url), svg);
console.log(`${cells.length} hexagons, ${lit.size} chapter(s) lit`);
