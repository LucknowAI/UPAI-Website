// The three events shown under "Recently" on the home page. Each one points to
// an event in content/events.json by its date, which gives the organisers and
// the link. Replace an entry when something newer is worth showing.
export type Highlight = { date: string; when: string; title: string; text: string };

export const highlights: Highlight[] = [
  {
    date: "2026-11-14",
    when: "14 Nov 2026",
    title: "DevFest Lucknow 2026",
    text: "Co-run with GDG Lucknow at The Centrum, Golf City.",
  },
  {
    date: "2026-10-08",
    when: "8 to 9 Oct 2026",
    title: "AVINYA 2K26 at IIT Kanpur",
    text: "We ran the agentic AI workshop at the summit and mini hackathon.",
  },
  {
    date: "2026-09-26",
    when: "26 Sep 2026",
    title: "Hack-e-Awadh",
    text: "615 applications from 238 teams, 120 idea submissions and 17 teams in the final round.",
  },
];
