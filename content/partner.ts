import type { HexTone } from "@/components/ui/hex";

// Ways to work with UPAI Labs, shown on /partner and in /partner.md for AI tools.
export const PARTNER_CONTACT = "/contact_us?topic=partnership";

export const partnerWays: { tone: HexTone; title: string; text: string }[] = [
  {
    tone: "community",
    title: "Host a session on your campus",
    text: "Workshops, study jams and awareness sessions on AI and technology for your students, run by AI Community Lucknow.",
  },
  {
    tone: "partner",
    title: "Co-run an event or hackathon",
    text: "Bring your community or your company's people, and we plan it together, as we do with GDG Lucknow and CIC Lucknow.",
  },
  {
    tone: "foundation",
    title: "Sponsor an event or programme",
    text: "Sponsor a community event, a hackathon or a programme. We send a letter of acknowledgement, and you pay by bank transfer.",
  },
  {
    tone: "labs",
    title: "Collaborate on research",
    text: "Work with Lucknow AI Labs on Indian languages and applied AI problems in Uttar Pradesh.",
  },
];

export const partnerSteps = [
  { lead: "Write to us", rest: " with your idea and the dates you have in mind." },
  { lead: "We plan it together", rest: ": the format, the speakers and who does what." },
  { lead: "We run it", rest: " and list it on our events page." },
];
