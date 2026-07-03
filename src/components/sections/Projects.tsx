"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "../GlassCard";
import SectionHeader from "../SectionHeader";
import { ExternalLink, Globe } from "lucide-react";
import { GithubIcon as Github } from "@/components/BrandIcons";

interface Project {
  title: string;
  category: "Next.js" | "Full Stack" | "UI/UX";
  description: string;
  tags: string[];
  github: string;
  demo: string;
  mockupBg: string;
  mockupElement: React.ReactNode;
}

const projects: Project[] = [
  {
    title: "NeuroFlow AI Dashboard",
    category: "Next.js",
    description: "An interactive, glassmorphic analytics control panel showing real-time ML model performance metrics and API call logs.",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "Recharts", "Framer Motion"],
    github: "https://github.com",
    demo: "https://demo.com",
    mockupBg: "from-violet-950/60 via-slate-900/60 to-indigo-950/60",
    mockupElement: (
      <div className="w-full h-full flex flex-col justify-between p-5 font-mono text-[10px] text-gray-400 select-none">
        <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
          <span>📊 model_accuracy.py</span>
          <span className="text-emerald-400 font-bold">98.4%</span>
        </div>
        <div className="flex gap-1.5 items-end h-24 my-2">
          <div className="w-3/12 h-[40%] bg-violet-500/40 rounded-sm" />
          <div className="w-3/12 h-[60%] bg-fuchsia-500/40 rounded-sm" />
          <div className="w-3/12 h-[90%] bg-cyan-500/40 rounded-sm animate-pulse" />
          <div className="w-3/12 h-[75%] bg-blue-500/40 rounded-sm" />
        </div>
        <div className="text-[9px] text-gray-500 border-t border-white/5 pt-2">
          $ python eval.py --epochs 100 --gpu
        </div>
      </div>
    ),
  },
  {
    title: "Apex E-Commerce Hub",
    category: "Full Stack",
    description: "A fast, headless online shopping experience with Stripe payments, dynamic checkout flows, and a complete admin CMS.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Stripe API", "Tailwind"],
    github: "https://github.com",
    demo: "https://demo.com",
    mockupBg: "from-cyan-950/60 via-slate-900/60 to-blue-950/60",
    mockupElement: (
      <div className="w-full h-full flex flex-col justify-between p-5 select-none">
        <div className="flex items-center gap-2 mb-2 border-b border-white/5 pb-2.5">
          <Globe className="h-3.5 w-3.5 text-cyan-400" />
          <span className="text-[11px] text-gray-300 font-bold">apex-store.com</span>
        </div>
        <div className="grid grid-cols-2 gap-3 my-auto">
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 flex flex-col gap-1.5">
            <div className="h-10 bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 rounded" />
            <span className="text-[9px] font-bold text-white leading-none">Wireless Pods</span>
            <span className="text-[8px] text-cyan-450">$129.99</span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 flex flex-col gap-1.5">
            <div className="h-10 bg-gradient-to-tr from-violet-500/20 to-pink-500/20 rounded" />
            <span className="text-[9px] font-bold text-white leading-none">Smart Watch</span>
            <span className="text-[8px] text-violet-450">$249.00</span>
          </div>
        </div>
        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden mt-3">
          <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 w-[70%]" />
        </div>
      </div>
    ),
  },
  {
    title: "Nova Portfolio Concept",
    category: "UI/UX",
    description: "A design system proposal for a creative media studio, emphasizing fluid layouts, typography, and dark-theme grids.",
    tags: ["Figma", "Web Design", "Aesthetics", "Styleguides", "Layouts"],
    github: "https://github.com",
    demo: "https://demo.com",
    mockupBg: "from-pink-950/60 via-slate-950/60 to-violet-950/60",
    mockupElement: (
      <div className="w-full h-full flex flex-col justify-center items-center p-5 text-center select-none gap-3">
        <span className="text-3xl font-black tracking-widest bg-gradient-to-r from-pink-400 to-fuchsia-500 bg-clip-text text-transparent">
          NOVA
        </span>
        <span className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">
          Digital Studio Concept
        </span>
        <div className="flex gap-2 mt-2">
          <span className="h-2 w-10 rounded-full bg-pink-500/50" />
          <span className="h-2 w-10 rounded-full bg-white/10" />
          <span className="h-2 w-10 rounded-full bg-white/10" />
        </div>
      </div>
    ),
  },
  {
    title: "CryptoTracker Live App",
    category: "Full Stack",
    description: "A live market monitoring app tracking global crypto assets, price histories, and wallet value computations using WebSockets.",
    tags: ["React.js", "Tailwind CSS", "CoinGecko API", "WebSockets", "Chart.js"],
    github: "https://github.com",
    demo: "https://demo.com",
    mockupBg: "from-emerald-950/60 via-slate-950/60 to-teal-950/60",
    mockupElement: (
      <div className="w-full h-full flex flex-col justify-between p-5 font-mono text-[10px] text-gray-300 select-none">
        <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
          <span>⚡ Live Coin Rates</span>
          <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[9px] font-bold">Active</span>
        </div>
        <div className="space-y-2.5 my-auto">
          <div className="flex justify-between items-center text-[9px]">
            <span className="text-white">BTC / USD</span>
            <span className="text-emerald-400 font-bold">+3.42%</span>
          </div>
          <div className="flex justify-between items-center text-[9px]">
            <span className="text-white">ETH / USD</span>
            <span className="text-emerald-400 font-bold">+1.85%</span>
          </div>
          <div className="flex justify-between items-center text-[9px]">
            <span className="text-white">SOL / USD</span>
            <span className="text-rose-500 font-bold">-0.92%</span>
          </div>
        </div>
        <div className="text-[8px] text-gray-500">Updated: Just now</div>
      </div>
    ),
  }
];

