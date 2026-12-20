import { organisation } from "@/content/organisation";
import { SITE_URL } from "@/lib/site-pages";

// Organisation details for search engines and AI tools (schema.org JSON-LD).
// Legal details come from content/organisation.ts so they stay in one place.
export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // NGO is a kind of Organization; naming both helps tools that only look for Organization.
        "@type": ["Organization", "NGO"],
        "@id": `${SITE_URL}/#organization`,
        name: organisation.legalName,
        legalName: organisation.legalName,
        alternateName: ["UPAI Labs", "Uttar Pradesh AI Labs"],
        url: SITE_URL,
        logo: `${SITE_URL}/brand/upai-labs-foundation.png`,
        image: `${SITE_URL}/team.jpg`,
        description:
          "A Section 8 not-for-profit company building AI and technology talent, open source and research in Uttar Pradesh, city by city, starting with its Lucknow chapter: AI Community Lucknow and Lucknow AI Labs.",
        foundingDate: "2025-03-29",
        ...(organisation.cin && {
          identifier: { "@type": "PropertyValue", propertyID: "CIN", value: organisation.cin },
        }),
        address: {
          "@type": "PostalAddress",
          streetAddress: "Triveni Nagar",
          addressLocality: "Lucknow",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "general enquiries",
          email: organisation.email,
          ...(organisation.phone && { telephone: organisation.phone }),
        },
        areaServed: { "@type": "State", name: "Uttar Pradesh" },
        subOrganization: [
          { "@type": "Organization", name: "AI Community Lucknow", url: "https://aicommunity.lucknow.dev/" },
          { "@type": "Organization", name: "Lucknow AI Labs", url: "https://lucknowai.github.io/" },
        ],
        sameAs: [
          "https://lucknowai.github.io",
          "https://github.com/LucknowAI",
          "https://www.linkedin.com/company/lucknow-ai-labs/",
          "https://x.com/AILucknow",
          "https://www.youtube.com/@lucknowailabs",
          "https://www.commudle.com/communities/upai-labs",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "UPAI Labs",
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "UPAI Labs Foundation | AI talent and research in Uttar Pradesh",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
