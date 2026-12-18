import Navbar from "@/components/navbar";
import ProjectsSection from "@/components/sections/projects-section";
import Footer from "@/components/footer";
import { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import { projects } from "@/content/projects";

// The project list as schema.org data, for search engines and AI tools.
const projectsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "UPAI Labs open-source projects",
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "SoftwareSourceCode",
      name: p.name,
      description: p.summary,
      codeRepository: p.repo,
      ...(p.live && { url: p.live.href }),
      author: { "@type": "Organization", name: "Lucknow AI Labs", url: "https://lucknowai.github.io/" },
    },
  })),
};

export const metadata: Metadata = pageMeta({
  title: "Projects | UPAI Labs",
  description:
    "Open-source projects built by the UPAI Labs and Lucknow AI Labs community, including NAWAB AI, Loki LLM and the Awadhi language project.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
      />
      <Navbar />
      <main className="flex-1 pt-20">
        <div className="space-y-12 md:space-y-16 pb-16">
          <ProjectsSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
