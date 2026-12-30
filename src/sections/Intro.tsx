import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Intro: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#F7F8FA] border-t border-[#E6E8ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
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
              <span className="font-display text-5xl sm:text-6xl text-[#0A0A0C] font-extrabold tracking-tight">
                11<span className="text-[#ED0E1F]">:</span>11
              </span>
              <div className="h-8 w-[1px] bg-[#D4D7DF]" />
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#ED0E1F]">
                A Moment to Make a Wish
              </span>
            </div>

            <blockquote className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0C] font-extrabold leading-[1.12] tracking-tight mb-7">
              Great things{' '}
              <span className="text-[#ED0E1F]">
                begin with a simple wish.
              </span>
            </blockquote>

            <p className="font-sans text-base text-[#525560] leading-relaxed mb-10 max-w-lg">
              Every idea starts as a wish. We turn that wish into something people can use, experience and remember.
            </p>

            <div className="flex items-center gap-8 pt-6 border-t border-[#E6E8ED]">
              <a
                href="#philosophy"
                className="group inline-flex items-center text-xs font-bold uppercase tracking-[0.14em] text-[#0A0A0C] hover:text-[#ED0E1F] transition-colors"
              >
                <span>Our Story</span>
                <ArrowRight
                  size={14}
                  className="ml-2 text-[#ED0E1F] group-hover:translate-x-1.5 transition-transform duration-300"
                />
              </a>

              <a
                href="#process"
                className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.14em] text-[#7A7E89] hover:text-[#0A0A0C] transition-colors"
              >
                <span>How We Work</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Architectural Monolith Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="w-full aspect-[16/11] bg-white border border-[#E6E8ED] rounded-3xl p-3 shadow-[0_20px_50px_-16px_rgba(10,10,12,0.10)]">
              <div className="w-full h-full rounded-2xl relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
                  alt="11:11 Architectural Monolith"
                  className="w-full h-full object-cover grayscale contrast-115 brightness-90 group-hover:scale-105 transition-all duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/65 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border border-[#E6E8ED] rounded-2xl p-5 sm:p-6 shadow-sm">
                  <span className="text-[10px] uppercase tracking-[0.22em] font-sans text-[#ED0E1F] block mb-1 font-bold">
                    Origin & Structure
                  </span>
                  <p className="font-display text-xl sm:text-2xl text-[#0A0A0C] font-bold tracking-tight">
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
