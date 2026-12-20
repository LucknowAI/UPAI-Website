import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import LegalPage, { EmailLink, Section } from "@/components/legal-page";

export const metadata: Metadata = pageMeta({
  title: "Privacy | UPAI Labs",
  description:
    "What UPAI Labs Foundation does with the details you share through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" updated="21 December 2026">
      <p>
        This page explains what UPAI Labs Foundation does with the details you share through
        upailabs.org.
      </p>

      <Section title="The contact form">
        <p>
          When you send a message, we receive your name, email address, the topic you chose and
          your message, by email at our team address. We use them only to reply to you. We do not
          add you to a mailing list and we do not share your details outside the UPAI Labs team.
        </p>
      </Section>

      <Section title="Donations">
        <p>
          Razorpay processes every payment. We receive your email address, phone number, the amount,
          the date and the payment ID, plus anything you choose to add: your name, PAN, postal
          address, and whether we may thank you by name. We never see or store your card or bank
          details.
        </p>
        <p>
          We use these details to send receipts, keep the accounts and tax records the law requires,
          check that we can accept your donation, and contact you about it. Only our directors and
          our accountant can see them. We share them with tax or other authorities only when the law
          requires it.
        </p>
        <p>
          We never publish donation amounts or contact details, and we thank donors by name only if
          they ask us to. We keep donation records for eight years, as the Companies Act requires for
          accounts, and then delete them.
        </p>
      </Section>

      <Section title="Cookies and tracking">
        <p>This website does not use cookies or analytics to track you.</p>
      </Section>

      <Section title="Other websites">
        <p>
          Payments go through Razorpay. Its payment button on the Support page loads from Razorpay
          when you open that page, so Razorpay receives the usual details of a web visit, such as
          your IP address and browser. Event registrations happen on Commudle, and some links lead
          to WhatsApp, Discord, GitHub and YouTube. Each of these has its own privacy policy.
        </p>
      </Section>

      <Section title="Your choices">
        <p>
          To see, correct or delete what you have shared with us, email <EmailLink />. We keep
          donation records for as long as the law requires, even if you ask us to delete them.
        </p>
      </Section>
    </LegalPage>
  );
}
