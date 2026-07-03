"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "../GlassCard";
import SectionHeader from "../SectionHeader";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  feedback: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Jenkins",
    role: "CEO & Founder",
    company: "Apex Media",
    feedback: "Working with Bhavya was an absolute game changer. He completely transformed our corporate SaaS application. The app load speed went down to less than a second, and our customer engagement skyrocketed.",
    rating: 5
  },
  {
    name: "David Miller",
    role: "Director of Product",
    company: "Synergy E-Shop",
    feedback: "Bhavya is an exceptional developer who understands both clean code architecture and visual aesthetics. The design of our ecommerce portal feels incredibly premium, and the animations are buttery smooth.",
    rating: 5
  },
  {
    name: "Elena Rostova",
    role: "Elena Rostova",
    company: "Studio Nova",
    feedback: "Bhavya's attention to detail is remarkable. He matched our Figma mockups pixel-for-pixel and added micro-interactions that we didn't even think of. A highly collaborative and skilled senior developer.",
    rating: 5
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => {
    setCurrent(current === 0 ? testimonials.length - 1 : current - 1);
  };

  const next = () => {
    setCurrent(current === testimonials.length - 1 ? 0 : current + 1);
  };

  return (
    <section id="testimonials" className="w-full flex flex-col items-center py-32 pb-44 relative overflow-hidden bg-[#030014]/10">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 right-1/10 w-96 h-96 bg-violet-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeader title="Testimonials" subtitle="Kind Words From Colleagues" />

        <div className="relative flex items-center justify-center min-h-[300px] mt-10">
          {/* Main Card Transition Container */}
          <div className="w-full relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <GlassCard className="border-violet-500/10 hover:border-violet-500/25 p-10 sm:p-14 relative flex flex-col justify-between h-full min-h-[260px] shadow-2xl">
                  {/* Quote Icon Watermark */}
                  <div className="absolute -top-6 left-8 text-violet-500/20">
                    <Quote className="h-16 w-16 rotate-180" />
                  </div>

                  <div>
                    {/* Stars */}
                    <div className="flex gap-1.5 mb-6">
                      {Array.from({ length: testimonials[current].rating }).map((_, idx) => (
                        <Star key={idx} className="h-5 w-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Feedback */}
                    <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-loose italic mb-8 relative z-10 font-medium">
                      "{testimonials[current].feedback}"
                    </p>
                  </div>

                  {/* Client Info */}
                  <div className="border-t border-white/5 pt-6 flex justify-between items-center">
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-white">
                        {testimonials[current].name}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-400 mt-1 font-semibold">
                        {testimonials[current].role} &bull; <span className="text-cyan-400">{testimonials[current].company}</span>
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="absolute -bottom-20 flex items-center gap-6">
            <button
              onClick={prev}
              className="p-3 rounded-2xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-violet-500/35 hover:bg-violet-500/10 transition-all cursor-pointer shadow-md"
              title="Previous"
            >
              <ChevronLeft className="h-5.5 w-5.5" />
            </button>

            {/* Indicator Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    current === idx ? "w-6 bg-gradient-to-r from-violet-500 to-fuchsia-500" : "w-2 bg-white/10"
                  }`}
                  title={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 rounded-2xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-violet-500/35 hover:bg-violet-500/10 transition-all cursor-pointer shadow-md"
              title="Next"
            >
              <ChevronRight className="h-5.5 w-5.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
