import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { hasType, pastEvents } from "@/lib/events";
import { HexMark } from "@/components/ui/hex";

const researchProjects = [
  {
    title: "Awadhi language project",
    description:
      "Awadhi is the mother tongue of about 3.85 million people in India (Census 2011), but it has very little data or software. We are collecting Awadhi text and speech and building speech-to-text for the language. If you speak Awadhi, you can help by recording sentences on the project website.",
    image: "/Project_Awadhi.jpg",
    link: "https://awadhi-language.vercel.app/",
    status: "Ongoing",
  },
  {
    title: "Sign Language Translator",
    description:
      "AI for real-time sign language translation, with a survey of recent research. There have been no commits since March 2025, and contributors who want to pick it up are welcome.",
    image: "/AI_Sign_Language.jpg",
    link: "https://github.com/LucknowAI/Sign_Language_Translator",
    status: "Paused",
  },
];

const areas = [
  "Low-resource Indian languages, starting with Awadhi",
  "Document and image understanding for Indian contexts",
  "Applied AI agents, such as NAWAB AI",
];

export default function ResearchSection() {
  const paperSessions = pastEvents().filter((e) => hasType(e, "paper-reading")).length;

  return (
    <section id="research" className="py-16 md:py-24 relative bg-black text-white">

      <div className="container relative z-10">
        <div className="mb-14">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">Our research</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/75">
            We want Uttar Pradesh to produce AI research, not only use it. That starts with reading
            papers together and grows into our own work on problems that matter here.
          </p>
          <p className="mt-3 flex items-center gap-2 text-white/60">
            <HexMark tone="labs" />
            Research happens at Lucknow AI Labs.
          </p>
        </div>

        <div className="flex flex-wrap gap-8 md:gap-12">
          {researchProjects.map((project) => (
            <div
              key={project.title}
              className="group relative flex flex-col w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-2rem)] rounded-2xl bg-[#111] border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-300 shadow-xl"
            >
              <div className="relative w-full h-64 overflow-hidden bg-[#1a1a1a]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 right-4 z-20">
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full border backdrop-blur-sm shadow-sm uppercase tracking-wider ${
                      project.status === "Ongoing"
                        ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                        : "bg-amber-500/20 text-amber-300 border-amber-500/30"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>
              <div className="flex flex-col flex-1 p-6 md:p-8 relative z-20">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-m-3 inline-flex h-11 w-11 items-center justify-center text-gray-400 hover:text-white transition-colors"
                    aria-label={`Open ${project.title}`}
                  >
                    <ExternalLink className="w-5 h-5" />
                  </Link>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed tracking-wide flex-1">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#111] border border-white/10 p-6">
            <h2 className="text-xl font-bold mb-3">Paper reading</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Members read a recent machine learning paper and discuss it together. We have held{" "}
              <span className="text-white font-semibold">{paperSessions}</span> paper reading
              sessions since October 2024, most of them with AI Community Lucknow.
            </p>
          </div>
          <div className="rounded-2xl bg-[#111] border border-white/10 p-6">
            <h2 className="text-xl font-bold mb-3">Areas we work on</h2>
            <ul className="text-gray-400 text-sm leading-relaxed list-disc pl-5 space-y-1">
              {areas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-[#111] border border-white/10 p-6">
            <h2 className="text-xl font-bold mb-3">Towards our first publication</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              We are working towards our first research paper. It will be listed here once it is
              published.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">
            Want to present a paper, join the Awadhi work or lead a research project with us?
          </p>
          <Link
            href="/contact_us?topic=research"
            className="inline-block px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors"
          >
            Get in touch about research
          </Link>
        </div>
      </div>
    </section>
  );
}
