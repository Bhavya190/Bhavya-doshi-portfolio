"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, Mail, FileText } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/BrandIcons";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 15,
      },
    },
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-40 md:pt-48 pb-24 relative overflow-hidden"
    >
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/6 left-1/12 w-80 md:w-[500px] h-80 md:h-[500px] bg-violet-600/10 rounded-full blur-[120px] animate-pulse-slow -z-10" />
      <div className="absolute bottom-1/6 right-1/12 w-80 md:w-[500px] h-80 md:h-[500px] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse-slower -z-10" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.01)_0%,rgba(3,0,20,0.9)_85%)] bg-cover -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          {/* Hero Content (Left) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
          >
            {/* Tag Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-cyan-400 mb-2 shadow-inner"
            >
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
              Available for Freelance & Full-time Roles
            </motion.div>

            {/* Main Title */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-none"
            >
              Hi, I'm <span className="text-gradient-primary">Bhavya Doshi</span>
            </motion.h1>

            {/* Dynamic Role Subtitle */}
            <motion.h2
              variants={itemVariants}
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-300"
            >
              Senior Website Developer &{" "}
              <span className="text-gradient-secondary">Next.js Expert</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed font-medium"
            >
              I build immersive, high-performance web applications using cutting-edge technologies. 
              Specializing in Next.js, responsive Tailwind CSS styling, and butter-smooth Framer Motion animations.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4"
            >
              <button
                onClick={() => scrollToSection("projects")}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-extrabold text-sm shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 cursor-pointer"
              >
                View My Projects
                <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-extrabold text-sm hover:border-violet-500/30 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 cursor-pointer"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Social Channels */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-violet-500/40 hover:bg-violet-500/10 transition-all duration-300"
              >
                <Github className="h-5.5 w-5.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-violet-500/40 hover:bg-violet-500/10 transition-all duration-300"
              >
                <Linkedin className="h-5.5 w-5.5" />
              </a>
              <a
                href="mailto:contact@bhavyadoshi.com"
                className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-violet-500/40 hover:bg-violet-500/10 transition-all duration-300"
              >
                <Mail className="h-5.5 w-5.5" />
              </a>
              <button
                onClick={() => scrollToSection("resume")}
                className="h-12 px-5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 text-xs font-bold text-gray-400 hover:text-white hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-300 cursor-pointer"
              >
                <FileText className="h-4.5 w-4.5" />
                Resume
              </button>
            </motion.div>
          </motion.div>

          {/* Graphic Section (Right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            <div className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] lg:w-[460px] lg:h-[460px] flex items-center justify-center">
              {/* Outer spin orbit */}
              <div className="absolute inset-0 rounded-full border border-dashed border-violet-500/35 animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-6 rounded-full border border-violet-500/10" />

              {/* Inner floating interactive card */}
              <motion.div
                animate={{
                  y: [0, -18, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-12 rounded-3xl glass-panel p-7 flex flex-col justify-between border-violet-500/25 shadow-[0_0_60px_-15px_rgba(139,92,246,0.35)] select-none"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-500" />
                    <span className="h-3 w-3 rounded-full bg-amber-500" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[11px] text-gray-500 font-mono">BhavyaDoshi.tsx</span>
                </div>

                <div className="my-auto font-mono text-xs sm:text-sm text-gray-300 leading-relaxed py-4">
                  <p><span className="text-pink-400">const</span> developer = &#123;</p>
                  <p className="pl-4">name: <span className="text-emerald-300">"Bhavya Doshi"</span>,</p>
                  <p className="pl-4">role: <span className="text-cyan-300">"Senior Developer"</span>,</p>
                  <p className="pl-4">skills: [<span className="text-amber-300">"React"</span>, <span className="text-amber-300">"Next.js"</span>],</p>
                  <p className="pl-4">coffeeLover: <span className="text-violet-400">true</span></p>
                  <p>&#125;;</p>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <div className="flex gap-1.5">
                    <span className="text-sm text-violet-400 font-bold">&lt;/&gt;</span>
                    <span className="text-[11px] text-gray-400 font-bold">Ready to Code</span>
                  </div>
                  <span className="text-[10px] text-cyan-400 font-bold px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20">
                    Active
                  </span>
                </div>
              </motion.div>

              {/* Floating mini status badge 1 */}
              <motion.div
                animate={{
                  y: [0, 10, 0],
                  x: [0, 6, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute top-4 -right-2 glass-panel border-cyan-500/20 px-5 py-3 rounded-2xl flex items-center gap-3 shadow-xl"
              >
                <div className="h-7 w-7 rounded-lg bg-cyan-400/10 flex items-center justify-center text-sm font-bold text-cyan-400">
                  N
                </div>
                <div>
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider font-bold">Framework</p>
                  <p className="text-xs font-bold text-white">Next.js 15+</p>
                </div>
              </motion.div>

              {/* Floating mini status badge 2 */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  x: [0, -6, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                }}
                className="absolute -bottom-2 -left-2 glass-panel border-fuchsia-500/20 px-5 py-3 rounded-2xl flex items-center gap-3 shadow-xl"
              >
                <div className="h-7 w-7 rounded-lg bg-fuchsia-400/10 flex items-center justify-center text-sm font-bold text-fuchsia-400">
                  ⚡
                </div>
                <div>
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider font-bold">Speed</p>
                  <p className="text-xs font-bold text-white">60fps Animations</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
