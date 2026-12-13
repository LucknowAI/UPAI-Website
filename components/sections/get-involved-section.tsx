import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Three ways in, one for each kind of visitor.
const paths = [
  {
    who: "Funders and companies",
    text: "Fund a programme, sponsor an event, or give cloud credits, a venue or equipment.",
    links: [
      { label: "Support our work", href: "/support" },
      { label: "Talk to us about sponsorship", href: "/contact_us?topic=partnership" },
    ],
  },
  {
    who: "Colleges and communities",
    text: "Host a workshop or hackathon on your campus, or co-run an event with us.",
    links: [
      { label: "Partner with us", href: "/contact_us?topic=partnership" },
      { label: "Propose a research collaboration", href: "/contact_us?topic=research" },
    ],
  },
  {
    who: "Students and engineers",
    text: "Come to an event, volunteer, find a mentor, or contribute to our open-source projects.",
    links: [
      { label: "Join AI Community Lucknow", href: "https://aicommunity.lucknow.dev/", external: true },
      { label: "Volunteer roles", href: "https://lucknowai.github.io/volunteer/", external: true },
      { label: "Our projects on GitHub", href: "https://github.com/LucknowAI", external: true },
    ],
  },
];

export default function GetInvolvedSection() {
  return (
    <section id="get-involved" aria-labelledby="get-involved-title" className="py-16 md:py-24">
      <div className="container">
        <h2 id="get-involved-title" className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Work with us
        </h2>
        <div className="mt-10 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
          {paths.map((path) => (
            <div key={path.who}>
              <h3 className="text-xl font-bold text-white">{path.who}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{path.text}</p>
              <ul className="mt-5 space-y-2">
                {path.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white underline underline-offset-4 hover:text-community"
                      >
                        {link.label}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link href={link.href} className="text-white underline underline-offset-4 hover:text-community">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
