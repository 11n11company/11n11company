import React from 'react';
import { Compass, Code2, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const Philosophy: React.FC = () => {
  const principles = [
    {
      num: '01',
      icon: <Compass size={22} strokeWidth={1.8} />,
      title: 'Thoughtful Design',
      description:
        'Every pixel and layout choice stems from clarity, functional empathy, and timeless precision.',
    },
    {
      num: '02',
      icon: <Code2 size={22} strokeWidth={1.8} />,
      title: 'Strong Engineering',
      description:
        'Clean, maintainable, high-performance codebases built to endure heavy workloads and technical evolution.',
    },
    {
      num: '03',
      icon: <TrendingUp size={22} strokeWidth={1.8} />,
      title: 'Scalable Products',
      description:
        'Architectures engineered from day one to scale user volume, transactional load, and organizational complexity.',
    },
    {
      num: '04',
      icon: <Sparkles size={22} strokeWidth={1.8} />,
      title: 'Intelligent Automation',
      description:
        'Leveraging modern AI systems and workflows to eradicate operational bottlenecks and compound business value.',
    },
  ];

  return (
    <section id="philosophy" className="py-24 sm:py-32 bg-white border-t border-[#E6E8ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] block mb-4">
            More Than Development
          </span>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0A0A0C] tracking-tight leading-[1.08] mb-6">
            We turn ideas into{' '}
            <span className="text-[#0A0A0C]">digital businesses.</span>
          </h2>
          <p className="font-sans text-base text-[#525560] leading-relaxed">
            At 11 n 11 Company, we seamlessly unify aesthetic rigor, strong systems engineering, and scalable digital solutions to transform ambitious concepts into durable, market-defining companies.
          </p>
        </motion.div>

        {/* Shared-Border 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#E6E8ED] border border-[#E6E8ED] rounded-3xl overflow-hidden shadow-[0_14px_38px_-16px_rgba(10,10,12,0.07)]">
          {principles.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group bg-white hover:bg-[#FAFAFC] p-8 sm:p-11 transition-colors duration-300 flex flex-col justify-between min-h-[220px]"
            >
              <div className="flex items-center justify-between mb-9">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] text-[#0A0A0C] group-hover:bg-[#0A0A0C] group-hover:text-white group-hover:border-[#0A0A0C] transition-colors duration-300">
                  {item.icon}
                </div>
                <span className="font-display text-2xl font-extrabold text-[#D4D7DF] group-hover:text-[#0A0A0C] transition-colors">
                  {item.num}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl text-[#0A0A0C] font-bold tracking-tight mb-2.5 group-hover:text-[#0A0A0C] transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-[#525560] leading-relaxed max-w-md">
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
