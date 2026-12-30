import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface CTAProps {
  onOpenContactModal?: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onOpenContactModal }) => {
  return (
    <section id="start-project" className="py-24 sm:py-32 bg-white border-t border-[#E6E8ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#0A0A0C] px-6 py-14 sm:px-16 sm:py-24 text-center shadow-[0_30px_70px_-20px_rgba(10,10,12,0.3)]"
        >
          {/* Subtle light ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[620px] h-[300px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.14)_0%,transparent_70%)] blur-3xl"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-white/60 block mb-4">
              Let's Make It Happen
            </span>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08] mb-6">
              Have an idea?
              <br />
              <span className="text-white/65">Let's build it.</span>
            </h2>

            <p className="font-sans text-base text-white/75 leading-relaxed mb-10 max-w-lg mx-auto">
              Whether it's a website, application, SaaS product or digital solution, we'd love to hear what you're imagining.
            </p>

            <button
              onClick={onOpenContactModal}
              className="group inline-flex items-center justify-center bg-white text-[#0A0A0C] px-9 py-4 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-all duration-300 shadow-[0_14px_32px_-8px_rgba(255,255,255,0.2)] cursor-pointer active:scale-95"
            >
              <span>Start a Project</span>
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
