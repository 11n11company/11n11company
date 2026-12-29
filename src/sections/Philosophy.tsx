import React from 'react';
import { Compass, Code2, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const Philosophy: React.FC = () => {
  const principles = [
    {
      icon: <Compass size={22} strokeWidth={1.35} />,
      title: 'Thoughtful Design',
      description:
        'Every pixel and layout choice stems from clarity, functional empathy, and timeless editorial restraint.',
    },
    {
      icon: <Code2 size={22} strokeWidth={1.35} />,
      title: 'Strong Engineering',
      description:
        'Clean, maintainable, high-performance codebases built to endure heavy workloads and technical evolution.',
    },
    {
      icon: <TrendingUp size={22} strokeWidth={1.35} />,
      title: 'Scalable Products',
      description:
        'Architectures engineered from day one to scale user volume, transactional load, and organizational complexity.',
    },
    {
      icon: <Sparkles size={22} strokeWidth={1.35} />,
      title: 'Intelligent Automation',
      description:
        'Leveraging modern AI systems and workflows to eradicate operational bottlenecks and compound business value.',
    },
  ];

  return (
    <section id="philosophy" className="py-24 sm:py-32 bg-[#070709] border-t border-[#22222A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* TOP SPLIT: Heading vs Paragraph with vertical divider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-20 border-b border-[#22222A]"
        >
          {/* Left Column: Small label & Large Heading */}
          <div className="lg:col-span-6">
            <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A96E] block mb-4">
              MORE THAN DEVELOPMENT
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[58px] font-normal text-[#F5F2EB] tracking-tight leading-[1.08]">
              We turn ideas into
              <br />
              <span className="italic font-light text-[#DFC28B]">digital businesses.</span>
            </h2>
          </div>

          {/* Center Vertical Divider (Desktop) */}
          <div className="hidden lg:block lg:col-span-1 h-32 w-[1px] bg-[#22222A] mx-auto" />

          {/* Right Column: Narrative paragraph */}
          <div className="lg:col-span-5">
            <p className="font-sans text-sm sm:text-base text-[#A19E95] leading-relaxed font-normal">
              At 11 n 11 Company, we believe modern software should feel as bespoke as architectural design. We seamlessly unify aesthetic rigor, rigorous systems engineering, and scalable digital solutions to transform visionary concepts into durable, market-defining companies.
            </p>
          </div>
        </motion.div>

        {/* BELOW: Four Evenly Spaced Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pt-20">
          {principles.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col"
            >
              {/* Line icon with subtle container */}
              <div className="w-11 h-11 mb-6 flex items-center justify-center rounded-full border border-[#22222A] bg-[#0E0E12] text-[#C9A96E] group-hover:border-[#C9A96E]/60 group-hover:bg-[#C9A96E]/10 transition-colors duration-300">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="font-serif-editorial text-2xl text-[#F5F2EB] font-normal tracking-tight mb-3 group-hover:text-[#DFC28B] transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-xs text-[#A19E95] leading-relaxed font-normal">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
