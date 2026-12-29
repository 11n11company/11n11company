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
    <section id="process" className="py-24 sm:py-32 bg-[#0B0B0F] border-t border-[#22222A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A96E] block mb-3">
              OUR PROCESS
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F5F2EB] tracking-tight leading-tight">
              From wish{' '}
              <span className="italic font-light text-[#DFC28B]">to reality.</span>
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#A19E95] bg-[#141419] border border-[#22222A] px-4 py-2 rounded-full">
            <span>Wish</span>
            <ArrowRight size={11} className="text-[#C9A96E]" />
            <span>Design</span>
            <ArrowRight size={11} className="text-[#C9A96E]" />
            <span>Build</span>
            <ArrowRight size={11} className="text-[#C9A96E]" />
            <span className="text-[#C9A96E] font-semibold">Happen</span>
          </div>
        </motion.div>

        {/* Connected Horizontal Timeline Track */}
        <div className="relative">
          {/* Continuous Gold Hairline Connector (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-6 right-6 h-[1px] bg-gradient-to-r from-[#C9A96E]/60 via-[#2E2E38] to-[#C9A96E]/60"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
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
                <div className="w-12 h-12 rounded-full bg-[#0E0E12] border border-[#C9A96E]/50 group-hover:bg-[#C9A96E] group-hover:text-[#070709] text-[#C9A96E] flex items-center justify-center font-mono text-xs font-semibold mb-7 transition-all duration-300 shadow-[0_0_20px_rgba(201,169,110,0.1)]">
                  {step.number}
                </div>

                {/* Card Body */}
                <div className="bg-[#0E0E12] border border-[#22222A] group-hover:border-[#C9A96E]/40 rounded-2xl p-7 flex-1 transition-colors duration-300">
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#F5F2EB] font-normal tracking-tight mb-3 group-hover:text-[#DFC28B] transition-colors">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-[#A19E95] leading-relaxed font-normal">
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
