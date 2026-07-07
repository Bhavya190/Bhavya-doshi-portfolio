"use client";

import { motion } from "framer-motion";

export default function RotatingCircle() {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    const element = document.getElementById("contact");
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onClick={handleClick}
      className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-30 cursor-pointer w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 select-none group flex items-center justify-center"
      title="Contact Me"
    >
      {/* Outer red glow ring */}
      <div className="absolute inset-0 rounded-full bg-[#D00000]/5 blur-xl group-hover:bg-[#D00000]/15 transition-all duration-500 -z-10" />

      {/* Layer 1: Spinning Text Container (Concentric & stable HTML rotation) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
        className="absolute inset-0 w-full h-full flex items-center justify-center"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_0_15px_rgba(208,0,0,0.08)] group-hover:drop-shadow-[0_0_25px_rgba(208,0,0,0.2)] transition-all duration-500"
        >
          <defs>
            {/* Perfect circular path for the text centered at 50,50 with radius 38 */}
            <path
              id="textPath-circle"
              d="M 50, 12 a 38,38 0 1,1 0,76 a 38,38 0 1,1 0,-76"
              fill="none"
            />
          </defs>

          {/* Outer rotating text - only the 4 words repeating, no BD in the circle */}
          <text
            className="font-mono text-[6.5px] font-bold fill-gray-400 group-hover:fill-[#fff3de] transition-colors duration-300 uppercase tracking-[0.1em]"
          >
            <textPath href="#textPath-circle" startOffset="0%">
              CODE• BUILD• DEPLOY• REPEAT• CODE• BUILD• DEPLOY •REPEAT •
            </textPath>
          </text>
        </svg>
      </motion.div>

      {/* Layer 2: Static Center Circle (Does not rotate, stays perfectly aligned) */}
      <div className="absolute w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#212121]/90 border border-white/10 group-hover:border-[#D00000]/40 flex items-center justify-center backdrop-blur-md transition-all duration-300 shadow-lg">
        {/* Glow detail inside center */}
        <div className="absolute inset-1 rounded-full border border-[#D00000]/5 group-hover:border-[#D00000]/20 transition-all duration-300" />
        
        {/* Center Text 'BD' in red accent */}
        <span className="font-display font-extrabold text-sm sm:text-base tracking-tighter text-[#D00000] group-hover:text-[#fff3de] transition-colors duration-300">
          BD
        </span>
      </div>
    </motion.div>
  );
}
