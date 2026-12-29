import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface CTAProps {
  onOpenContactModal?: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onOpenContactModal }) => {
  return (
    <section id="start-project" className="py-24 sm:py-32 bg-[#070709] border-t border-[#22222A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#0E0E12] border border-[#C9A96E]/30 px-8 py-16 sm:px-16 sm:py-24 text-center"
        >
          {/* Ambient Gold Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[320px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.14)_0%,transparent_70%)] blur-2xl"
          />

          {/* Subtle Corner Architectural Marks */}
          <span className="hidden sm:block absolute top-5 left-6 font-mono text-xs text-[#C9A96E]/40">+</span>
          <span className="hidden sm:block absolute top-5 right-6 font-mono text-xs text-[#C9A96E]/40">+</span>
          <span className="hidden sm:block absolute bottom-5 left-6 font-mono text-xs text-[#C9A96E]/40">+</span>
          <span className="hidden sm:block absolute bottom-5 right-6 font-mono text-xs text-[#C9A96E]/40">+</span>

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A96E] block mb-4">
              LET'S MAKE IT HAPPEN
            </span>

            <h2 className="font-serif-editorial text-4xl sm:text-6xl lg:text-[68px] font-normal text-[#F5F2EB] tracking-tight leading-[1.06] mb-6">
              Have an idea?
              <br />
              <span className="italic font-light text-[#DFC28B]">Let's build it.</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#A19E95] leading-relaxed font-normal mb-10 max-w-lg mx-auto">
              Whether it's a website, application, SaaS product or digital solution, we'd love to hear what you're imagining.
            </p>

            <div className="flex flex-col items-center gap-6">
              <button
                onClick={onOpenContactModal}
                className="group inline-flex items-center justify-center bg-[#C9A96E] text-[#070709] px-9 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DFC28B] transition-all duration-300 shadow-[0_0_32px_rgba(201,169,110,0.28)] hover:shadow-[0_0_42px_rgba(201,169,110,0.45)] cursor-pointer active:scale-95"
              >
                <span>Start a Project</span>
                <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <span className="font-serif-editorial text-lg text-[#A19E95] italic tracking-wide">
                Ideas. <span className="text-[#C9A96E]">Built.</span> Further.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
