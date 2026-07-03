"use client";

import { motion } from "framer-motion";
import GlassCard from "../GlassCard";
import SectionHeader from "../SectionHeader";
import { Award, ShieldCheck, ExternalLink } from "lucide-react";

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  link: string;
}

const certificates: Certificate[] = [
  {
    title: "Next.js Professional Developer Certification",
    issuer: "Vercel Academy",
    date: "2024",
    credentialId: "NX-8392-LKA",
    link: "https://credential.vercel.com"
  },
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services (AWS)",
    date: "2023",
    credentialId: "AWS-ARCH-90812",
    link: "https://aws.amazon.com/verification"
  },
  {
    title: "Advanced React Security & Architecture",
    issuer: "TechEd Online",
    date: "2022",
    credentialId: "TE-REACT-SEC-39",
    link: "https://teched.org"
  },
  {
    title: "Frontend Engineering Specialist",
    issuer: "Meta (Coursera)",
    date: "2021",
    credentialId: "META-FRONTEND-902",
    link: "https://coursera.org"
  }
];

export default function Certificates() {
  return (
    <section id="certificates" className="w-full flex flex-col items-center py-32 relative overflow-hidden bg-[#030014]/30 border-t border-white/5">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-violet-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeader title="Certifications" subtitle="Verified Achievements" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {certificates.map((cert, idx) => (
            <GlassCard
              key={idx}
              delay={idx * 0.1}
              className="border-white/5 hover:border-violet-500/25 p-6 flex flex-col justify-between h-full group shadow-2xl"
            >
              <div>
                {/* Badge Icon */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-2xl bg-violet-500/10 border border-violet-500/25 text-violet-400 shadow-inner">
                    <Award className="h-6 w-6" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold text-emerald-450 bg-emerald-450/10 border border-emerald-450/20 px-2.5 py-1 rounded-full">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug group-hover:text-violet-300 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm font-extrabold text-cyan-450 mb-4">{cert.issuer}</p>
              </div>

              <div className="pt-5 border-t border-white/5 mt-5 flex flex-col gap-3">
                <div className="flex justify-between text-[11px] text-gray-500 font-mono font-bold">
                  <span>ID: {cert.credentialId}</span>
                  <span>{cert.date}</span>
                </div>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-gradient-to-r hover:from-violet-600 hover:to-fuchsia-600 hover:border-transparent text-xs sm:text-sm font-extrabold text-white transition-all duration-300 cursor-pointer shadow-md hover:shadow-violet-500/20 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Verify Credential
                  <ExternalLink className="h-4 w-4 text-cyan-400" />
                </a>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
