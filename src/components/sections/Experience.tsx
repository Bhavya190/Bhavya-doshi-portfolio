"use client";

import { motion } from "framer-motion";
import GlassCard from "../GlassCard";
import SectionHeader from "../SectionHeader";
import { Briefcase, Calendar } from "lucide-react";

interface Job {
  role: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
  skills: string[];
}

const experiences: Job[] = [
  {
    role: "Senior Front-End Engineer",
    company: "PixelCraft Solutions",
    duration: "2023 - Present",
    description: "Lead the frontend architecture development for high-performance SaaS solutions, ensuring speed, stability, and pixel-perfect aesthetics.",
    achievements: [
      "Boosted web app loading speeds by 42% by implementing advanced Next.js App Router mechanisms and server components.",
      "Mentored a team of 5 junior developers, improving deployment speed and establishing standard testing protocols.",
      "Designed and launched a custom design system with Tailwind CSS, reducing development time of new pages by 30%."
    ],
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GraphQL"]
  },
  {
    role: "Full-Stack Web Developer",
    company: "Synergy Digital Technologies",
    duration: "2021 - 2023",
    description: "Built scalable ecommerce and business applications using modern tech stacks, driving user engagement and business growth.",
    achievements: [
      "Successfully integrated Stripe subscriptions, reducing user checkout drop-offs by 15%.",
      "Redesigned databases and optimized SQL queries, reducing API response times by 300ms.",
      "Created fully responsive landing pages that processed 15,000+ monthly active visitors."
    ],
    skills: ["React", "Node.js", "Express", "PostgreSQL", "Docker", "Redux"]
  },
  {
    role: "Junior Web Developer",
    company: "Innovate Labs",
    duration: "2019 - 2021",
    description: "Collaborated on web application interfaces and custom dashboards for clients across various tech industries.",
    achievements: [
      "Built and styled 20+ responsive custom client websites using Tailwind and HTML/CSS templates.",
      "Assisted in migration from legacy jQuery apps to React, improving overall web performance."
    ],
    skills: ["JavaScript", "HTML5", "CSS3", "Git", "REST APIs", "jQuery"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="w-full flex flex-col items-center py-32 relative overflow-hidden bg-[#030014]/30">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-cyan-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeader title="Work Experience" subtitle="My Career Path" />

        <div className="relative border-l border-white/10 pl-8 sm:pl-12 ml-6 sm:ml-10 space-y-16 py-4">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Timeline dot */}
              <span className="absolute -left-[43px] sm:-left-[53px] top-2 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-[#030014] border-2 border-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-violet-400 animate-pulse" />
              </span>

              {/* Job Card */}
              <GlassCard className="border-violet-500/10 hover:border-violet-500/35 p-8 sm:p-10 shadow-2xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
                      <Briefcase className="h-5.5 w-5.5 text-violet-400" />
                      {exp.role}
                    </h3>
                    <p className="text-base font-bold text-cyan-400 mt-1">{exp.company}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-300 w-fit">
                    <Calendar className="h-4 w-4 text-cyan-400" />
                    {exp.duration}
                  </div>
                </div>

                <p className="text-base text-gray-300 leading-relaxed mb-6 font-medium">{exp.description}</p>

                {/* Achievements List */}
                <ul className="space-y-3.5 text-sm sm:text-base text-gray-300 mb-8 pl-1">
                  {exp.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="leading-relaxed flex items-start gap-2.5">
                      <span className="text-violet-500 mt-1.5 font-black">&bull;</span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                {/* Technical Skills Tag */}
                <div className="flex flex-wrap gap-2.5 border-t border-white/5 pt-6">
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3.5 py-1.5 rounded-xl bg-violet-500/10 border border-violet-500/25 text-xs sm:text-sm font-extrabold text-violet-300 shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
