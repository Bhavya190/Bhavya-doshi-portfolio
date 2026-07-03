"use client";

import { motion } from "framer-motion";
import GlassCard from "../GlassCard";
import SectionHeader from "../SectionHeader";
import { Layout, Server, Settings } from "lucide-react";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Front-End",
    icon: <Layout className="h-6.5 w-6.5 text-violet-400" />,
    skills: [
      { name: "React / React Native", level: 95 },
      { name: "Next.js (App Router)", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 85 },
    ]
  },
  {
    title: "Back-End & Databases",
    icon: <Server className="h-6.5 w-6.5 text-cyan-400" />,
    skills: [
      { name: "Node.js / Express", level: 85 },
      { name: "GraphQL / REST APIs", level: 90 },
      { name: "PostgreSQL / MongoDB", level: 80 },
      { name: "Firebase / Supabase", level: 85 },
      { name: "Next.js Server Actions", level: 90 },
    ]
  },
  {
    title: "DevOps & Tools",
    icon: <Settings className="h-6.5 w-6.5 text-emerald-400" />,
    skills: [
      { name: "Git / GitHub Actions", level: 90 },
      { name: "Docker", level: 75 },
      { name: "AWS (S3, EC2, CloudFront)", level: 80 },
      { name: "Vercel / Netlify", level: 95 },
      { name: "Linux / Shell Scripting", level: 80 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="w-full flex flex-col items-center py-32 relative overflow-hidden bg-[#030014]/10">
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-violet-600/5 rounded-full blur-[140px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-cyan-600/5 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeader title="My Skills" subtitle="My Technical Toolkit" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, catIdx) => (
            <GlassCard
              key={catIdx}
              delay={catIdx * 0.15}
              className="border-white/5 hover:border-violet-500/20 p-8 flex flex-col justify-between shadow-2xl"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-4 border-b border-white/5 pb-5 mb-8">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 shadow-inner">
                    {cat.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{cat.title}</h3>
                </div>

                {/* Skill List */}
                <div className="space-y-6">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-2.5">
                      <div className="flex justify-between text-xs sm:text-sm font-bold">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-cyan-400">{skill.level}%</span>
                      </div>
                      {/* Progress Bar Container */}
                      <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 shadow-inner">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.1 + sIdx * 0.05, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
