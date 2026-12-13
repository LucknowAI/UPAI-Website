import type { HexTone } from "@/components/ui/hex";

// Settings for /support.
// One-time contributions. donationUrl is the Razorpay Payment Page link and shows our own
// "Contribute once" button. Without it, donationButtonId shows Razorpay's own Payment Button;
// without either, the page asks people to write in.
// monthlyUrl: the monthly patrons page.
export const support = {
  donationUrl: "",
  donationButtonId: "pl_UBg8ufLba0hJo4",
  monthlyUrl: "https://patrons.upailabs.org",
};

// What gifts make possible, shown on /support and in /support.md. The page adds a line of proof to each.
export const outcomes: { tone: HexTone; title: string; text: string }[] = [
  {
    tone: "community",
    title: "Events open to everyone",
    text: "Awareness sessions, workshops, study jams and hackathons on AI and technology. Almost all are free; bigger in-person events may have a ticket when sponsors don't cover the costs.",
  },
  {
    tone: "labs",
    title: "Open source and research",
    text: "Paper reading sessions, open-source projects and the Awadhi language work at Lucknow AI Labs.",
  },
  {
    tone: "both",
    title: "Mentorship and first jobs in AI and technology",
    text: "Mentorship for students and early-career engineers, and paid internships on our own projects.",
  },
];

export const uses = [
  "Venues, food and speaker travel, so most events stay free",
  "Cloud, compute and data for projects and research",
  "Stipends for interns",
  "Outreach and running the events calendar",
];

// Shown on /support before people give.
export const notes = [
  {
    title: "Indian citizens only",
    text: "We are not registered under the Foreign Contribution (Regulation) Act, so we can't accept money from foreign nationals, OCI or PIO card holders, or foreign accounts. Indian citizens living abroad can give from their own savings through Indian banking channels.",
  },
  {
    title: "Not tax-deductible yet",
    text: "Our 80G approval is pending. Until it comes through, gifts don't qualify for a tax deduction. We will update this page when it does.",
  },
  {
    title: "Private by default",
    text: "We never publish amounts or contact details. We thank you by name only if you ask us to.",
  },
  {
    title: "Receipts",
    text: "We email you a receipt for every gift.",
  },
];
