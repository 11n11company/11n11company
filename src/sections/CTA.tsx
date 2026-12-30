import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface CTAProps {
  onOpenContactModal?: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onOpenContactModal }) => {
  return (
    <section id="start-project" className="py-24 sm:py-32 bg-[#F8F6F1] border-t border-[#E9E4D8]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[36px] bg-white border border-[#EFECE4] px-8 py-16 sm:px-16 sm:py-24 text-center shadow-[0_32px_75px_-18px_rgba(28,25,19,0.12)]"
        >
          {/* Ambient Gold Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[320px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(197,165,106,0.12)_0%,transparent_70%)] blur-2xl"
          />

          {/* Subtle Corner Architectural Marks */}
          <span className="hidden sm:block absolute top-6 left-7 font-mono text-xs text-[#C5A56A]/60">+</span>
          <span className="hidden sm:block absolute top-6 right-7 font-mono text-xs text-[#C5A56A]/60">+</span>
          <span className="hidden sm:block absolute bottom-6 left-7 font-mono text-xs text-[#C5A56A]/60">+</span>
          <span className="hidden sm:block absolute bottom-6 right-7 font-mono text-xs text-[#C5A56A]/60">+</span>

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#A38348] block mb-4">
              LET'S MAKE IT HAPPEN
            </span>

            <h2 className="font-serif-editorial text-4xl sm:text-6xl lg:text-[68px] font-normal text-[#181714] tracking-tight leading-[1.06] mb-6">
              Have an idea?
              <br />
              <span className="italic font-light gold-gradient-text">Let's build it.</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#5C5850] leading-relaxed font-normal mb-10 max-w-lg mx-auto">
              Whether it's a website, application, SaaS product or digital solution, we'd love to hear what you're imagining.
            </p>

            <div className="flex flex-col items-center gap-6">
              <button
                onClick={onOpenContactModal}
                className="group inline-flex items-center justify-center bg-[#C5A56A] text-white px-9 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#B59458] transition-all duration-300 shadow-[0_14px_32px_-8px_rgba(197,165,106,0.55)] hover:shadow-[0_18px_40px_-8px_rgba(197,165,106,0.7)] cursor-pointer active:scale-95"
              >
                <span>Start a Project</span>
                <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <span className="font-serif-editorial text-lg text-[#8F8A7F] italic tracking-wide">
                Ideas. <span className="text-[#C5A56A]">Built.</span> Further.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
