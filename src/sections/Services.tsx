import React from 'react';
import { Globe, Smartphone, Layers, Cpu, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ServiceCard } from '../components/ServiceCard';

interface ServicesProps {
  onSelectService?: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const servicesData = [
    {
      number: '01',
      icon: <Globe size={24} strokeWidth={1.35} />,
      title: 'Web Experiences',
      description:
        'Bespoke digital flagships, brand platforms, and high-performance interactive websites engineered to leave lasting impressions.',
    },
    {
      number: '02',
      icon: <Smartphone size={24} strokeWidth={1.35} />,
      title: 'Mobile Applications',
      description:
        'Intuitive iOS and Android applications created with meticulous gesture design, fluid transitions, and rock-solid native architectures.',
    },
    {
      number: '03',
      icon: <Layers size={24} strokeWidth={1.35} />,
      title: 'SaaS Products',
      description:
        'Complex web platforms, dashboards, and scalable multi-tenant software systems designed for optimal user retention and velocity.',
    },
    {
      number: '04',
      icon: <Cpu size={24} strokeWidth={1.35} />,
      title: 'AI & Automation',
      description:
        'Intelligent agent workflows, custom LLM interfaces, and autonomous business processes that scale operational output effortlessly.',
    },
  ];

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#070709] border-t border-[#22222A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A96E] block mb-3">
              SERVICES
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F5F2EB] tracking-tight">
              What We Build
            </h2>
          </div>

          <div>
            <a
              href="#contact"
              className="group inline-flex items-center text-xs font-medium uppercase tracking-[0.16em] text-[#F5F2EB] hover:text-[#C9A96E] transition-colors pb-1 border-b border-[#C9A96E]"
            >
              <span>Explore All Services</span>
              <ArrowRight
                size={14}
                className="ml-2 text-[#C9A96E] group-hover:translate-x-1 transition-transform duration-300"
              />
            </a>
          </div>
        </motion.div>

        {/* Exactly 4 Horizontally Arranged Cards on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <ServiceCard
                number={service.number}
                icon={service.icon}
                title={service.title}
                description={service.description}
                onSelect={() => onSelectService?.(service.title)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
