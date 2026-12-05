import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 relative">
      <div className="container relative">
        {/* About AI Button - Centered */}
        <div className="flex justify-center mb-8">
          <div className="px-6 py-2 bg-[#111] border border-white/10 rounded-full shadow-lg">
            <p className="text-xl font-medium text-white"><span className="mr-2">•</span>About UPAI Labs</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Main Heading - Centered on mobile */}
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-gray-500">Building the AI ecosystem</span>
                <br />
                <span className="text-white">of Tier-2 India</span>
              </h1>
            </div>

            {/* Content Sections - Centered on mobile */}
            <div className="space-y-4 max-w-xl">
              <p className="text-gray-400 text-base leading-relaxed">
                UPAI Labs Foundation is a Section 8 not-for-profit company that builds AI ecosystems in India's Tier-2 cities, starting with Uttar Pradesh. Its founders saw first-hand how little mentorship and research culture exists outside the metros, and started UPAI Labs to open up AI education, open-source research and collaboration to everyone.
              </p>
              <p className="text-gray-400 text-base leading-relaxed">
                The Lucknow chapter, Lucknow AI Labs, is the organisation's founding chapter and flagship community. It operates as the nucleus of Lucknow's growing AI ecosystem, running workshops, hackathons, research collaborations, and mentorship programmes that serve students, professionals, entrepreneurs, and researchers across Uttar Pradesh.
              </p>
            </div>
          </div>

          {/* Gallery Section - Centered */}
          <div className="grid grid-cols-1 gap-4 max-w-md mx-auto">
            <div className="grid grid-cols-2 gap-4">
              {/* First image */}
              <div className="rounded-xl overflow-hidden h-40">
                <Image 
                  src="/event.jpg" 
                  alt="A UPAI Labs community meetup" 
                  width={200} 
                  height={160}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Talks on YouTube */}
              <Link
                href="https://www.youtube.com/@lucknowailabs/videos"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl h-40 border border-white/10 bg-white/[0.03] p-5 flex flex-col justify-between hover:border-white/30 transition-colors"
              >
                <Play className="h-6 w-6 text-secondary" />
                <span>
                  <span className="block font-semibold text-white">Talks and sessions</span>
                  <span className="block text-sm text-gray-300">Watch on YouTube</span>
                </span>
              </Link>
            </div>
            
            {/* Team image */}
            <div className="relative rounded-xl overflow-hidden h-48">
              <Image 
                src="/team.jpg" 
                alt="The UPAI Labs team" 
                width={400} 
                height={192}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mission and Vision Interactive Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mt-16 md:mt-24">
          <div className="group relative p-px rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-white/30 transition-colors duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl"></div>
            <div className="relative h-full bg-[#111] p-8 md:p-10 rounded-2xl border border-white/5 backdrop-blur-sm overflow-hidden flex flex-col justify-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:via-white/60 transition-all duration-500"></div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors duration-300">
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
                </span>
                Our Mission
              </h2>
              <p className="text-gray-400 text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                To advance AI literacy, open-source research and deep-tech collaboration through community workshops, hackathons, mentorship and internship programmes and ecosystem partnerships, starting in Lucknow and growing city by city across Uttar Pradesh.
              </p>
            </div>
          </div>

          <div className="group relative p-px rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-white/30 transition-colors duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl"></div>
            <div className="relative h-full bg-[#111] p-8 md:p-10 rounded-2xl border border-white/5 backdrop-blur-sm overflow-hidden flex flex-col justify-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:via-white/60 transition-all duration-500"></div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors duration-300">
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h4l3-9 5 18 3-9h5"></path></svg>
                </span>
                Our Vision
              </h2>
              <p className="text-gray-400 text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                A self-sustaining AI ecosystem in every high-potential Tier-2 city of India, where students get mentorship, professionals collaborate on cutting-edge research, and entrepreneurs build AI-powered solutions without needing to relocate to a metro.
              </p>
            </div>
          </div>
        </div>

        {/* Foundation facts */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">The organisation</h2>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 text-sm">
              <div>
                <dt className="text-gray-500">Legal name</dt>
                <dd className="text-white">UPAI Labs Foundation</dd>
              </div>
              <div>
                <dt className="text-gray-500">Type</dt>
                <dd className="text-white">Section 8 not-for-profit company (Companies Act, 2013)</dd>
              </div>
              <div>
                <dt className="text-gray-500">Incorporated</dt>
                <dd className="text-white">March 2025, Registrar of Companies, Kanpur</dd>
              </div>
              <div>
                <dt className="text-gray-500">Based in</dt>
                <dd className="text-white">Lucknow, Uttar Pradesh</dd>
              </div>
              <div>
                <dt className="text-gray-500">Directors</dt>
                <dd className="text-white">Prashant Kumar Shukla, Ankit Kumar Pal, Abhishek Sahu</dd>
              </div>
              <div>
                <dt className="text-gray-500">Chapters</dt>
                <dd className="text-white">
                  Lucknow AI Labs (Chapter 1,{" "}
                  <a href="https://lucknowai.github.io" className="underline hover:text-secondary">lucknowai.github.io</a>)
                </dd>
              </div>
            </dl>
          </div>
        </div>

      </div>
    </section>
  );
}

