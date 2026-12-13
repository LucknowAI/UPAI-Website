import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { communities, membersAsOf } from "@/content/communities";
import { partnerCommunities } from "@/content/partners";

const [openCommunity, lab] = communities;

const steps = [
  {
    title: "Come to an event",
    text: `${openCommunity.name} runs awareness sessions, workshops, events and hackathons, open to everyone.`,
    members: openCommunity.members,
    link: { href: openCommunity.href, label: `Join ${openCommunity.name}`, external: true },
  },
  {
    title: "Build with others",
    text: `${lab.name} is where members work on research, open-source projects and deep-tech ideas.`,
    members: lab.members,
    link: { href: lab.href, label: `Visit ${lab.name}`, external: true },
  },
  {
    title: "Ship it in the open",
    text: "Everything we build is open source on GitHub, alongside research on Indian languages such as Awadhi.",
    link: { href: "/projects", label: "See our projects", external: false },
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 md:py-24">
      <div className="container max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white">How it works</h2>
        <p className="mt-3 max-w-3xl text-lg text-gray-300">
          People come in through our open community and go deeper in the lab.
        </p>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-6">
              <span className="text-sm font-semibold text-secondary">Step {i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 flex-1 text-gray-300">{step.text}</p>
              {step.members && (
                <p className="mt-4 text-gray-400">
                  <span className="text-lg font-semibold text-white">{step.members}</span> members on
                  Commudle
                </p>
              )}
              <Link
                href={step.link.href}
                {...(step.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mt-4 inline-flex items-center gap-1 text-blue-400 underline-offset-4 hover:underline"
              >
                {step.link.label} <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-gray-300">
          Run by UPAI Labs Foundation, with partner communities{" "}
          {partnerCommunities.map((p) => p.name).join(" and ")}.{" "}
          <Link href="/about#organisation" className="underline underline-offset-4 hover:text-white">
            How we&apos;re organised
          </Link>
        </p>
        <p className="mt-2 text-sm text-gray-400">Member counts from Commudle, {membersAsOf}.</p>
      </div>
    </section>
  );
}
