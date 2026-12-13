// The two communities UPAI Labs Foundation runs in Lucknow.
// Member counts come from each community's Commudle page.
export const membersAsOf = "December 2026";

export type Community = {
  name: string;
  tone: "community" | "labs";
  role: string;
  summary: string;
  activities: { title: string; text: string }[];
  members: string;
  href: string;
  site: string;
};

export const communities: Community[] = [
  {
    name: "AI Community Lucknow",
    tone: "community",
    role: "The open community",
    summary:
      "Where most people meet us first. Formerly TFUG Lucknow, it is open to anyone curious about AI.",
    activities: [
      {
        title: "Awareness sessions and meetups",
        text: "Introductions to AI and its tools for students and anyone new to the field.",
      },
      {
        title: "Workshops and study jams",
        text: "Hands-on sessions, run with colleges and communities across Lucknow.",
      },
      {
        title: "Hackathons",
        text: "From the 24-hour Hack to Crack in 2024 to Hack-e-Awadh, run with Lucknow AI Labs, which drew about 120 submissions in 2026.",
      },
    ],
    members: "5,150",
    href: "https://aicommunity.lucknow.dev/",
    site: "aicommunity.lucknow.dev",
  },
  {
    name: "Lucknow AI Labs",
    tone: "labs",
    role: "Where members build",
    summary: "The deep-tech side: research, open-source projects and mentorship.",
    activities: [
      {
        title: "Paper reading and research",
        text: "Regular sessions on recent machine learning papers, and our own research towards a first publication.",
      },
      {
        title: "Open source",
        text: "Community-built projects such as NAWAB AI, Loki LLM and Lucknow Tech Events, open to contributors.",
      },
      {
        title: "Indian languages",
        text: "Data and tools for low-resource languages, starting with Awadhi and its 38 million speakers.",
      },
      {
        title: "Mentorship",
        text: "Students and early-career engineers learn alongside experienced practitioners on real projects.",
      },
    ],
    members: "1,959",
    href: "https://lucknowai.github.io/",
    site: "lucknowai.github.io",
  },
];
