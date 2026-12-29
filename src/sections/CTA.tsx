import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface CTAProps {
  onOpenContactModal?: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onOpenContactModal }) => {
  return (
    <section id="start-project" className="relative py-28 sm:py-36 bg-[#070709] border-t border-[#22222A] overflow-hidden">
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.09)_0%,transparent_70%)] blur-2xl"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        {/* Three-column horizontal composition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          {/* LEFT COLUMN: Small label & Large Heading */}
          <div className="lg:col-span-5">
            <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A96E] block mb-4">
              LET'S MAKE IT HAPPEN
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F5F2EB] tracking-tight leading-[1.08]">
              Have an idea?
              <br />
              <span className="italic font-light text-[#DFC28B]">Let's build it.</span>
            </h2>
          </div>

          {/* MIDDLE COLUMN: Narrative & Button */}
          <div className="lg:col-span-4 flex flex-col items-start lg:px-4">
            <p className="font-sans text-sm sm:text-base text-[#A19E95] leading-relaxed font-normal mb-8 max-w-md">
              Whether it's a website, application, SaaS product or digital solution, we'd love to hear what you're imagining.
            </p>
            <button
              onClick={onOpenContactModal}
              className="group inline-flex items-center justify-center bg-[#C9A96E] text-[#070709] px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DFC28B] transition-all duration-300 shadow-[0_0_28px_rgba(201,169,110,0.22)] hover:shadow-[0_0_36px_rgba(201,169,110,0.4)] cursor-pointer active:scale-95"
            >
              <span>Start a Project</span>
              <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* RIGHT COLUMN: Ideas. Built. Further. */}
          <div className="lg:col-span-3 flex lg:justify-end border-t lg:border-t-0 lg:border-l border-[#22222A] pt-8 lg:pt-0 lg:pl-10">
            <div className="font-serif-editorial text-3xl sm:text-4xl text-[#F5F2EB] font-light leading-tight tracking-tight space-y-1">
              <p>Ideas.</p>
              <p className="italic text-[#C9A96E]">Built.</p>
              <p className="font-normal">Further.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
