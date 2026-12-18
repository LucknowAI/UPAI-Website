// Every UPAI Labs chapter is a city with two wings: a community wing that
// brings people into AI and technology, and a research and development wing
// where they build. Lucknow is chapter 1. A new city adds its own two wings,
// named AI Community [City] and [City] AI Labs.
// Member counts come from each wing's Commudle page.
export const membersAsOf = "December 2026";

export const chapter = {
  name: "Lucknow chapter",
  since: "Chapter 1, since November 2023",
};

export type Community = {
  name: string;
  tone: "community" | "labs";
  wing: string;
  // One line for the home page.
  short: string;
  // The longer description on What we do.
  summary: string;
  activities: { title: string; text: string; link?: { label: string; href: string } }[];
  members: string;
  href: string;
  site: string;
};

export const communities: Community[] = [
  {
    name: "AI Community Lucknow",
    tone: "community",
    wing: "Community wing",
    short: "Awareness sessions, workshops, study jams and hackathons on AI and technology, open to anyone.",
    summary:
      "The community wing of our Lucknow chapter. Formerly TFUG Lucknow, it now runs sessions on AI, cloud, Android and open source for anyone curious about technology, and it is where most people meet us first.",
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
    members: "5,153",
    href: "https://aicommunity.lucknow.dev/",
    site: "aicommunity.lucknow.dev",
  },
  {
    name: "Lucknow AI Labs",
    tone: "labs",
    wing: "Research and development wing",
    short: "AI research, open-source projects and mentorship.",
    summary:
      "The research and development wing of our Lucknow chapter: research, open-source projects and mentorship. Its first meetup was in November 2023.",
    activities: [
      {
        title: "Paper reading and research",
        text: "Regular sessions on recent machine learning papers, and our own research towards a first publication.",
        link: { label: "Our research", href: "/research" },
      },
      {
        title: "Open source",
        text: "Community-built projects such as NAWAB AI, Loki LLM and Lucknow Tech Events, open to contributors.",
        link: { label: "Our projects", href: "/projects" },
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
    members: "1,971",
    href: "https://lucknowai.github.io/",
    site: "lucknowai.github.io",
  },
];
