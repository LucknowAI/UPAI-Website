import Image from "next/image";
import Link from "next/link";
import { Github, ExternalLink } from "lucide-react";
import { projects, ALL_PROJECTS_URL } from "@/content/projects";
import { HexMark } from "@/components/ui/hex";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24 relative bg-black text-white">

      <div className="container relative z-10">
        <div className="mb-14">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">Built in the open</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/75">
            Everything our community builds is open source on{" "}
            <a href="https://github.com/LucknowAI" className="text-labs-light underline underline-offset-4 hover:text-white">
              GitHub
            </a>
            . Pick a project, read its README and open an issue or a pull request.
          </p>
          <p className="mt-3 flex items-center gap-2 text-white/60">
            <HexMark tone="labs" />
            Projects are built by members of Lucknow AI Labs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group flex flex-col rounded-2xl bg-[#111] border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-300 shadow-xl"
            >
              {project.image && (
                <div className="relative w-full h-48 overflow-hidden bg-[#1a1a1a]">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                </div>
              )}
              <div className="flex flex-col flex-1 p-6">
                <h2 className="text-xl font-bold text-white mb-3">{project.name}</h2>
                <p className="text-gray-400 text-sm leading-relaxed flex-1">{project.summary}</p>
                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
                  <Link
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-white hover:text-secondary transition-colors"
                    aria-label={`Code for ${project.name} on GitHub`}
                  >
                    <Github className="w-4 h-4" aria-hidden="true" /> Code
                  </Link>
                  {project.live && (
                    <Link
                      href={project.live.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-white hover:text-secondary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" /> {project.live.label}
                    </Link>
                  )}
                  <span className="ml-auto text-xs text-gray-400">Updated {project.updated}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-gray-400">
          Looking for earlier projects such as Lucknow LLM, UPAI RAG or the AI Career Toolkit?{" "}
          <a href={ALL_PROJECTS_URL} className="underline hover:text-white">
            See the full list
          </a>
          .
        </p>
      </div>
    </section>
  );
}
