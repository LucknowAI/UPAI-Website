import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { organisation } from "@/content/organisation"

type FooterLink = { label: string; href: string; tone?: "community" | "labs" }

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "/about" },
      { label: "What we do", href: "/what-we-do" },
      { label: "Events", href: "/events" },
      { label: "Research", href: "/research" },
      { label: "Projects", href: "/projects" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Support us", href: "/support" },
      { label: "Partner with us", href: "/partner" },
      { label: "AI Community Lucknow", href: "https://aicommunity.lucknow.dev/", tone: "community" },
      { label: "Lucknow AI Labs", href: "https://lucknowai.github.io/", tone: "labs" },
      { label: "Volunteer", href: "https://lucknowai.github.io/volunteer/" },
    ],
  },
  {
    title: "Organisation",
    links: [
      { label: "Governance and transparency", href: "/governance" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact", href: "/contact_us" },
      { label: "Code of conduct", href: "https://lucknowai.github.io/code-of-conduct/" },
    ],
  },
]

const SOCIAL = [
  { label: "GitHub", href: "https://github.com/LucknowAI" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/lucknow-ai-labs/" },
  { label: "X", href: "https://x.com/AILucknow" },
  { label: "Discord", href: "https://discord.com/invite/QKw67PDZUm" },
  { label: "YouTube", href: "https://www.youtube.com/@lucknowailabs/videos" },
]

const POLICY_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/refund-policy", label: "Refunds" },
  { href: "/shipping-policy", label: "Shipping" },
]

const TONE: Record<string, string> = {
  community: "text-community hover:text-white",
  labs: "text-labs-light hover:text-white",
  plain: "text-white/70 hover:text-white",
}

function FooterItem({ link }: { link: FooterLink }) {
  const className = `inline-flex items-center gap-0.5 transition-colors ${TONE[link.tone ?? "plain"]}`
  if (link.href.startsWith("http")) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    )
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Uttar Pradesh from west to east, Noida to Sarnath, with Lucknow in the middle.
          One grey line, no wing colours: it stands for the whole Foundation. */}
      <Image
        src="/up-panorama.svg"
        alt=""
        aria-hidden="true"
        width={1600}
        height={320}
        unoptimized
        className="mx-auto block h-auto w-[calc(100%-2rem)] max-w-[1220px] md:w-[calc(100%-4rem)]"
      />
      <div className="border-t border-white/10">
        <div className="container grid gap-10 pb-9 pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr_1.2fr] lg:gap-8">
          <div className="flex flex-col gap-3.5">
            <Image
              src="/brand/upai-labs-foundation-white.svg"
              alt="UPAI Labs Foundation"
              width={220}
              height={80}
              unoptimized
              className="h-auto w-[220px]"
            />
            <p className="max-w-[280px] text-sm leading-relaxed text-white/70">
              A Section 8 not-for-profit building AI and technology talent, open source and research in Uttar
              Pradesh.
            </p>
            <ul className="flex flex-wrap gap-x-3.5 gap-y-2 text-sm">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-community">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-2.5 text-sm">
              <h2 className="mb-1 text-sm font-semibold text-white">{column.title}</h2>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterItem link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="flex flex-col gap-2.5 text-sm leading-normal">
            <h2 className="mb-1 text-sm font-semibold text-white">Contact</h2>
            <address className="not-italic text-white/70">
              {organisation.registeredOffice.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a href={`mailto:${organisation.email}`} className="text-white/70 hover:text-white">
              {organisation.email}
            </a>
            {organisation.phone && (
              <a href={`tel:${organisation.phone.replace(/\s/g, "")}`} className="text-white/70 hover:text-white">
                {organisation.phone}
              </a>
            )}
          </div>
        </div>

        <div className="container flex flex-col justify-between gap-3 border-t border-white/10 pb-8 pt-[18px] text-[13px] text-white/60 md:flex-row">
          <p>
            © 2025-{new Date().getFullYear()} {organisation.legalName}, a {organisation.type}. CIN {organisation.cin}.
          </p>
          <nav aria-label="Policies" className="flex flex-wrap gap-x-[18px] gap-y-2">
            {POLICY_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="underline underline-offset-4 hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
