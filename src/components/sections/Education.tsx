"use client";

import { motion } from "framer-motion";
import GlassCard from "../GlassCard";
import SectionHeader from "../SectionHeader";
import { GraduationCap, Calendar, Award } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  details: string;
  grade?: string;
  achievements: string[];
}

const educationList: EducationItem[] = [
  {
    degree: "Master of Science in Computer Science",
    institution: "Tech State University",
    duration: "2017 - 2019",
    details: "Focused on advanced software engineering, cloud computing, and interactive web technologies.",
    grade: "GPA: 3.9/4.0",
    achievements: [
      "Graduated with High Honors.",
      "Published a research paper on responsive UI rendering algorithms.",
      "Outstanding Graduate Assistant Award in web development lab."
    ]
  },
  {
    degree: "Bachelor of Technology in Information Technology",
    institution: "Apex Engineering Institute",
    duration: "2013 - 2017",
    details: "Completed coursework in computer systems design, database structures, web programming, and networking protocols.",
    grade: "CGPA: 8.9/10",
    achievements: [
      "Won 1st Place in the Annual Inter-College Hackathon.",
      "Core developer for the university's official student portal.",
      "Vice President of the Computer Science Club."
    ]
  }
];

export default function Education() {
  return (
    <section id="education" className="w-full flex flex-col items-center py-32 relative overflow-hidden bg-[#030014]/10">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-violet-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeader title="Education" subtitle="My Academic Background" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationList.map((edu, idx) => (
            <GlassCard
              key={idx}
              delay={idx * 0.15}
              className="border-violet-500/10 hover:border-violet-500/30 p-8 sm:p-10 flex flex-col justify-between h-full shadow-2xl"
            >
              <div>
                {/* Degree Info */}
                <div className="flex justify-between items-start gap-4 mb-6">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 text-violet-400 shadow-inner">
                    <GraduationCap className="h-6.5 w-6.5" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-400">
                    <Calendar className="h-4 w-4 text-cyan-400" />
                    {edu.duration}
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">
                  {edu.degree}
                </h3>
                <p className="text-sm sm:text-base font-extrabold text-cyan-400 mb-4">
                  {edu.institution}
                </p>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-6 font-medium">
                  {edu.details}
                </p>

                {/* Achievements List */}
                <ul className="space-y-2.5 mb-8">
                  {edu.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="text-xs sm:text-sm text-gray-350 flex items-start gap-3 leading-relaxed">
                      <span className="text-violet-400 mt-1 font-bold">✦</span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Grade / Badge */}
              {edu.grade && (
                <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs sm:text-sm font-semibold">
                  <span className="text-gray-500 font-bold uppercase tracking-wider">Academic Grade</span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 font-bold shadow-sm">
                    <Award className="h-4 w-4" />
                    {edu.grade}
                  </span>
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
