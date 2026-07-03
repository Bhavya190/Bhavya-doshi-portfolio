"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "../GlassCard";
import SectionHeader from "../SectionHeader";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!form.name.trim()) tempErrors.name = "Name is required";
    if (!form.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!form.subject.trim()) tempErrors.subject = "Subject is required";
    if (!form.message.trim()) tempErrors.message = "Message is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);

    // Fire Confetti!
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="contact" className="w-full flex flex-col items-center py-32 relative overflow-hidden bg-[#030014]/50 border-t border-white/5">
      {/* Glow decorations */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-violet-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeader title="Contact Me" subtitle="Get In Touch" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Info Card (Left) */}
          <div className="md:col-span-5 space-y-6">
            <GlassCard className="border-violet-500/10 p-8 sm:p-10 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              <p className="text-sm text-gray-300 leading-relaxed mb-8 font-medium">
                Have an exciting project idea, a position to fill, or just want to say hi? Fill out the form, or reach out to me directly through the details below.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4.5 text-sm sm:text-base">
                  <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-violet-400 shrink-0 shadow-inner">
                    <Mail className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-[10px] sm:text-xs uppercase font-extrabold tracking-wider">Email Me</p>
                    <a href="mailto:contact@bhavyadoshi.com" className="text-white hover:text-violet-300 font-bold transition-colors">
                      contact@bhavyadoshi.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4.5 text-sm sm:text-base">
                  <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 shrink-0 shadow-inner">
                    <Phone className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-[10px] sm:text-xs uppercase font-extrabold tracking-wider">Call Me</p>
                    <a href="tel:+1234567890" className="text-white hover:text-cyan-300 font-bold transition-colors">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4.5 text-sm sm:text-base">
                  <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 shrink-0 shadow-inner">
                    <MapPin className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-[10px] sm:text-xs uppercase font-extrabold tracking-wider">Location</p>
                    <span className="text-white font-bold">
                      Mumbai, India
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Form Card (Right) */}
          <div className="md:col-span-7">
            <GlassCard className="border-violet-500/10 p-8 sm:p-10 shadow-2xl" hoverEffect={false}>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.93 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="h-20 w-20 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-6 animate-pulse">
                    <Check className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message Sent Successfully!</h3>
                  <p className="text-sm text-gray-300 max-w-md leading-relaxed mb-8 font-medium">
                    Thank you for reaching out! Your message has been received, and I'll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white text-xs sm:text-sm font-extrabold hover:bg-white/10 hover:border-violet-500/35 transition-all cursor-pointer shadow-md"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-[10px] sm:text-xs font-black text-gray-400 uppercase tracking-wider">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className={`w-full px-5 py-3.5 rounded-2xl glass-input text-xs sm:text-sm ${
                          errors.name ? "border-rose-500/50 focus:border-rose-500" : ""
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="text-xs text-rose-450 font-bold">{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-[10px] sm:text-xs font-black text-gray-400 uppercase tracking-wider">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className={`w-full px-5 py-3.5 rounded-2xl glass-input text-xs sm:text-sm ${
                          errors.email ? "border-rose-500/50 focus:border-rose-500" : ""
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <span className="text-xs text-rose-450 font-bold">{errors.email}</span>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label className="text-[10px] sm:text-xs font-black text-gray-400 uppercase tracking-wider">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className={`w-full px-5 py-3.5 rounded-2xl glass-input text-xs sm:text-sm ${
                        errors.subject ? "border-rose-500/50 focus:border-rose-500" : ""
                      }`}
                      placeholder="Project Collaboration"
                    />
                    {errors.subject && <span className="text-xs text-rose-450 font-bold">{errors.subject}</span>}
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-[10px] sm:text-xs font-black text-gray-400 uppercase tracking-wider">Your Message</label>
                    <textarea
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      className={`w-full px-5 py-3.5 rounded-2xl glass-input text-xs sm:text-sm resize-none ${
                        errors.message ? "border-rose-500/50 focus:border-rose-500" : ""
                      }`}
                      placeholder="Hi Bhavya, I'd like to discuss a project..."
                    />
                    {errors.message && <span className="text-xs text-rose-450 font-bold">{errors.message}</span>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:scale-100 transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
