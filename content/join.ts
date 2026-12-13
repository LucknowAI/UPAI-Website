import type { Community } from "@/content/communities";

// Where to join and follow each wing, and other ways to take part.
// Shown on /join and in /join.md for AI tools. Change a link here and both update.

export type JoinLink = { label: string; href: string };

export type JoinWing = {
  community: Community["name"];
  // Who should start here.
  audience: string;
  // The one thing to do first.
  primary: JoinLink;
  groups: { name: string; links: JoinLink[] }[];
};

export const joinWings: JoinWing[] = [
  {
    community: "AI Community Lucknow",
    audience:
      "New to AI, or curious about it? Come to awareness sessions, workshops, study jams and hackathons, run for anyone in Lucknow.",
    primary: { label: "Get event updates on Commudle", href: "https://www.commudle.com/communities/tfug-lucknow" },
    groups: [
      { name: "Events", links: [{ label: "Commudle", href: "https://www.commudle.com/communities/tfug-lucknow" }] },
      {
        name: "Follow",
        links: [
          { label: "Instagram", href: "https://www.instagram.com/aicommunitylucknow/" },
          { label: "X", href: "https://x.com/TFUGlucknow" },
          { label: "LinkedIn", href: "https://www.linkedin.com/company/ai-community-lucknow" },
        ],
      },
      { name: "Website", links: [{ label: "aicommunity.lucknow.dev", href: "https://aicommunity.lucknow.dev/" }] },
    ],
  },
  {
    community: "Lucknow AI Labs",
    audience:
      "Already building, or want to do research? Work on open-source projects, read papers together and find a mentor.",
    primary: { label: "Join the Discord", href: "https://discord.gg/QKw67PDZUm" },
    groups: [
      {
        name: "Chat",
        links: [
          { label: "Discord", href: "https://discord.gg/QKw67PDZUm" },
          { label: "WhatsApp", href: "https://chat.whatsapp.com/IAM2fp4IoLiGbuI6ZeNfzH" },
        ],
      },
      {
        name: "Events",
        links: [
          { label: "Commudle", href: "https://www.commudle.com/communities/upai-labs" },
          { label: "Meetup", href: "https://www.meetup.com/lucknow-ai-labs/" },
        ],
      },
      {
        name: "Build",
        links: [
          { label: "GitHub", href: "https://github.com/LucknowAI" },
          { label: "Hugging Face", href: "https://huggingface.co/lucknowai" },
        ],
      },
      {
        name: "Follow",
        links: [
          { label: "X", href: "https://x.com/AILucknow" },
          { label: "Instagram", href: "https://www.instagram.com/lucknow_ai/" },
          { label: "LinkedIn", href: "https://www.linkedin.com/company/lucknow-ai-labs/" },
          { label: "YouTube", href: "https://www.youtube.com/@lucknowailabs" },
        ],
      },
      { name: "Website", links: [{ label: "lucknowai.github.io", href: "https://lucknowai.github.io/" }] },
    ],
  },
];

export const otherWays: { title: string; text: string; link: JoinLink }[] = [
  {
    title: "Volunteer or mentor",
    text: "Help run events, or mentor students and early-career engineers.",
    link: { label: "Volunteer roles", href: "https://lucknowai.github.io/volunteer/" },
  },
  {
    title: "Give a talk or a workshop",
    text: "Share what you know at a session or a study jam.",
    link: { label: "Propose a session", href: "/contact_us?topic=volunteer" },
  },
  {
    title: "Present a paper or join research",
    text: "Lucknow AI Labs runs paper reading sessions and the Awadhi language work.",
    link: { label: "Write to us about research", href: "/contact_us?topic=research" },
  },
  {
    title: "Start a chapter in your city",
    text: "Bring the two wings to another city in Uttar Pradesh.",
    link: { label: "How chapters start", href: "/partner#chapter" },
  },
];
