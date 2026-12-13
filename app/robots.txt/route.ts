// robots.txt, written by hand so it can carry a Content-Signal line
// (https://contentsignals.org), which Next's robots.ts cannot express.
// search: show the site in search results. ai-input: use pages to answer
// questions (with links back). ai-train: use pages to train AI models.
export const dynamic = "force-static";

const ROBOTS = `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /
Disallow: /api/

Sitemap: https://upailabs.org/sitemap.xml
`;

export function GET() {
  return new Response(ROBOTS, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
