import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type CtaAction = { label: string; href: string; style: "gold" | "outline" };

const STYLE: Record<CtaAction["style"], string> = {
  gold: "bg-community text-black hover:bg-white px-7 py-3.5",
  outline: "border border-[#555] text-white hover:border-white/70 px-7 py-3.5",
};

// The closing call to action at the bottom of a page: one gold-tinted band.
export default function CtaSection({
  id,
  heading,
  subline,
  actions,
}: {
  id: string;
  heading: string;
  subline?: string;
  actions: CtaAction[];
}) {
  return (
    <section aria-labelledby={id}>
      <div className="container pb-20 pt-6 md:pb-[88px]">
        <div className="flex flex-col gap-7 rounded-[20px] border border-community/35 bg-community/[0.07] p-7 md:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[640px]">
            <h2 id={id} className="text-3xl font-bold tracking-tight text-white md:text-[36px] md:leading-tight">
              {heading}
            </h2>
            {subline && <p className="mt-3 text-[17px] leading-relaxed text-white/75">{subline}</p>}
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            {actions.map((action) => {
              const external = action.href.startsWith("http") || action.href.startsWith("mailto:");
              const className = `inline-flex items-center gap-1 rounded-full font-semibold transition-colors ${STYLE[action.style]}`;
              return external ? (
                <a key={action.label} href={action.href} target="_blank" rel="noopener noreferrer" className={className}>
                  {action.label}
                  {action.href.startsWith("http") && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                </a>
              ) : (
                <Link key={action.label} href={action.href} className={className}>
                  {action.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
