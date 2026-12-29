import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onOpenContactModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContactModal }) => {
  return (
    <section
      id="home"
      className="relative min-h-[94vh] pt-32 sm:pt-36 lg:pt-40 pb-20 flex flex-col justify-between overflow-hidden bg-[#070709]"
    >
      {/* Subtle Ambient Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.10)_0%,rgba(201,169,110,0.02)_45%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(201,169,110,0.06)_0%,transparent_65%)] blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full flex-1 flex flex-col justify-center relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col justify-center z-10"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2.5 mb-6">
              <span className="w-6 h-[1px] bg-[#C9A96E]" />
              <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#C9A96E] font-medium">
                11 n 11 Digital Practice
              </span>
            </div>

            {/* Large Serif Heading with exact line breaks */}
            <h1 className="font-serif-editorial text-[46px] sm:text-[64px] lg:text-[78px] xl:text-[86px] font-normal text-[#F5F2EB] leading-[1.03] tracking-[-0.02em] mb-7">
              Make a Wish.
              <br />
              <span className="italic font-light gold-gradient-text">We Make It Happen.</span>
            </h1>

            {/* Narrative Subtitle */}
            <p className="font-sans text-sm sm:text-base text-[#A19E95] max-w-xl leading-relaxed font-normal mb-10">
              We design and build digital experiences, products and intelligent systems that turn ambitious ideas into reality.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-14">
              <button
                onClick={onOpenContactModal}
                className="group inline-flex items-center justify-center bg-[#C9A96E] text-[#070709] px-7 sm:px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DFC28B] transition-all duration-300 shadow-[0_0_28px_rgba(201,169,110,0.22)] hover:shadow-[0_0_36px_rgba(201,169,110,0.4)] cursor-pointer active:scale-95"
              >
                <span>Start a Project</span>
                <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <a
                href="#projects"
                className="group inline-flex items-center justify-center bg-[#141419] text-[#F5F2EB] border border-[#2E2E38] px-7 sm:px-8 py-4 rounded-full text-xs font-medium uppercase tracking-[0.14em] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300 cursor-pointer"
              >
                <span>View Our Work</span>
              </a>
            </div>

            {/* Metrics with thin vertical separators */}
            <div className="pt-8 border-t border-[#22222A] flex items-center gap-6 sm:gap-10">
              <div className="flex flex-col">
                <span className="font-serif-editorial text-3xl sm:text-4xl text-[#F5F2EB] font-normal leading-none mb-1.5">
                  10<span className="text-[#C9A96E]">+</span>
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-[#6E6B64] font-normal tracking-wide">
                  Projects Delivered
                </span>
              </div>

              <div className="h-10 w-[1px] bg-[#22222A]" />

              <div className="flex flex-col">
                <span className="font-serif-editorial text-3xl sm:text-4xl text-[#F5F2EB] font-normal leading-none mb-1.5">
                  5<span className="text-[#C9A96E]">+</span>
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-[#6E6B64] font-normal tracking-wide">
                  Happy Clients
                </span>
              </div>

              <div className="h-10 w-[1px] bg-[#22222A]" />

              <div className="flex flex-col">
                <span className="font-serif-editorial text-3xl sm:text-4xl text-[#F5F2EB] font-normal leading-none mb-1.5">
                  100<span className="text-[#C9A96E]">%</span>
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-[#6E6B64] font-normal tracking-wide">
                  Commitment
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: DARK TITANIUM LAPTOP & SMARTPHONE MOCKUP COMPOSITION */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[540px] lg:max-w-none">
              {/* LAPTOP MOCKUP */}
              <div className="relative transform lg:-rotate-1 lg:hover:rotate-0 transition-transform duration-700 ease-out">
                {/* Laptop Display Shell */}
                <div className="bg-[#16161B] p-2.5 sm:p-3 rounded-t-xl sm:rounded-t-2xl shadow-[0_30px_80px_rgba(0,0,0,0.85)] border border-[#2E2E38]">
                  {/* Web Browser Frame */}
                  <div className="bg-[#0A0A0D] rounded-md sm:rounded-lg overflow-hidden border border-[#22222A]">
                    {/* Browser top chrome */}
                    <div className="bg-[#111116] px-3 py-2 border-b border-[#22222A] flex items-center justify-between">
                      <div className="flex items-center space-x-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#2E2E38]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#2E2E38]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#C9A96E]/60" />
                      </div>
                      <div className="bg-[#18181F] border border-[#262630] px-6 py-0.5 rounded-full text-[9px] font-sans text-[#A19E95] tracking-wider">
                        11n11company.com
                      </div>
                      <div className="w-6" />
                    </div>

                    {/* Web Content Screen */}
                    <div className="p-6 sm:p-8 bg-gradient-to-br from-[#0E0E13] to-[#070709] aspect-[16/10] flex flex-col justify-between select-none">
                      <div className="flex justify-between items-center border-b border-[#22222A] pb-3">
                        <span className="font-serif-editorial text-sm tracking-tight font-semibold text-[#C9A96E]">
                          11:11
                        </span>
                        <div className="flex space-x-3 text-[9px] font-sans text-[#6E6B64] uppercase tracking-widest">
                          <span>Works</span>
                          <span>Services</span>
                          <span>Contact</span>
                        </div>
                      </div>

                      <div className="my-auto py-2">
                        <span className="text-[8px] font-sans tracking-[0.25em] text-[#C9A96E]/80 uppercase">
                          ARCHITECTURAL DIGITAL SYSTEMS
                        </span>
                        <h4 className="font-serif-editorial text-xl sm:text-2xl text-[#F5F2EB] font-normal leading-tight mt-1">
                          Crafting Digital Presence <br />
                          <span className="italic font-light text-[#DFC28B]">With Purpose.</span>
                        </h4>
                        <div className="w-12 h-[1px] bg-[#C9A96E] mt-3" />
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#22222A]">
                        <div className="h-9 bg-[#16161D] border border-[#22222A] rounded-xs" />
                        <div className="h-9 bg-[#1C1C24] border border-[#2A2A34] rounded-xs" />
                        <div className="h-9 bg-[#C9A96E] rounded-xs" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Laptop Base */}
                <div className="relative bg-gradient-to-b from-[#2A2A32] to-[#1A1A20] h-3.5 sm:h-4 rounded-b-lg sm:rounded-b-xl shadow-lg flex items-center justify-center border-x border-b border-[#34343E]">
                  <div className="w-16 h-1 bg-[#484854] rounded-b-sm" />
                </div>
              </div>

              {/* SMARTPHONE MOCKUP OVERLAPPING LAPTOP */}
              <div className="absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-6 w-36 sm:w-44 z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="bg-[#16161B] border border-[#34343E] p-1.5 sm:p-2 rounded-[28px] sm:rounded-[36px] shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
                  {/* Notch / Speaker */}
                  <div className="w-12 h-2.5 bg-[#070709] mx-auto rounded-b-md z-30 mb-1" />

                  {/* Phone Screen */}
                  <div className="bg-gradient-to-b from-[#111116] to-[#070709] rounded-[22px] sm:rounded-[28px] overflow-hidden p-3 aspect-[9/18] flex flex-col justify-between border border-[#262630]">
                    <div className="flex justify-between items-center pt-1">
                      <span className="font-serif-editorial text-[10px] font-bold text-[#C9A96E]">11:11</span>
                      <div className="w-2.5 h-1.5 border border-[#A19E95] rounded-xs" />
                    </div>

                    <div className="my-auto text-center py-2">
                      <div className="w-8 h-8 rounded-full border border-[#C9A96E]/60 bg-[#C9A96E]/10 mx-auto mb-2 flex items-center justify-center">
                        <span className="font-serif text-[10px] text-[#C9A96E]">✦</span>
                      </div>
                      <p className="font-serif-editorial text-xs text-[#F5F2EB] font-medium leading-tight">
                        Wish. Built.
                      </p>
                    </div>

                    <div className="w-full py-1.5 bg-[#C9A96E] text-[#070709] text-[7px] font-semibold tracking-widest text-center uppercase font-sans rounded-full">
                      Explore
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT EDGE VERTICAL ACCENT TEXT */}
              <div className="hidden xl:flex flex-col items-start absolute -right-16 top-1/4 select-none">
                <div className="w-8 h-[1px] bg-[#C9A96E] mb-4" />
                <span className="font-sans text-[9px] tracking-[0.28em] text-[#6E6B64] uppercase leading-relaxed font-semibold">
                  DIGITAL
                  <br />
                  BEYOND
                  <br />
                  POSSIBILITIES.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
