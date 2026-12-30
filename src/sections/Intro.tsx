import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Intro: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0C] block mb-4">
              ABOUT 11N11
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0A0A0C] leading-[1.16] tracking-[-0.025em]">
              A technology company that builds, designs and ships digital solutions.
            </h2>
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:col-start-8 lg:pt-7 flex flex-col items-start"
          >
            <p className="font-sans text-sm sm:text-[15px] text-[#3F434D] leading-[1.7] mb-8">
              11N11 is a product and technology company focused on building impactful digital experiences. From idea to execution, we create solutions that are reliable, scalable, and designed for real-world use.
            </p>

            <a
              href="#philosophy"
              className="group inline-flex items-center justify-center bg-[#F4F4F5] text-[#0A0A0C] px-6 py-3 rounded-full text-xs sm:text-[13px] font-semibold hover:bg-[#0A0A0C] hover:text-white transition-all duration-300"
            >
              <span>More About Us</span>
              <ArrowUpRight size={14} className="ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
