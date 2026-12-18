import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import LegalPage, { EmailLink, Section } from "@/components/legal-page";

export const metadata: Metadata = pageMeta({
  title: "Shipping and delivery | UPAI Labs",
  description:
    "UPAI Labs Foundation does not sell or ship physical goods.",
  path: "/shipping-policy",
});

export default function ShippingPolicyPage() {
  return (
    <LegalPage title="Shipping and delivery" updated="14 December 2026">
      <p>UPAI Labs Foundation does not sell or ship physical goods.</p>

      <Section title="Donations">
        <p>
          When you donate, Razorpay confirms the payment on screen, and a receipt reaches your email
          as soon as the payment succeeds.
        </p>
      </Section>

      <Section title="Events">
        <p>
          Most of our events are free. You register on Commudle, tickets for in-person events come by
          email, and nothing is shipped.
        </p>
      </Section>

      <Section title="Questions">
        <p>
          Write to <EmailLink />.
        </p>
      </Section>
    </LegalPage>
  );
}
