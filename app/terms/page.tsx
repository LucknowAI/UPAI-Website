import Link from "next/link";
import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import LegalPage, { EmailLink, Section, WhoWeAre } from "@/components/legal-page";

export const metadata: Metadata = pageMeta({
  title: "Terms of use | UPAI Labs",
  description:
    "Terms for using upailabs.org and for donating to UPAI Labs Foundation.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="5 December 2026">
      <p>These terms cover upailabs.org and any donation you make to UPAI Labs Foundation.</p>
      <WhoWeAre />

      <Section title="Using this website">
        <p>
          The content here is general information about our work. We keep it accurate as best we
          can, but it can change without notice. Links to other websites, such as Commudle, GitHub
          and YouTube, are there for convenience. We do not control those sites.
        </p>
      </Section>

      <Section title="Donations">
        <p>
          Donations are voluntary, and you receive no goods or services in return. Amounts are in
          Indian rupees. Payments are processed by Razorpay, so we never see or store your card or
          bank details. You get a receipt by email once the payment succeeds.
        </p>
      </Section>

      <Section title="Who can donate">
        <p>
          We are not registered under the Foreign Contribution (Regulation) Act, 2010, so we can
          only accept donations from Indian citizens. Indian citizens living abroad can give from
          their own savings through Indian banking channels. We cannot accept money from foreign
          nationals, OCI or PIO card holders, or organisations outside India, and we return any such
          payment in full.
        </p>
      </Section>

      <Section title="Tax">
        <p>
          Our application for approval under section 80G is pending. Until it is approved,
          donations to UPAI Labs Foundation do not qualify for a tax deduction. We will update this
          page when that changes.
        </p>
      </Section>

      <Section title="How we use donations">
        <p>
          Donations pay for our not-for-profit work: community events, open-source projects,
          research and mentorship in Uttar Pradesh. We decide how general donations are spent. If
          you want your gift to fund a particular programme, agree it with us in writing first.
        </p>
      </Section>

      <Section title="Monthly giving">
        <p>
          A monthly gift lets us, through Razorpay, charge the amount you chose once a month until
          you cancel or the pledge ends. You can cancel at any time, as our{" "}
          <Link href="/refund-policy" className="underline hover:text-white">
            cancellation and refund policy
          </Link>{" "}
          explains.
        </p>
      </Section>

      <Section title="Liability">
        <p>
          We provide this website as it is. As far as the law allows, we are not liable for any
          loss that comes from using it.
        </p>
      </Section>

      <Section title="Law and courts">
        <p>These terms are governed by the laws of India. Courts in Lucknow have jurisdiction.</p>
      </Section>

      <Section title="Changes and questions">
        <p>
          We may update these terms. The date at the top shows the current version. Questions go to{" "}
          <EmailLink />.
        </p>
      </Section>
    </LegalPage>
  );
}