export default function Projects() {
  const [filter, setFilter] = useState<"All" | "Next.js" | "Full Stack" | "UI/UX">("All");

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="w-full flex flex-col items-center py-32 relative overflow-hidden bg-[#030014]/50 border-y border-white/5">
      {/* Glow decorations */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-violet-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeader title="Projects" subtitle="My Creative Works" />

        {/* Filter buttons */}
        <div className="flex justify-center items-center gap-3 mb-16 flex-wrap">
          {(["All", "Next.js", "Full Stack", "UI/UX"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl border transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-transparent shadow-xl shadow-violet-500/20 scale-[1.02]"
                  : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Container */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.93 }}
                transition={{ duration: 0.45 }}
                key={proj.title}
                className="h-full"
              >
                <GlassCard className="h-full flex flex-col border-white/5 hover:border-violet-500/25 p-6 group shadow-2xl">
                  {/* Styled CSS Mockup representation */}
                  <div className={`w-full h-48 sm:h-52 rounded-2xl mb-6 bg-gradient-to-tr ${proj.mockupBg} border border-white/10 overflow-hidden relative`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(139,92,246,0.2),transparent)] pointer-events-none" />
                    <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-out">
                      {proj.mockupElement}
                    </div>
                  </div>

                  {/* Project Meta */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-xs font-black text-cyan-400 uppercase tracking-widest">
                      {proj.category}
                    </span>
                    <div className="flex gap-2">
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-violet-500/35 hover:bg-violet-500/10 transition-all"
                        title="View Source"
                      >
                        <Github className="h-4.5 w-4.5" />
                      </a>
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-violet-500/35 hover:bg-violet-500/10 transition-all"
                        title="View Live Demo"
                      >
                        <ExternalLink className="h-4.5 w-4.5" />
                      </a>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">{proj.title}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed mb-8 flex-grow font-medium">
                    {proj.description}
                  </p>

                  {/* Tech stack Tags */}
                  <div className="flex flex-wrap gap-2 border-t border-white/5 pt-5 mt-auto">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg bg-white/5 text-xs font-bold text-gray-400 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
