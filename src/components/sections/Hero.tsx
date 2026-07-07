"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, Variants, LayoutGroup, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import RotatingCircle from "@/components/RotatingCircle";

interface HeroProps {
  onIntroComplete?: () => void;
}

export default function Hero({ onIntroComplete }: HeroProps) {
  const [showOverlay, setShowOverlay] = useState(true);
  const [startContentAnimation, setStartContentAnimation] = useState(false);


  // Mouse Glow Spotlight logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [glowOpacity, setGlowOpacity] = useState(0);
  const glowTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const springConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    mouseX.set(x);
    mouseY.set(y);
    setGlowOpacity(0.35); // increased to 35% opacity red glow shade

    if (glowTimeoutRef.current) {
      clearTimeout(glowTimeoutRef.current);
    }
    glowTimeoutRef.current = setTimeout(() => {
      setGlowOpacity(0);
    }, 1000);
  };

  const handleMouseLeave = () => {
    setGlowOpacity(0);
    if (glowTimeoutRef.current) {
      clearTimeout(glowTimeoutRef.current);
    }
  };

  // Trigger content animation after the color wash finishes (1.9 seconds total)
  useEffect(() => {
    const timer = setTimeout(() => {
      setStartContentAnimation(true);
    }, 1900); // 0.4s pop-in + 0.5s pause + 1.0s scale = 1.9s
    
    return () => clearTimeout(timer);
  }, []);



  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // premium easeOut
      },
    },
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <LayoutGroup id="hero-layout-group">
      <section
        id="hero"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full min-h-screen bg-gradient-to-tr from-[#212121] via-[#212121] to-[#D00000] text-[#fff3de] font-grotesk flex flex-col justify-between overflow-hidden bg-grid-pattern isolate"
      >
      {/* Dynamic Red Glow Cloud in Background */}
      <div className="absolute top-[10%] right-[10%] w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] bg-[#D00000]/15 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none z-0" />

      {/* Interactive Mouse Cursor Glow Spotlight */}
      <motion.div
        className="absolute rounded-full pointer-events-none bg-[#D00000] blur-[100px] z-0 hidden md:block"
        style={{
          width: 500,
          height: 500,
          left: 0,
          top: 0,
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ opacity: glowOpacity }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />

      {/* Background Portrait Image */}
      {startContentAnimation && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 right-0 w-[65vw] h-[65vh] sm:w-[50vw] sm:h-[70vh] md:w-[42vw] md:h-[78vh] lg:w-[35vw] lg:h-[82vh] max-w-[550px] max-h-[800px] z-25 pointer-events-none mix-blend-screen"
        >
          <Image
            src="/portrait.png"
            alt="Bhavya Doshi Portrait"
            fill
            priority
            className="object-contain object-bottom filter grayscale contrast-125 brightness-100 mix-blend-screen opacity-95"
          />
          {/* Soft gradient fading out only the bottom edge of the image torso */}
          <div className="absolute bottom-0 left-0 right-0 h-1/5 bg-gradient-to-t from-[#212121] to-transparent pointer-events-none" />
        </motion.div>
      )}

      {/* Intro Color-Wash Animation Overlay */}
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-[#D00000] flex items-center justify-center"
          >
            {/* The expanding wash cover (only scales background) */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1, 1, 95],
                opacity: [0, 1, 1, 1],
                borderRadius: ["12px", "12px", "12px", "0px"],
              }}
              transition={{
                times: [0, 0.21, 0.47, 1], // 0s -> 0.4s (pop-in) -> 0.9s (pause) -> 1.9s (scale-to-fullscreen)
                duration: 1.9,
                ease: [
                  [0.34, 1.56, 0.64, 1], // spring/elastic pop-in
                  "linear",              // pause
                  [0.76, 0, 0.24, 1],     // smooth ease-in-out scale up
                ],
              }}
              onAnimationComplete={() => {
                setShowOverlay(false);
                if (onIntroComplete) onIntroComplete();
              }}
              className="w-12 h-12 bg-[#212121] shadow-2xl relative z-40"
            />

            {/* The logo mark icon that stays at center and is visible, then animates to top bar */}
            <motion.div
              layoutId="logo-mark"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                delay: 0.1,
                type: "spring",
                stiffness: 150,
                damping: 15
              }}
              className="w-8 h-8 bg-[#D00000] rounded-lg flex items-center justify-center shadow-lg border border-[#fff3de]/10 absolute z-55"
            >
              <span className="text-[#fff3de] font-display font-bold text-xs tracking-tighter">BD</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hero Content - fading in underneath */}
      {startContentAnimation && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-grow flex flex-col justify-between w-full px-6 sm:px-12 lg:px-16 py-6 relative z-20"
        >
          {/* Top Bar */}
          <motion.div
            variants={itemVariants}
            className="w-full flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-[#fff3de]/10 gap-4 md:gap-0 z-20 text-[10px] font-mono tracking-widest text-[#fff3de]/70 font-semibold uppercase"
          >
            {/* Left: Branding */}
            <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <motion.div 
                  layoutId="logo-mark"
                  className="w-8 h-8 bg-[#D00000] rounded-lg flex items-center justify-center shadow-lg border border-[#fff3de]/10 relative z-30"
                >
                  <span className="text-[#fff3de] font-display font-bold text-xs tracking-tighter">BD</span>
                </motion.div>
                <span className="font-display font-bold text-sm sm:text-base tracking-wider text-[#fff3de]">BHAVYA DOSHI</span>
              </div>
            </div>

            {/* Right: Navigation Menus */}
            <nav 
              className="flex items-center gap-x-5 sm:gap-x-6 overflow-x-auto whitespace-nowrap py-1 w-full md:w-auto justify-start md:justify-end select-none scrollbar-none"
              style={{ scrollbarWidth: 'none' }}
            >
              <a href="#about" onClick={(e) => handleNavClick(e, "#about")} className="hover:text-[#D00000] transition-colors duration-200 cursor-pointer">about</a>
              <a href="#experience" onClick={(e) => handleNavClick(e, "#experience")} className="hover:text-[#D00000] transition-colors duration-200 cursor-pointer">experience</a>
              <a href="#education" onClick={(e) => handleNavClick(e, "#education")} className="hover:text-[#D00000] transition-colors duration-200 cursor-pointer">education</a>
              <a href="#projects" onClick={(e) => handleNavClick(e, "#projects")} className="hover:text-[#D00000] transition-colors duration-200 cursor-pointer">projects</a>
              <a href="#skills" onClick={(e) => handleNavClick(e, "#skills")} className="hover:text-[#D00000] transition-colors duration-200 cursor-pointer">skills</a>
              <a href="#resume" onClick={(e) => handleNavClick(e, "#resume")} className="hover:text-[#D00000] transition-colors duration-200 cursor-pointer">resume</a>
              <a href="#testimonials" onClick={(e) => handleNavClick(e, "#testimonials")} className="hover:text-[#D00000] transition-colors duration-200 cursor-pointer">testimonials</a>
              <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="hover:text-[#D00000] transition-colors duration-200 cursor-pointer">contact me</a>
            </nav>
          </motion.div>

          {/* Middle Row (Grid Aligned Columns) */}
          <motion.div 
            variants={itemVariants}
            className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 py-6 border-b border-[#fff3de]/10 items-end mt-auto"
          >
            <div className="md:col-span-4 flex flex-col gap-2">
              <span className="text-[#D00000] text-[10px] font-bold tracking-[0.2em] font-mono">[001.1]</span>
              <h2 className="text-[#fff3de] text-xs sm:text-sm font-bold uppercase tracking-wider leading-tight">
                CREATIVE DEVELOPER <br />& WEB ARCHITECT
              </h2>
            </div>
            <div className="md:col-span-5 flex flex-col gap-2">
              <span className="text-[#D00000] text-[10px] font-bold tracking-[0.2em] font-mono">[001.2]</span>
              <p className="text-[#fff3de]/85 text-[11px] sm:text-xs font-light leading-relaxed max-w-md uppercase tracking-wide">
                I craft creative digital systems for businesses seeking to elevate their technical performance and visual aesthetics to the absolute limit.
              </p>
            </div>
            <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between h-full text-[10px] tracking-widest text-[#fff3de]/60 font-medium uppercase font-mono">
              <span>©2026 BHAVYA DOSHI</span>
            </div>
          </motion.div>

          {/* Headline (Giant Typography Overlapping the Portrait) */}
          <div className="relative w-full py-8 sm:py-12 md:py-16 flex flex-col justify-end min-h-[35vh] sm:min-h-[40vh] z-20">
            <div className="flex flex-col relative select-none">
              <motion.h1 
                variants={itemVariants}
                className="font-display text-[11vw] md:text-[8.5vw] lg:text-[9.5vw] font-bold uppercase leading-[0.8] tracking-tighter text-[#fff3de]"
              >
                <span className="block md:inline">FROM IDEA </span>
                <span className="block md:inline">TO </span>
              </motion.h1>
              
              <motion.h1 
                variants={itemVariants}
                className="font-display text-[11vw] md:text-[8.5vw] lg:text-[9.5vw] font-bold uppercase leading-[0.8] tracking-tighter text-[#fff3de] mt-2 md:mt-0"
              >
                WEB PRODUCT.
              </motion.h1>
              
              {/* Ghost shadow text detail */}
              <motion.h1 
                variants={itemVariants}
                className="font-display text-[11vw] md:text-[8.5vw] lg:text-[9.5vw] font-bold uppercase leading-[0.8] tracking-tighter text-[#fff3de]/10 select-none pointer-events-none mt-2"
              >
                web product
              </motion.h1>
            </div>

            {/* Floating Action Button (Overlapping CTA) */}
            <motion.div 
              variants={itemVariants}
              className="absolute left-[5%] md:left-[25vw] bottom-[2vh] md:bottom-[4vh] z-30"
            >
              <a 
                href="#contact" 
                onClick={(e) => handleNavClick(e, "#contact")}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-[#fff3de]/20 bg-[#212121]/85 backdrop-blur-md hover:bg-[#D00000] hover:text-[#fff3de] hover:border-[#D00000] transition-all duration-300 group cursor-pointer text-[10px] font-bold uppercase tracking-widest text-[#fff3de] shadow-lg shadow-black/30"
              >
                <span className="w-5 h-5 rounded-full bg-[#fff3de]/10 flex items-center justify-center text-xs font-semibold transition-transform duration-300 group-hover:bg-[#fff3de]/20 group-hover:rotate-45">
                  ↗
                </span>
                <span>SEND MESSAGE FOR WORK</span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Rotating Circle Badge */}
      {startContentAnimation && <RotatingCircle />}
      </section>
    </LayoutGroup>
  );
}
