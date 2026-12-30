import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Intro: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#F3F0E8] border-t border-[#E9E4D8]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN: Editorial Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-serif-editorial text-5xl sm:text-6xl text-[#181714] font-normal tracking-tight">
                11<span className="text-[#C5A56A]">:</span>11
              </span>
              <div className="h-8 w-[1px] bg-[#DCD5C7]" />
              <span className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A38348]">
                A MOMENT TO MAKE A WISH.
              </span>
            </div>

            <blockquote className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#181714] font-normal leading-[1.14] tracking-tight mb-8">
              “Great things{' '}
              <span className="italic font-light text-[#C5A56A]">
                begin with a simple wish.
              </span>
              ”
            </blockquote>

            <p className="font-sans text-sm sm:text-base text-[#5C5850] leading-relaxed font-normal mb-10 max-w-lg">
              Every idea starts as a wish. We turn that wish into something people can use, experience and remember.
            </p>

            <div className="flex items-center gap-8 pt-6 border-t border-[#E3DDD0]">
              <a
                href="#philosophy"
                className="group inline-flex items-center text-xs font-semibold uppercase tracking-[0.18em] text-[#181714] hover:text-[#A38348] transition-colors"
              >
                <span>Our Story</span>
                <ArrowRight
                  size={14}
                  className="ml-2 text-[#C5A56A] group-hover:translate-x-1.5 transition-transform duration-300"
                />
              </a>

              <a
                href="#process"
                className="inline-flex items-center text-xs font-medium uppercase tracking-[0.18em] text-[#8F8A7F] hover:text-[#181714] transition-colors"
              >
                <span>How We Work</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Architectural Monolith + Floating White Glass Caption */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="w-full aspect-[16/11] bg-white border border-[#EFECE4] rounded-[32px] p-3 shadow-[0_28px_65px_-18px_rgba(28,25,19,0.12)]">
              <div className="w-full h-full rounded-[22px] relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
                  alt="11:11 Architectural Monolith"
                  className="w-full h-full object-cover grayscale contrast-105 brightness-95 group-hover:scale-105 transition-all duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181714]/45 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 bg-white/92 backdrop-blur-md border border-[#F0ECE3] rounded-2xl p-5 sm:p-6 shadow-sm">
                  <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#A38348] block mb-1.5 font-semibold">
                    ORIGIN & STRUCTURE
                  </span>
                  <p className="font-serif-editorial text-xl sm:text-2xl text-[#181714] font-normal">
                    Purposeful architecture for high-growth enterprises.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
