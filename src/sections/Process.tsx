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
        'High-fidelity layouts, tactile interaction states, and comprehensive design systems.',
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
        'Continuous performance iteration, intelligent automations, and compounding release cycles.',
    },
  ];

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#F7F8FA] border-t border-[#E6E8ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#ED0E1F] block mb-3">
              Our Process
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0A0A0C] tracking-tight leading-tight">
              From wish <span className="text-[#ED0E1F]">to reality.</span>
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-3 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#525560] bg-white border border-[#E6E8ED] px-4 py-2 rounded-full shadow-sm">
            <span>Wish</span>
            <ArrowRight size={12} className="text-[#ED0E1F]" />
            <span>Design</span>
            <ArrowRight size={12} className="text-[#ED0E1F]" />
            <span>Build</span>
            <ArrowRight size={12} className="text-[#ED0E1F]" />
            <span className="text-[#ED0E1F]">Happen</span>
          </div>
        </motion.div>

        {/* Connected Horizontal Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-6 right-6 h-[2px] bg-gradient-to-r from-[#ED0E1F] via-[#E6E8ED] to-[#ED0E1F]"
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
                <div className="w-12 h-12 rounded-full bg-white border-2 border-[#ED0E1F] group-hover:bg-[#ED0E1F] group-hover:text-white text-[#ED0E1F] flex items-center justify-center font-display text-sm font-extrabold mb-7 transition-all duration-300 shadow-sm">
                  {step.number}
                </div>

                <div className="bg-white border border-[#E6E8ED] group-hover:border-[#ED0E1F] rounded-2xl p-7 flex-1 transition-all duration-300 shadow-[0_10px_28px_-14px_rgba(10,10,12,0.07)]">
                  <h3 className="font-display text-2xl text-[#0A0A0C] font-bold tracking-tight mb-2.5 group-hover:text-[#ED0E1F] transition-colors">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-[#525560] leading-relaxed">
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
