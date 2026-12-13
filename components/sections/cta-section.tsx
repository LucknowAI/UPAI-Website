import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type CtaAction = { label: string; href: string; style: "primary" | "outline" | "community" };

const STYLE: Record<CtaAction["style"], string> = {
  primary: "bg-white text-black hover:bg-white/90 px-7 py-3.5",
  outline: "border border-[#555] text-white hover:border-white/70 px-7 py-3.5",
  community: "border border-community text-community hover:bg-community hover:text-black px-7 py-3.5",
};

// The closing call to action at the bottom of a page.
export default function CtaSection({ id, heading, actions }: { id: string; heading: string; actions: CtaAction[] }) {
  return (
    <section aria-labelledby={id} className="border-t border-white/10">
      <div className="container pb-20 pt-16 md:pb-[88px] md:pt-[72px]">
        <h2 id={id} className="max-w-[720px] text-3xl font-bold tracking-tight text-white md:text-[40px] md:leading-tight">
          {heading}
        </h2>
        <div className="mt-7 flex flex-wrap gap-3">
          {actions.map((action) => {
            const external = action.href.startsWith("http");
            const className = `inline-flex items-center gap-1 rounded-full font-semibold transition-colors ${STYLE[action.style]}`;
            return external ? (
              <a key={action.label} href={action.href} target="_blank" rel="noopener noreferrer" className={className}>
                {action.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <Link key={action.label} href={action.href} className={className}>
                {action.label}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
