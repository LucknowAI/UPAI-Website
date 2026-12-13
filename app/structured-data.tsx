import { organisation } from "@/content/organisation";

const BASE = "https://upailabs.org";

// Organisation details for search engines and AI tools (schema.org JSON-LD).
// Legal details come from content/organisation.ts so they stay in one place.
export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // NGO is a kind of Organization; naming both helps tools that only look for Organization.
        "@type": ["Organization", "NGO"],
        "@id": `${BASE}/#organization`,
        name: organisation.legalName,
        legalName: organisation.legalName,
        alternateName: ["UPAI Labs", "Uttar Pradesh AI Labs"],
        url: BASE,
        logo: `${BASE}/brand/upai-labs-foundation.png`,
        image: `${BASE}/team.jpg`,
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
        "@id": `${BASE}/#website`,
        url: BASE,
        name: "UPAI Labs",
        inLanguage: "en-IN",
        publisher: { "@id": `${BASE}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${BASE}/#webpage`,
        url: BASE,
        name: "UPAI Labs Foundation | AI talent and research in Uttar Pradesh",
        isPartOf: { "@id": `${BASE}/#website` },
        about: { "@id": `${BASE}/#organization` },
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
