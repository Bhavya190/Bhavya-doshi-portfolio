"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  FolderGit2, 
  Laptop, 
  Award, 
  FileText, 
  MessagesSquare, 
  Mail,
  Home
} from "lucide-react";

const navItems = [
  { name: "Bhavya Doshi", href: "#hero", icon: <Home className="h-3.5 w-3.5" />, id: "hero" },
  { name: "About", href: "#about", icon: <User className="h-3.5 w-3.5" />, id: "about" },
  { name: "Experience", href: "#experience", icon: <Briefcase className="h-3.5 w-3.5" />, id: "experience" },
  { name: "Education", href: "#education", icon: <GraduationCap className="h-3.5 w-3.5" />, id: "education" },
  { name: "Projects", href: "#projects", icon: <FolderGit2 className="h-3.5 w-3.5" />, id: "projects" },
  { name: "Skills", href: "#skills", icon: <Laptop className="h-3.5 w-3.5" />, id: "skills" },
  { name: "Certificates", href: "#certificates", icon: <Award className="h-3.5 w-3.5" />, id: "certificates" },
  { name: "Resume", href: "#resume", icon: <FileText className="h-3.5 w-3.5" />, id: "resume" },
  { name: "Testimonials", href: "#testimonials", icon: <MessagesSquare className="h-3.5 w-3.5" />, id: "testimonials" },
  { name: "Contact", href: "#contact", icon: <Mail className="h-3.5 w-3.5" />, id: "contact" },
];

interface NavbarProps {
  introComplete: boolean;
}
 
export default function Navbar({ introComplete }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("hero");
 
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 220;
 
      // Check sections
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };
 
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
 
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Height offset of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
 
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(targetId);
    }
  };
 
  return (
    <div className={`fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 py-3 flex justify-center overflow-visible transition-colors duration-500 ${
      introComplete ? "bg-[#060014]/75 backdrop-blur-xl pointer-events-auto" : "bg-transparent pointer-events-none"
    }`}>
      <header className="w-full flex items-center gap-3 relative overflow-visible h-14">
        
        {/* Absolute Bottom Border Line */}
        {introComplete && (
          <div className="absolute left-0 right-0 bottom-[4px] border-b border-[#fff3de]/10 z-0 pointer-events-none" />
        )}
 
        {/* Left Side: Logo (BD) */}
        <motion.button
          layout
          initial={introComplete ? undefined : { scale: 0, opacity: 0 }}
          animate={introComplete ? undefined : { scale: 1.25, opacity: 1 }}
          transition={{
            default: { type: "spring", stiffness: 100, damping: 18 },
            scale: { delay: 0.1, type: "spring", stiffness: 150, damping: 15 },
            opacity: { delay: 0.1, duration: 0.4 }
          }}
          onClick={(e) => handleNavClick(e, "#hero")}
          className={`w-8 h-8 bg-[#D00000] rounded-lg flex items-center justify-center shadow-lg border border-[#fff3de]/10 flex-shrink-0 cursor-pointer transition-all duration-200 hover:scale-105 pointer-events-auto ${
            introComplete 
              ? "relative z-10 mt-1" 
              : "fixed left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 z-55 scale-125"
          }`}
          title="Scroll to Top"
        >
          <span className="text-[#fff3de] font-display font-bold text-xs tracking-tighter">BD</span>
        </motion.button>
 
        {/* Dynamic Connected Tabs sequence next to logo */}
        {introComplete && (
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            className="flex items-end h-12 overflow-x-auto whitespace-nowrap scrollbar-none select-none gap-3.5 flex-grow relative z-10 ml-1"
            style={{ scrollbarWidth: "none" }}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  layout
                  className={`relative flex flex-shrink-0 items-center gap-2.5 transition-all duration-300 cursor-pointer select-none ${
                    isActive
                      ? "h-10 px-6 rounded-t-xl bg-[#212121] border-t border-x border-[#fff3de]/10 text-[#fff3de] font-display font-extrabold text-xs tracking-widest uppercase pb-[1px] z-10 shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.4)]"
                      : "h-8 px-6 rounded-full bg-[#fff3de]/5 border border-[#fff3de]/10 text-[#fff3de]/60 hover:text-[#fff3de] hover:bg-[#fff3de]/10 text-xs font-bold uppercase mb-[4px]"
                  }`}
                  style={{paddingRight: "10px",paddingLeft: "10px"}}
                >
                  {isActive && (
                    <>
                      {/* Outward curves merging into bottom border */}
                      <div className="absolute -left-3 bottom-0 w-3 h-3 bg-transparent rounded-br-xl shadow-[3px_3px_0_0_#212121] pointer-events-none" />
                      <div className="absolute -right-3 bottom-0 w-3 h-3 bg-transparent rounded-bl-xl shadow-[-3px_3px_0_0_#212121] pointer-events-none" />
                    </>
                  )}
 
                  <span className={isActive ? "text-[#D00000]" : "text-[#fff3de]/60"}>
                    {item.icon}
                  </span>
                  <span className="whitespace-nowrap">
                    {item.name}
                  </span>
                </motion.a>
              );
            })}
          </motion.div>
        )}
 
      </header>
    </div>
  );
}
