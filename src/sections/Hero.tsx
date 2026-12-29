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
      className="relative min-h-screen pt-32 sm:pt-36 lg:pt-40 pb-20 flex flex-col justify-between overflow-hidden bg-[#070709]"
    >
      {/* Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#22222A_1px,transparent_1px),linear-gradient(to_bottom,#22222A_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.14] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_40%,transparent_100%)]"
      />

      {/* Ambient Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.13)_0%,rgba(201,169,110,0.03)_45%,transparent_70%)] blur-2xl"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full relative z-10 flex flex-col items-center">
        {/* Top Centered Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0E0E12] border border-[#22222A] mb-8"
        >
          <Sparkles size={12} className="text-[#C9A96E]" />
          <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#C9A96E] font-medium">
            11 n 11 Digital Practice
          </span>
        </motion.div>

        {/* Centered Monumental Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="font-serif-editorial text-[48px] sm:text-[68px] lg:text-[88px] xl:text-[96px] font-normal text-[#F5F2EB] leading-[1.0] tracking-[-0.025em] mb-7">
            Make a Wish.
            <br />
            <span className="italic font-light gold-gradient-text">We Make It Happen.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base text-[#A19E95] max-w-xl mx-auto leading-relaxed font-normal mb-10">
            We design and build digital experiences, products and intelligent systems that turn ambitious ideas into reality.
          </p>

          {/* Centered Dual CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mb-16 sm:mb-20">
            <button
              onClick={onOpenContactModal}
              className="group inline-flex items-center justify-center bg-[#C9A96E] text-[#070709] px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DFC28B] transition-all duration-300 shadow-[0_0_32px_rgba(201,169,110,0.24)] hover:shadow-[0_0_40px_rgba(201,169,110,0.42)] cursor-pointer active:scale-95"
            >
              <span>Start a Project</span>
              <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </button>

            <a
              href="#projects"
              className="group inline-flex items-center justify-center bg-[#0E0E12] text-[#F5F2EB] border border-[#2E2E38] px-8 py-4 rounded-full text-xs font-medium uppercase tracking-[0.14em] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300 cursor-pointer"
            >
              <span>View Our Work</span>
              <ArrowUpRight size={14} className="ml-2 text-[#C9A96E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </a>
          </div>
        </motion.div>

        {/* Bottom 3-Column Architectural Bento Strip */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Bento 1: Metrics Panel */}
          <div className="lg:col-span-4 bg-[#0E0E12] border border-[#22222A] rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C9A96E]">
                TRACK RECORD
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <div className="grid grid-cols-3 gap-4 pt-2">
              <div>
                <span className="font-serif-editorial text-3xl sm:text-4xl text-[#F5F2EB] block leading-none mb-1.5">
                  10<span className="text-[#C9A96E]">+</span>
                </span>
                <span className="font-sans text-[11px] text-[#6E6B64]">Projects</span>
              </div>
              <div className="border-l border-[#22222A] pl-4">
                <span className="font-serif-editorial text-3xl sm:text-4xl text-[#F5F2EB] block leading-none mb-1.5">
                  5<span className="text-[#C9A96E]">+</span>
                </span>
                <span className="font-sans text-[11px] text-[#6E6B64]">Clients</span>
              </div>
              <div className="border-l border-[#22222A] pl-4">
                <span className="font-serif-editorial text-3xl sm:text-4xl text-[#F5F2EB] block leading-none mb-1.5">
                  100<span className="text-[#C9A96E]">%</span>
                </span>
                <span className="font-sans text-[11px] text-[#6E6B64]">Focus</span>
              </div>
            </div>
          </div>

          {/* Bento 2: Flagship Digital Preview Frame */}
          <div className="lg:col-span-5 bg-[#0E0E12] border border-[#22222A] rounded-2xl overflow-hidden flex flex-col justify-between">
            <div className="bg-[#141419] px-4 py-2.5 border-b border-[#22222A] flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-[#2E2E38]" />
                <div className="w-2 h-2 rounded-full bg-[#2E2E38]" />
                <div className="w-2 h-2 rounded-full bg-[#C9A96E]/70" />
              </div>
              <span className="font-mono text-[10px] text-[#A19E95] tracking-wider">
                11n11company.com
              </span>
              <span className="font-mono text-[9px] text-[#C9A96E]">LIVE</span>
            </div>

            <div className="p-7 sm:p-8 bg-gradient-to-br from-[#0E0E13] to-[#070709] flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-mono tracking-[0.25em] text-[#C9A96E]/80 uppercase block mb-2">
                  ARCHITECTURAL DIGITAL SYSTEMS
                </span>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#F5F2EB] font-normal leading-tight">
                  Crafting Digital Presence{' '}
                  <span className="italic font-light text-[#DFC28B]">With Purpose.</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2 mt-6">
                {['Web Flagships', 'Mobile Apps', 'SaaS', 'AI Systems'].map((chip) => (
                  <span
                    key={chip}
                    className="text-[10px] font-sans uppercase tracking-[0.14em] text-[#A19E95] border border-[#22222A] bg-[#141419] px-3 py-1 rounded-full"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bento 3: Studio Manifesto Card */}
          <div className="lg:col-span-3 bg-gradient-to-br from-[#141419] to-[#0B0B0F] border border-[#C9A96E]/25 rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-serif-editorial text-xl text-[#C9A96E]">11:11</span>
              <div className="w-8 h-[1px] bg-[#C9A96E]/60" />
            </div>

            <div className="my-4">
              <p className="font-sans text-[11px] tracking-[0.26em] text-[#F5F2EB] uppercase leading-loose font-medium">
                DIGITAL
                <br />
                BEYOND
                <br />
                <span className="text-[#C9A96E]">POSSIBILITIES.</span>
              </p>
            </div>

            <a
              href="#about"
              className="inline-flex items-center text-[11px] font-sans uppercase tracking-[0.16em] text-[#A19E95] hover:text-[#C9A96E] transition-colors"
            >
              <span>Discover 11:11</span>
              <ArrowRight size={12} className="ml-1.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
