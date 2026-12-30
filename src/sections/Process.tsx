import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Discover',
      description:
        'Deconstruct your ambition, identify market moats, and formalize product architecture.',
    },
    {
      number: '02',
      title: 'Design',
      description:
        'High-fidelity editorial layouts, tactile interaction states, and comprehensive design systems.',
    },
    {
      number: '03',
      title: 'Build',
      description:
        'Bulletproof full-stack engineering with optimized frontend speed and scalable cloud APIs.',
    },
    {
      number: '04',
      title: 'Grow',
      description:
        'Continuous performance iteration, intelligent automations, and compounding feature release cycles.',
    },
  ];

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#F3F0E8] border-t border-[#E9E4D8]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#A38348] block mb-3">
              OUR PROCESS
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#181714] tracking-tight leading-tight">
              From wish{' '}
              <span className="italic font-light text-[#C5A56A]">to reality.</span>
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#5C5850] bg-white border border-[#EAE5DA] px-4 py-2 rounded-full shadow-sm">
            <span>Wish</span>
            <ArrowRight size={11} className="text-[#C5A56A]" />
            <span>Design</span>
            <ArrowRight size={11} className="text-[#C5A56A]" />
            <span>Build</span>
            <ArrowRight size={11} className="text-[#C5A56A]" />
            <span className="text-[#A38348] font-semibold">Happen</span>
          </div>
        </motion.div>

        {/* Connected Horizontal Timeline Track */}
        <div className="relative">
          {/* Continuous Gold Hairline Connector (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-6 right-6 h-[1px] bg-gradient-to-r from-[#C5A56A]/70 via-[#DDD6C7] to-[#C5A56A]/70"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col"
              >
                {/* Node Circle */}
                <div className="w-12 h-12 rounded-full bg-white border border-[#E6DFD0] group-hover:bg-[#C5A56A] group-hover:border-[#C5A56A] group-hover:text-white text-[#A38348] flex items-center justify-center font-mono text-xs font-semibold mb-7 transition-all duration-300 shadow-[0_6px_16px_-4px_rgba(28,25,19,0.08)]">
                  {step.number}
                </div>

                {/* Card Body */}
                <div className="bg-white border border-[#EFECE4] group-hover:border-[#C5A56A]/55 rounded-[24px] p-7 flex-1 transition-all duration-300 shadow-[0_18px_45px_-16px_rgba(28,25,19,0.07)]">
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#181714] font-normal tracking-tight mb-3 group-hover:text-[#A38348] transition-colors">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-[#5C5850] leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
