import React from 'react';
import {
  ArrowRight,
  Play,
  Star,
  Code2,
  Smartphone,
  Layers,
  Cpu,
  Cloud,
  Rocket,
  Users,
} from 'lucide-react';
import { motion } from 'framer-motion';
import heroGlobe from '../assets/hero-globe.jpg';

interface HeroProps {
  onOpenContactModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContactModal }) => {
  const floatingBadges = [
    {
      label: 'Web',
      icon: <Code2 size={18} strokeWidth={2} className="text-[#ED0E1F]" />,
      position: 'top-[6%] left-[2%] sm:left-[6%]',
      delay: 0.25,
    },
    {
      label: 'Mobile',
      icon: <Smartphone size={18} strokeWidth={2} className="text-[#ED0E1F]" />,
      position: 'top-[4%] right-[2%] sm:right-[4%]',
      delay: 0.32,
    },
    {
      label: 'SaaS',
      icon: <Layers size={18} strokeWidth={2} className="text-[#ED0E1F]" />,
      position: 'top-[42%] -left-1 sm:left-[-2%]',
      delay: 0.38,
    },
    {
      label: 'AI',
      icon: <Cpu size={18} strokeWidth={2} className="text-[#ED0E1F]" />,
      position: 'top-[40%] -right-1 sm:right-[-2%]',
      delay: 0.44,
    },
    {
      label: 'Cloud',
      icon: <Cloud size={18} strokeWidth={2} className="text-[#ED0E1F]" />,
      position: 'bottom-[10%] left-[2%] sm:left-[4%]',
      delay: 0.5,
    },
    {
      label: 'Products',
      icon: <Rocket size={18} strokeWidth={2} className="text-[#ED0E1F]" />,
      position: 'bottom-[10%] right-[0%] sm:right-[2%]',
      delay: 0.56,
    },
  ];

  const stats = [
    {
      icon: <Code2 size={26} strokeWidth={1.8} className="text-[#ED0E1F]" />,
      value: '10+',
      label: 'Projects Delivered',
    },
    {
      icon: <Users size={26} strokeWidth={1.8} className="text-[#ED0E1F]" />,
      value: '5+',
      label: 'Happy Clients',
    },
    {
      icon: <Layers size={26} strokeWidth={1.8} className="text-[#ED0E1F]" />,
      value: '6+',
      label: 'Product Domains',
    },
    {
      icon: <Rocket size={26} strokeWidth={1.8} className="text-[#ED0E1F]" />,
      value: '100%',
      label: 'Client Focused',
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 sm:pt-32 lg:pt-36 pb-16 flex flex-col justify-between overflow-hidden bg-white"
    >
      {/* Very subtle ambient texture / concentric guide rings behind globe */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 w-full flex-1 flex flex-col justify-center">
        {/* MAIN 2-COLUMN SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mb-14 lg:mb-16">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start z-10"
          >
            {/* Eyebrow Pill with Red Star */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F7F8FA] border border-[#ECEEF2] mb-8">
              <Star size={14} className="text-[#ED0E1F] fill-[#ED0E1F] shrink-0" />
              <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#0A0A0C]">
                11 N 11 COMPANY
              </span>
            </div>

            {/* Bold Geometric Headline */}
            <h1 className="font-display text-[48px] sm:text-[62px] lg:text-[72px] xl:text-[76px] font-extrabold text-[#0A0A0C] leading-[1.04] tracking-[-0.03em] mb-6">
              Make a Wish.
              <br />
              We <span className="text-[#ED0E1F]">Build It.</span>
            </h1>

            {/* Subtitle */}
            <p className="font-sans text-base sm:text-[17px] text-[#3F434D] max-w-[490px] leading-[1.6] font-normal mb-10">
              We design and build digital experiences, products, and intelligent systems that turn ambitious ideas into reality — from first wish to live product.
            </p>

            {/* Dual Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenContactModal}
                className="group inline-flex items-center justify-center bg-[#ED0E1F] text-white px-7 sm:px-8 py-4 rounded-full text-sm font-semibold hover:bg-[#D10A19] transition-all duration-300 shadow-[0_14px_30px_-8px_rgba(237,14,31,0.5)] hover:shadow-[0_18px_36px_-8px_rgba(237,14,31,0.65)] cursor-pointer active:scale-95"
              >
                <span>Start a Project</span>
                <ArrowRight size={16} className="ml-2.5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <a
                href="#projects"
                className="group inline-flex items-center justify-center bg-white text-[#0A0A0C] border border-[#17171B] px-7 sm:px-8 py-4 rounded-full text-sm font-semibold hover:bg-[#0A0A0C] hover:text-white transition-all duration-300 cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border-[1.5px] border-current mr-2.5">
                  <Play size={10} className="fill-current ml-0.5" />
                </span>
                <span>View Our Work</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 3D DOTTED GLOBE + 6 FLOATING WHITE PILL BADGES */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[360px] sm:min-h-[460px]"
          >
            {/* Subtle concentric background ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full border border-[#F0F1F5]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[460px] h-[460px] sm:w-[560px] sm:h-[560px] rounded-full border border-[#F5F6F9] hidden sm:block"
            />

            {/* Globe Render */}
            <div className="relative w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[460px] mx-auto">
              <img
                src={heroGlobe}
                alt="11 n 11 Global Digital Network"
                className="w-full h-auto object-contain mix-blend-multiply select-none pointer-events-none"
              />

              {/* 6 Floating Capability Pill Badges */}
              {floatingBadges.map((badge) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, y: 12, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.55, delay: badge.delay, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute ${badge.position} z-20 inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#ECEEF2] shadow-[0_14px_34px_-10px_rgba(10,10,12,0.14),0_2px_6px_rgba(10,10,12,0.04)] hover:-translate-y-0.5 hover:border-[#FECDD3] transition-all duration-300`}
                >
                  {badge.icon}
                  <span className="font-sans text-xs sm:text-sm font-bold text-[#0A0A0C] whitespace-nowrap">
                    {badge.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* BOTTOM 4-COLUMN STATS BAR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="w-full bg-white border border-[#E6E8ED] rounded-2xl px-6 sm:px-10 py-6 sm:py-7 shadow-[0_10px_30px_-15px_rgba(10,10,12,0.07)]"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex items-center gap-4 lg:justify-center ${
                  idx !== 0 ? 'lg:border-l lg:border-[#E6E8ED]' : ''
                }`}
              >
                <div className="shrink-0">{stat.icon}</div>
                <div className="flex flex-col leading-tight">
                  <span className="font-display text-2xl sm:text-[28px] font-extrabold text-[#0A0A0C] tracking-tight">
                    {stat.value}
                  </span>
                  <span className="font-sans text-xs sm:text-[13px] text-[#525560] font-medium mt-0.5">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
