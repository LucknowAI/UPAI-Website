import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import LegalPage, { EmailLink, Section } from "@/components/legal-page";

export const metadata: Metadata = pageMeta({
  title: "Cancellation and refunds | UPAI Labs",
  description:
    "When UPAI Labs Foundation refunds a donation and how to cancel monthly giving.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Cancellation and refunds" updated="14 December 2026">
      <p>
        Donations to UPAI Labs Foundation are voluntary and are not normally refunded. We do refund
        a payment in the cases below.
      </p>

      <Section title="When we refund">
        <ul className="list-disc pl-6 space-y-2">
          <li>You were charged twice for the same donation.</li>
          <li>A technical error charged a different amount from the one you chose.</li>
          <li>Someone made the payment without your permission.</li>
          <li>We cannot accept the money, for example because it came from outside India.</li>
        </ul>
      </Section>

      <Section title="How to ask for a refund">
        <p>
          Email <EmailLink /> within 7 days of the payment and include the Razorpay payment ID from
          your receipt. We reply within 3 working days. Approved refunds go back to the card, bank
          account or UPI ID you paid from, and usually reach you within 5 to 7 working days.
        </p>
      </Section>

      <Section title="Cancelling monthly giving">
        <p>
          You can stop a monthly gift at any time. Email us, use the link in your receipt, or cancel
          the UPI AutoPay mandate in your UPI app. Cancelling stops all future charges. Charges made
          before you cancel are not refunded, except in the cases listed above.
        </p>
      </Section>

      <Section title="Events">
        <p>
          Most of our community events are free. When an in-person event has a ticket, its page sets
          out the refund terms.
        </p>
      </Section>
    </LegalPage>
  );
}
