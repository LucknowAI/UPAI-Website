import Link from "next/link"
import { Zap, Github, Linkedin, MapPin, Phone, ArrowUpRight } from "lucide-react"
import { HexMark } from "@/components/ui/hex"
import { RiTwitterXLine, RiDiscordLine } from 'react-icons/ri';
import { organisation } from "@/content/organisation";

const POLICY_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/refund-policy", label: "Refunds" },
  { href: "/shipping-policy", label: "Shipping" },
];

export default function Footer() {
  return (
    <footer className="bg-black">
      {/* Lucknow's skyline in the two community colours, the same drawing the Lucknow AI Labs site uses. */}
      <div
        aria-hidden="true"
        className="mx-auto h-28 max-w-4xl opacity-90 md:h-44"
        style={{
          background: "linear-gradient(90deg, hsl(var(--secondary)), hsl(var(--primary)))",
          WebkitMask: "url(/lucknow-skyline.png) center bottom / contain no-repeat",
          mask: "url(/lucknow-skyline.png) center bottom / contain no-repeat",
        }}
      />
      <div className="container border-t border-white/10 pt-12 pb-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-6 w-6 text-secondary animate-pulse-slow" />
              <span className="text-xl font-bold">UPAI Labs</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Building AI talent, open source and research in Uttar Pradesh, starting with Lucknow.
            </p>
            <div className="flex gap-4">
              <Link href="https://github.com/LucknowAI" className="text-muted-foreground hover:text-secondary transition-colors" target="_blank"
              rel="noopener noreferrer">
                <Github size={30} />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="https://x.com/AILucknow" className="text-muted-foreground hover:text-secondary transition-colors" target="_blank"
              rel="noopener noreferrer">
                <RiTwitterXLine size={30} />
                <span className="sr-only">X</span>
              </Link>
              <Link href="https://www.linkedin.com/company/lucknow-ai-labs/" className="text-muted-foreground hover:text-secondary transition-colors" target="_blank"
              rel="noopener noreferrer">
                <Linkedin size={30} />
                <span className="sr-only">LinkedIn</span>
              </Link><Link href="https://discord.com/invite/QKw67PDZUm" className="text-muted-foreground hover:text-secondary transition-colors" target="_blank"
              rel="noopener noreferrer">
                <RiDiscordLine size={30} />
                <span className="sr-only">Discord</span>
              </Link>
            </div>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Our communities</h2>
            <ul className="space-y-2">
              <li>
                <a href="https://aicommunity.lucknow.dev/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-community transition-colors">
                  <HexMark tone="community" />
                  AI Community Lucknow
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://lucknowai.github.io/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-labs-light transition-colors">
                  <HexMark tone="labs" />
                  Lucknow AI Labs
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <h2 className="font-semibold mt-6 mb-3">Partner communities</h2>
            <ul className="space-y-2">
              <li>
                <a href="https://www.commudle.com/communities/gdg-lucknow" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-white transition-colors">
                  <HexMark tone="partner" />
                  GDG Lucknow
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="inline-flex items-center gap-1.5 text-muted-foreground">
                <HexMark tone="partner" />
                CIC Lucknow
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Quick links</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-secondary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-muted-foreground hover:text-secondary transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/research" className="text-muted-foreground hover:text-secondary transition-colors">
                  Research
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-muted-foreground hover:text-secondary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="text-muted-foreground hover:text-secondary transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-muted-foreground hover:text-secondary transition-colors">
                  Support us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Resources</h2>
            <ul className="space-y-2">
              <li>
                <Link href="https://lucknowai.github.io/resources/" className="text-muted-foreground hover:text-secondary transition-colors" target="_blank" rel="noopener noreferrer">
                  Learning resources
                </Link>
              </li>
              <li>
                <Link href="https://www.youtube.com/@lucknowailabs/videos" className="text-muted-foreground hover:text-secondary transition-colors" target="_blank" rel="noopener noreferrer">
                  Talks on YouTube
                </Link>
              </li>
              <li>
                <Link href="https://github.com/LucknowAI" className="text-muted-foreground hover:text-secondary transition-colors" target="_blank" rel="noopener noreferrer">
                  Open source on GitHub
                </Link>
              </li>
              <li>
                <Link href="https://lucknowai.github.io/code-of-conduct/" className="text-muted-foreground hover:text-secondary transition-colors" target="_blank" rel="noopener noreferrer">
                  Code of conduct
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Contact</h2>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 shrink-0 text-muted-foreground mt-0.5" />
                <address className="not-italic text-muted-foreground">
                  {organisation.registeredOffice.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              {organisation.phone && (
                <li className="flex items-start gap-2">
                  <Phone className="h-5 w-5 shrink-0 text-muted-foreground mt-0.5" />
                  <a
                    href={`tel:${organisation.phone.replace(/\s/g, "")}`}
                    className="text-muted-foreground hover:text-secondary transition-colors"
                  >
                    {organisation.phone}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-muted-foreground mt-0.5"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
                <a
                  href="mailto:hello@upailabs.org"
                  className="text-muted-foreground hover:text-secondary transition-colors"
                >
                  hello@upailabs.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between gap-6">
          <div className="text-sm text-muted-foreground space-y-1">
            <p>
              © 2025-{new Date().getFullYear()} {organisation.legalName}, a {organisation.type}.
            </p>
            <p>
              CIN {organisation.cin}. Registered office: {organisation.registeredOffice.join(", ")}.
            </p>
            {organisation.grievanceContact && (
              <p>
                Grievances: {organisation.grievanceContact},{" "}
                <a href={`mailto:${organisation.email}`} className="hover:text-secondary transition-colors">
                  {organisation.email}
                </a>
              </p>
            )}
          </div>
          <nav aria-label="Policies" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {POLICY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}

