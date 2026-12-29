import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Intro: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#0B0B0F] border-t border-[#22222A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* LEFT AREA: 11:11 & Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col justify-between"
          >
            <div>
              {/* Large 11:11 serif branding */}
              <span className="font-serif-editorial text-5xl sm:text-6xl text-[#F5F2EB] font-normal tracking-tight block mb-4">
                11<span className="text-[#C9A96E]">:</span>11
              </span>

              {/* Sub-label */}
              <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A96E] block mb-6">
                A MOMENT TO MAKE A WISH.
              </span>

              {/* Narrative description */}
              <p className="font-sans text-sm sm:text-base text-[#A19E95] leading-relaxed font-normal mb-8 max-w-sm">
                Every idea starts as a wish. We turn that wish into something people can use, experience and remember.
              </p>
            </div>

            {/* Link: Our Story → */}
            <div className="pt-4">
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
            </div>
          </motion.div>

          {/* CENTER AREA: Large vertical divider & Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex items-center relative lg:border-l lg:border-[#22222A] lg:pl-12 xl:pl-16"
          >
            <div className="py-4">
              <span className="font-serif text-5xl sm:text-6xl text-[#C9A96E]/40 block -mb-6 select-none">
                “
              </span>
              <blockquote className="font-serif-editorial text-3xl sm:text-4xl lg:text-[40px] text-[#F5F2EB] font-normal leading-[1.18] tracking-tight">
                Great things
                <br />
                <span className="italic font-light text-[#DFC28B]">begin with a simple wish.</span>
              </blockquote>
              <div className="w-10 h-[1px] bg-[#C9A96E] mt-8" />
            </div>
          </motion.div>

          {/* RIGHT AREA: Large monochrome rectangular image / editorial card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex items-center"
          >
            <div className="w-full aspect-[4/5] bg-[#141419] border border-[#22222A] hover:border-[#C9A96E]/40 relative overflow-hidden group transition-colors duration-500">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop"
                alt="11:11 Architectural Monolith"
                className="w-full h-full object-cover grayscale contrast-125 brightness-75 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700 ease-out"
                loading="lazy"
              />
              {/* Minimalist editorial caption overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/30 to-transparent opacity-95 p-8 flex flex-col justify-end text-[#F5F2EB]">
                <span className="text-[9px] uppercase tracking-[0.25em] font-sans text-[#C9A96E]">
                  ORIGIN & STRUCTURE
                </span>
                <p className="font-serif-editorial text-xl sm:text-2xl font-light mt-1">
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
