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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A96E] block mb-3">
            OUR PROCESS
          </span>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F5F2EB] tracking-tight leading-tight">
            From wish
            <br />
            <span className="italic font-light text-[#DFC28B]">to reality.</span>
          </h2>
        </motion.div>

        {/* Horizontal Process Steps + Far-Right Vertical Typography */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
          {/* Four Process Steps: 10 columns on xl */}
          <div className="xl:col-span-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col justify-between pr-4 group"
              >
                <div>
                  {/* Step Number */}
                  <span className="font-serif-editorial text-4xl sm:text-5xl text-[#C9A96E] font-light block mb-4 group-hover:translate-x-0.5 transition-transform duration-300">
                    {step.number}
                  </span>

                  {/* Step Heading */}
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#F5F2EB] font-normal tracking-tight mb-3">
                    {step.title}
                  </h3>

                  {/* Short description */}
                  <p className="font-sans text-xs text-[#A19E95] leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>

                {/* Connecting arrow (for steps 1, 2, 3 on desktop) */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex items-center absolute -right-4 top-6 text-[#C9A96E]/35">
                    <ArrowRight size={18} strokeWidth={1.25} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Far-Right Vertical Typography: 2 columns on xl */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="xl:col-span-2 hidden xl:flex flex-col justify-between border-l border-[#22222A] pl-8 h-full min-h-[220px]"
          >
            <span className="text-[10px] tracking-[0.25em] uppercase font-sans text-[#6E6B64] font-medium">
              TRAJECTORY
            </span>
            <div className="font-sans text-xs font-medium tracking-[0.25em] text-[#A19E95] uppercase space-y-3 leading-relaxed">
              <p>WISH.</p>
              <p>DESIGN.</p>
              <p>BUILD.</p>
              <p className="font-bold text-[#C9A96E]">HAPPEN.</p>
            </div>
            <div className="w-6 h-[1px] bg-[#C9A96E]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
