import { organisation } from "@/content/organisation";
import { communities } from "@/content/communities";
import { projects, ALL_PROJECTS_URL } from "@/content/projects";
import faqs from "@/Data/faqdata.json";

// /llms.txt: a plain-text summary of the site for AI tools (https://llmstxt.org).
// Built from the same content files as the pages, so it never drifts from them.
export const dynamic = "force-static";

const BASE = "https://upailabs.org";

function build(): string {
  const lines: string[] = [
    "# UPAI Labs Foundation",
    "",
    `> ${organisation.legalName} (UPAI Labs) is a ${organisation.type} based in Lucknow, Uttar Pradesh, India. It builds AI talent, open source and research in Uttar Pradesh through two communities: AI Community Lucknow and Lucknow AI Labs.`,
    "",
    `- Legal name: ${organisation.legalName}`,
    ...(organisation.cin ? [`- CIN: ${organisation.cin}`] : []),
    `- Registered office: ${organisation.registeredOffice.join(", ")}`,
    `- Email: ${organisation.email}`,
    "",
    "## Communities",
    "",
    ...communities.map((c) => `- [${c.name}](${c.href}): ${c.role}. ${c.summary}`),
    "",
    "## Pages",
    "",
    `- [About](${BASE}/about): how the Foundation is organised, its directors and partners`,
    `- [Events](${BASE}/events): upcoming and past events`,
    `- [Projects](${BASE}/projects): open-source projects`,
    `- [Research](${BASE}/research): research and paper reading sessions`,
    `- [Support us](${BASE}/support): ways to give`,
    `- [FAQs](${BASE}/faqs): common questions`,
    `- [Contact](${BASE}/contact_us): partnerships, speaking and volunteering`,
    "",
    "## Open-source projects",
    "",
    ...projects.map((p) => `- [${p.name}](${p.repo}): ${p.summary}`),
    `- Full list: ${ALL_PROJECTS_URL}`,
    "",
    "## FAQs",
    "",
  ];
  for (const item of faqs) {
    const answer = Array.isArray(item.answer) ? item.answer.join(" ") : item.answer;
    lines.push(`### ${item.question}`, "", answer, "");
  }
  return lines.join("\n");
}

export function GET() {
  return new Response(build(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
