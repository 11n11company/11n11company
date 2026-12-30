import React from 'react';
import { Compass, Code2, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const Philosophy: React.FC = () => {
  const principles = [
    {
      num: '01',
      icon: <Compass size={22} strokeWidth={1.35} />,
      title: 'Thoughtful Design',
      description:
        'Every pixel and layout choice stems from clarity, functional empathy, and timeless editorial restraint.',
    },
    {
      num: '02',
      icon: <Code2 size={22} strokeWidth={1.35} />,
      title: 'Strong Engineering',
      description:
        'Clean, maintainable, high-performance codebases built to endure heavy workloads and technical evolution.',
    },
    {
      num: '03',
      icon: <TrendingUp size={22} strokeWidth={1.35} />,
      title: 'Scalable Products',
      description:
        'Architectures engineered from day one to scale user volume, transactional load, and organizational complexity.',
    },
    {
      num: '04',
      icon: <Sparkles size={22} strokeWidth={1.35} />,
      title: 'Intelligent Automation',
      description:
        'Leveraging modern AI systems and workflows to eradicate operational bottlenecks and compound business value.',
    },
  ];

  return (
    <section id="philosophy" className="py-24 sm:py-32 bg-[#F8F6F1] border-t border-[#E9E4D8]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#A38348] block mb-4">
            MORE THAN DEVELOPMENT
          </span>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[60px] font-normal text-[#181714] tracking-tight leading-[1.08] mb-6">
            We turn ideas into{' '}
            <span className="italic font-light text-[#C5A56A]">digital businesses.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#5C5850] leading-relaxed font-normal">
            At 11 n 11 Company, we believe modern software should feel as bespoke as architectural design. We seamlessly unify aesthetic rigor, rigorous systems engineering, and scalable digital solutions to transform visionary concepts into durable, market-defining companies.
          </p>
        </motion.div>

        {/* Soft White 2x2 Floating Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#ECE7DC] border border-[#EFECE4] rounded-[32px] overflow-hidden shadow-[0_24px_60px_-18px_rgba(28,25,19,0.09)]">
          {principles.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group bg-white hover:bg-[#FDFCFA] p-8 sm:p-12 transition-colors duration-300 flex flex-col justify-between min-h-[240px]"
            >
              <div className="flex items-center justify-between mb-10">
                <div className="w-11 h-11 flex items-center justify-center rounded-2xl border border-[#EDE6D8] bg-[#FAF8F3] text-[#C5A56A] group-hover:bg-[#C5A56A] group-hover:text-white group-hover:border-[#C5A56A] transition-colors duration-300">
                  {item.icon}
                </div>
                <span className="font-serif-editorial text-3xl text-[#DDD6C7] group-hover:text-[#C5A56A] transition-colors">
                  {item.num}
                </span>
              </div>

              <div>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#181714] font-normal tracking-tight mb-3 group-hover:text-[#A38348] transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-[13px] text-[#5C5850] leading-relaxed font-normal max-w-md">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
