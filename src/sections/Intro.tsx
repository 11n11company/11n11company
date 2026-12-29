import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Intro: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#0B0B0F] border-t border-[#22222A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN: Editorial Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-serif-editorial text-5xl sm:text-6xl text-[#F5F2EB] font-normal tracking-tight">
                11<span className="text-[#C9A96E]">:</span>11
              </span>
              <div className="h-8 w-[1px] bg-[#22222A]" />
              <span className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C9A96E]">
                A MOMENT TO MAKE A WISH.
              </span>
            </div>

            <blockquote className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#F5F2EB] font-normal leading-[1.14] tracking-tight mb-8">
              “Great things{' '}
              <span className="italic font-light text-[#DFC28B]">
                begin with a simple wish.
              </span>
              ”
            </blockquote>

            <p className="font-sans text-sm sm:text-base text-[#A19E95] leading-relaxed font-normal mb-10 max-w-lg">
              Every idea starts as a wish. We turn that wish into something people can use, experience and remember.
            </p>

            <div className="flex items-center gap-8 pt-6 border-t border-[#22222A]">
              <a
                href="#philosophy"
                className="group inline-flex items-center text-xs font-medium uppercase tracking-[0.18em] text-[#F5F2EB] hover:text-[#C9A96E] transition-colors"
              >
                <span>Our Story</span>
                <ArrowRight
                  size={14}
                  className="ml-2 text-[#C9A96E] group-hover:translate-x-1.5 transition-transform duration-300"
                />
              </a>

              <a
                href="#process"
                className="inline-flex items-center text-xs font-medium uppercase tracking-[0.18em] text-[#6E6B64] hover:text-[#F5F2EB] transition-colors"
              >
                <span>How We Work</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Landscape Architectural Monolith + Caption */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="w-full aspect-[16/11] bg-[#141419] border border-[#22222A] hover:border-[#C9A96E]/45 rounded-2xl relative overflow-hidden group transition-colors duration-500">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
                alt="11:11 Architectural Monolith"
                className="w-full h-full object-cover grayscale contrast-125 brightness-75 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/35 to-transparent" />

              {/* Floating Glass Caption */}
              <div className="absolute bottom-5 left-5 right-5 bg-[#0E0E12]/80 backdrop-blur-md border border-[#2A2A34] rounded-xl p-5 sm:p-6">
                <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#C9A96E] block mb-1.5">
                  ORIGIN & STRUCTURE
                </span>
                <p className="font-serif-editorial text-xl sm:text-2xl text-[#F5F2EB] font-light">
                  Purposeful architecture for high-growth enterprises.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
