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
      tag: 'Flagships & Brand',
      span: 'lg:col-span-7',
      icon: <Globe size={22} strokeWidth={1.35} />,
      title: 'Web Experiences',
      description:
        'Bespoke digital flagships, brand platforms, and high-performance interactive websites engineered to leave lasting impressions.',
    },
    {
      number: '02',
      tag: 'iOS & Android',
      span: 'lg:col-span-5',
      icon: <Smartphone size={22} strokeWidth={1.35} />,
      title: 'Mobile Applications',
      description:
        'Intuitive iOS and Android applications created with meticulous gesture design, fluid transitions, and rock-solid native architectures.',
    },
    {
      number: '03',
      tag: 'Cloud Platforms',
      span: 'lg:col-span-5',
      icon: <Layers size={22} strokeWidth={1.35} />,
      title: 'SaaS Products',
      description:
        'Complex web platforms, dashboards, and scalable multi-tenant software systems designed for optimal user retention and velocity.',
    },
    {
      number: '04',
      tag: 'LLM & Agents',
      span: 'lg:col-span-7',
      icon: <Cpu size={22} strokeWidth={1.35} />,
      title: 'AI & Automation',
      description:
        'Intelligent agent workflows, custom LLM interfaces, and autonomous business processes that scale operational output effortlessly.',
    },
  ];

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#F8F6F1] border-t border-[#E9E4D8]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#A38348] block mb-3">
              CAPABILITIES
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#181714] tracking-tight">
              What We Build
            </h2>
          </div>

          <div>
            <a
              href="#contact"
              className="group inline-flex items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#181714] hover:text-[#A38348] transition-colors pb-1 border-b border-[#C5A56A]"
            >
              <span>Explore All Services</span>
              <ArrowRight
                size={14}
                className="ml-2 text-[#C5A56A] group-hover:translate-x-1 transition-transform duration-300"
              />
            </a>
          </div>
        </motion.div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {servicesData.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={service.span}
            >
              <ServiceCard
                number={service.number}
                tag={service.tag}
                icon={service.icon}
                title={service.title}
                description={service.description}
                className="h-full min-h-[290px]"
                onSelect={() => onSelectService?.(service.title)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
