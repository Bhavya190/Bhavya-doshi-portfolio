"use client";

import { motion } from "framer-motion";
import GlassCard from "../GlassCard";
import SectionHeader from "../SectionHeader";
import { Terminal, Shield, Cpu } from "lucide-react";

const stats = [
  { label: "Years Experience", value: "5+ Years", color: "from-violet-400 to-fuchsia-500" },
  { label: "Completed Projects", value: "50+", color: "from-cyan-400 to-blue-500" },
  { label: "Satisfied Clients", value: "30+", color: "from-emerald-400 to-teal-500" },
  { label: "Coffee Fuelled", value: "1.2k+ Cups", color: "from-amber-400 to-orange-500" },
];

const values = [
  {
    icon: <Terminal className="h-6 w-6 text-violet-400" />,
    title: "Clean & Maintainable Code",
    description: "Writing structural, readable, and highly documented code designed to scale easily.",
  },
  {
    icon: <Cpu className="h-6 w-6 text-cyan-400" />,
    title: "High Performance",
    description: "Optimizing bundle sizes, API endpoints, rendering speeds, and Core Web Vitals.",
  },
  {
    icon: <Shield className="h-6 w-6 text-emerald-400" />,
    title: "Security & Accessibility",
    description: "Building interfaces conforming strictly to modern web security rules and WCAG guidelines.",
  },
];

export default function About() {
  return (
    <section id="about" className="w-full flex flex-col items-center py-32 relative overflow-hidden">
      {/* Glow decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-900/5 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeader title="About Me" subtitle="My Philosophy" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* Bio text (Left) */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Designing scalable user experiences at the intersection of technology and art.
              </h3>
              <p className="text-gray-300 leading-loose text-base sm:text-lg">
                Hello! I'm Bhavya Doshi, a senior web developer with a strong focus on building highly interactive, accessible, and fast web products. Over the years, I've worked across different layers of the modern web ecosystem, specializing in React and Next.js, and integrating systems for enterprise solutions and creative agencies.
              </p>
              <p className="text-gray-300 leading-loose text-base sm:text-lg">
                My approach is anchored in software engineering excellence: I believe code should not only solve the problem at hand but be structured logically for the developers who will support it next. Outside of code, I love experimenting with animations, 3D graphics, and responsive layouts that look sleek on every device screen.
              </p>
            </motion.div>

            {/* Core Values Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              {values.map((val, idx) => (
                <GlassCard key={idx} delay={idx * 0.1} className="flex flex-col gap-4 !p-6 border-white/5 hover:border-violet-500/20">
                  <div className="p-3 rounded-2xl bg-white/5 w-fit border border-white/5 shadow-inner">
                    {val.icon}
                  </div>
                  <h4 className="font-extrabold text-sm sm:text-base text-white">{val.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">{val.description}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Stats Grid (Right) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 lg:pl-4">
            {stats.map((stat, idx) => (
              <GlassCard
                key={idx}
                delay={idx * 0.15}
                className="flex flex-col justify-center items-center text-center p-10 border-violet-500/10 group cursor-default"
              >
                <span className={`text-4xl sm:text-5xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-3 group-hover:scale-105 transition-transform duration-300`}>
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-bold tracking-wider text-gray-500 uppercase">
                  {stat.label}
                </span>
              </GlassCard>
            ))}

            {/* Quote GlassCard spanning 2 columns */}
            <GlassCard delay={0.4} className="col-span-2 !p-8 border-cyan-500/10">
              <p className="italic text-sm sm:text-base text-cyan-200 text-center leading-relaxed font-semibold">
                "The best code is invisible; it runs smoothly, feels instantaneous, and lets the user focus on the story rather than the screen."
              </p>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
