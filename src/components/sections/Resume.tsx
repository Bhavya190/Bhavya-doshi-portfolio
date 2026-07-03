"use client";

import { motion } from "framer-motion";
import GlassCard from "../GlassCard";
import SectionHeader from "../SectionHeader";
import { Download, Eye, FileText, CheckCircle2 } from "lucide-react";

export default function Resume() {
  const highlights = [
    "5+ years of software design & engineering experience.",
    "Proven track record of optimizing Next.js & React setups.",
    "Comprehensive skills in REST, GraphQL, PostgreSQL & MongoDB.",
    "Expertise in crafting clean, accessible & fully responsive frontends."
  ];

  return (
    <section id="resume" className="w-full flex flex-col items-center py-32 relative overflow-hidden bg-[#030014]/50 border-t border-white/5">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeader title="Resume" subtitle="Curriculum Vitae" />

        <GlassCard className="border-violet-500/10 hover:border-violet-500/35 p-10 sm:p-14 relative shadow-2xl">
          {/* Subtle Document graphic watermark in background */}
          <div className="absolute right-12 top-16 opacity-5 hidden md:block select-none pointer-events-none">
            <FileText className="h-72 w-72 text-white" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center relative z-10">
            {/* Highlights (Left) */}
            <div className="md:col-span-7 space-y-6">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                Looking for a Senior Developer who delivers?
              </h3>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed font-medium">
                My complete professional CV highlights my technical skills, commercial projects, educational background, and achievements. Feel free to view or download a printable PDF copy.
              </p>

              <div className="space-y-4 pt-3">
                <h4 className="text-xs sm:text-sm font-black text-cyan-400 uppercase tracking-widest mb-4">CV Highlights</h4>
                {highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm sm:text-base text-gray-300 font-medium">
                    <CheckCircle2 className="h-5.5 w-5.5 text-violet-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons (Right) */}
            <div className="md:col-span-5 flex flex-col gap-4 md:pl-4">
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col justify-center items-center text-center shadow-inner">
                <div className="relative mb-6">
                  <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-xl animate-pulse" />
                  <FileText className="h-16 w-16 text-violet-450 relative z-10 animate-float" />
                </div>
                <span className="text-sm text-gray-400 font-bold mb-2">PDF Document</span>
                <span className="text-xs text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/20 font-extrabold mb-6">
                  ~180 KB
                </span>
                
                {/* View Button */}
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-violet-500/20 hover:shadow-violet-500/40 hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <Eye className="h-5 w-5" />
                  View Resume
                </a>

                {/* Download Button */}
                <a
                  href="/resume.pdf"
                  download="Bhavya_Doshi_Resume.pdf"
                  className="mt-3 w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-white hover:border-violet-500/35 font-extrabold text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <Download className="h-5 w-5" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
