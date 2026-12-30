import React from 'react';
import { ArrowRight, Sparkles, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onOpenContactModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContactModal }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 sm:pt-32 lg:pt-36 pb-14 flex flex-col justify-between overflow-hidden bg-[#F8F6F1]"
    >
      {/* Subtle warm radial background highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-[680px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(197,165,106,0.08)_0%,transparent_70%)] blur-3xl"
      />

      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 w-full relative z-10 flex-1 flex flex-col justify-center">
        {/* Main 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center mb-10 sm:mb-12">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            {/* Long Pill Eyebrow */}
            <div className="w-full max-w-[460px] inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/70 border border-[#E8E2D6] mb-8 shadow-[0_2px_10px_rgba(28,25,19,0.02)]">
              <Sparkles size={13} className="text-[#C5A56A] shrink-0" />
              <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#8F8A7F] font-medium">
                11 N 11 OBSERVATORY
              </span>
            </div>

            {/* Editorial Serif Heading */}
            <h1 className="font-serif-editorial text-[52px] sm:text-[66px] lg:text-[74px] xl:text-[80px] font-normal text-[#181714] leading-[1.03] tracking-[-0.02em] mb-6">
              Make a Wish.
              <br />
              <span className="italic font-light gold-gradient-text">We Build It.</span>
            </h1>

            {/* Subtitle */}
            <p className="font-sans text-sm sm:text-[15px] text-[#5C5850] max-w-[440px] leading-[1.65] font-normal mb-10">
              We design and build digital experiences, products, and intelligent systems that turn ambitious ideas into reality — from first wish to live product.
            </p>

            {/* Dual CTA Pills */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenContactModal}
                className="group inline-flex items-center justify-center bg-[#C5A56A] text-white px-7 sm:px-8 py-4 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#B59458] transition-all duration-300 shadow-[0_14px_30px_-8px_rgba(197,165,106,0.55)] hover:shadow-[0_18px_36px_-8px_rgba(197,165,106,0.7)] cursor-pointer active:scale-95"
              >
                <span>Start a Project</span>
                <ArrowRight size={14} className="ml-2.5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <a
                href="#projects"
                className="group inline-flex items-center justify-center bg-white text-[#181714] border border-[#EAE5DA] px-7 sm:px-8 py-4 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#C5A56A] transition-all duration-300 shadow-[0_10px_24px_-10px_rgba(28,25,19,0.08)] cursor-pointer"
              >
                <span>View Our Work</span>
                <ArrowUpRight size={14} className="ml-2 text-[#C5A56A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: FLOATING WHITE PREVIEW CARD */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[520px] rounded-[34px] bg-white border border-[#F2EFE7] p-6 sm:p-8 shadow-[0_32px_70px_-16px_rgba(28,25,19,0.14),0_8px_20px_-6px_rgba(28,25,19,0.04)]">
              {/* Inset Preview Frame */}
              <div className="relative overflow-hidden rounded-[22px] bg-[#FDFCFA] border border-[#F0ECE3]">
                {/* Top Browser Chrome */}
                <div className="px-5 py-3.5 border-b border-[#F0ECE3] flex items-center justify-between bg-white/80">
                  <div className="flex items-center space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#D7D2C8]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#D7D2C8]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#C5A56A]" />
                  </div>
                  <span className="font-mono text-[10px] sm:text-[11px] text-[#6E6A61] tracking-wide">
                    11n11company.com
                  </span>
                  <div className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A56A] animate-pulse" />
                    <span className="font-mono text-[9px] text-[#A38348] tracking-widest uppercase">
                      LIVE
                    </span>
                  </div>
                </div>

                {/* Inner Preview Body with subtle concentric rings */}
                <div className="relative px-7 sm:px-9 py-10 sm:py-12 min-h-[250px] flex flex-col justify-between overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-[radial-gradient(circle,rgba(197,165,106,0.08)_0%,rgba(197,165,106,0.02)_45%,transparent_70%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 -bottom-24 -translate-x-1/2 w-[420px] h-[220px] rounded-full border border-[#F0ECE3]"
                  />

                  <div className="relative z-10 mb-8">
                    <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-[#8F8A7F] block mb-3">
                      OBSERVATORY DIGITAL PREVIEW
                    </span>
                    <h2 className="font-serif-editorial text-3xl sm:text-[38px] text-[#181714] font-normal leading-[1.12] tracking-tight">
                      Crafting Digital
                      <br />
                      Presence{' '}
                      <span className="italic font-light text-[#C5A56A]">With Purpose.</span>
                    </h2>
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-2">
                    {['Web Flagships', 'Mobile Apps', 'SaaS', 'AI Systems'].map((chip) => (
                      <span
                        key={chip}
                        className="text-[10px] font-sans uppercase tracking-[0.14em] text-[#5C5850] bg-white border border-[#ECE7DC] px-3.5 py-1.5 rounded-full shadow-[0_2px_6px_rgba(28,25,19,0.03)]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM FULL-WIDTH FLOATING STATS BAR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-[28px] bg-white border border-[#EFECE4] shadow-[0_22px_55px_-16px_rgba(28,25,19,0.12),0_4px_12px_-4px_rgba(28,25,19,0.04)] px-8 sm:px-10 py-6 sm:py-7 flex items-center justify-between"
        >
          <div className="flex items-center gap-8 sm:gap-12">
            <div className="flex flex-col">
              <span className="font-serif-editorial text-3xl sm:text-[34px] text-[#181714] font-normal leading-none mb-2">
                10<span className="text-[#C5A56A]">+</span>
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8F8A7F] font-medium">
                Projects
              </span>
            </div>

            <div className="h-10 w-[1px] bg-[#ECE7DC]" />

            <div className="flex flex-col">
              <span className="font-serif-editorial text-3xl sm:text-[34px] text-[#181714] font-normal leading-none mb-2">
                5<span className="text-[#C5A56A]">+</span>
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8F8A7F] font-medium">
                Clients
              </span>
            </div>
          </div>

          <span className="font-serif-editorial text-lg sm:text-xl text-[#C5A56A] tracking-[0.22em] select-none">
            11 : 11
          </span>
        </motion.div>
      </div>
    </section>
  );
};
