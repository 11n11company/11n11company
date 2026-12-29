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
    <section id="philosophy" className="py-24 sm:py-32 bg-[#070709] border-t border-[#22222A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Centered Header Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A96E] block mb-4">
            MORE THAN DEVELOPMENT
          </span>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[60px] font-normal text-[#F5F2EB] tracking-tight leading-[1.08] mb-6">
            We turn ideas into{' '}
            <span className="italic font-light text-[#DFC28B]">digital businesses.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#A19E95] leading-relaxed font-normal">
            At 11 n 11 Company, we believe modern software should feel as bespoke as architectural design. We seamlessly unify aesthetic rigor, rigorous systems engineering, and scalable digital solutions to transform visionary concepts into durable, market-defining companies.
          </p>
        </motion.div>

        {/* Shared-Border 2x2 Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#22222A] border border-[#22222A] rounded-2xl overflow-hidden">
          {principles.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group bg-[#0B0B0F] hover:bg-[#111116] p-8 sm:p-12 transition-colors duration-300 flex flex-col justify-between min-h-[240px]"
            >
              <div className="flex items-center justify-between mb-10">
                <div className="w-11 h-11 flex items-center justify-center rounded-xl border border-[#22222A] bg-[#141419] text-[#C9A96E] group-hover:border-[#C9A96E]/60 group-hover:bg-[#C9A96E]/10 transition-colors duration-300">
                  {item.icon}
                </div>
                <span className="font-serif-editorial text-3xl text-[#2E2E38] group-hover:text-[#C9A96E] transition-colors">
                  {item.num}
                </span>
              </div>

              <div>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#F5F2EB] font-normal tracking-tight mb-3 group-hover:text-[#DFC28B] transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-[13px] text-[#A19E95] leading-relaxed font-normal max-w-md">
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
