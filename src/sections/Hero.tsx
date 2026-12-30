import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import heroWaves from '../assets/hero-waves.jpg';

interface HeroProps {
  onOpenContactModal?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const stats = [
    { value: '20+', label: 'Projects Delivered' },
    { value: '10+', label: 'Happy Clients' },
    { value: '5+', label: 'Products & Platforms' },
    { value: '3+', label: 'Years of Experience' },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[76vh] lg:min-h-[640px] bg-[#08080A] text-white flex flex-col justify-between overflow-hidden pt-28 sm:pt-32 pb-10 sm:pb-12"
    >
      {/* Sculptural Dark Glass Arcs Background with Seamless Looping Motion */}
      <motion.img
        src={heroWaves}
        alt=""
        aria-hidden="true"
        initial={{ scale: 1.06, x: 0, y: 0, rotate: 0 }}
        animate={{
          scale: [1.06, 1.12, 1.08, 1.06],
          x: [0, -18, 10, 0],
          y: [0, -12, 8, 0],
          rotate: [0, 1.6, -0.8, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[78%_35%] opacity-95 will-change-transform"
      />

      {/* Ambient Silver Rim-Light Pulse */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.12, 0.32, 0.12],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -right-24 top-1/4 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,rgba(228,228,231,0.06)_45%,transparent_70%)] blur-3xl will-change-transform"
      />

      {/* Slow Sweeping Glass Specular Shimmer */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: ['-120%', '220%'],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 2,
        }}
        className="pointer-events-none absolute inset-y-0 left-1/3 w-[320px] -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent will-change-transform"
      />

      {/* Soft ambient light sheen & dark gradient for exact contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08080A]/75 to-transparent"
      />

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 w-full relative z-10 flex-1 flex flex-col justify-center py-6 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="w-6 h-[1.5px] bg-white/75 shrink-0" />
            <span className="font-sans text-sm sm:text-base font-bold tracking-[0.22em] text-white">
              11n11 COMPANY
            </span>
          </div>

          {/* Bold Display Headline */}
          <h1 className="font-display text-[36px] sm:text-[58px] lg:text-[68px] font-semibold text-white leading-[1.08] tracking-[-0.03em] mb-5">
            Digital Products
            <br />
            for a Modern World.
          </h1>

          {/* Subtitle */}
          <p className="font-sans text-sm sm:text-[15px] text-white/75 max-w-[420px] leading-[1.6] font-normal mb-8">
            We build web, mobile, and AI-powered solutions that help businesses grow, automate, and scale.
          </p>

          {/* Dual Pill CTAs */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center bg-white text-[#08080A] px-6 py-3 sm:py-2.5 rounded-full text-xs font-semibold hover:bg-zinc-200 transition-all duration-300 active:scale-95"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight size={13} className="ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center bg-transparent text-white border border-white/30 px-6 py-3 sm:py-2.5 rounded-full text-xs font-semibold hover:bg-white/10 hover:border-white/60 transition-all duration-300"
            >
              Our Services
            </a>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM 4-COLUMN STATS STRIP */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 w-full relative z-10 mt-8 sm:mt-10"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col ${
                idx !== 0 ? 'lg:border-l lg:border-white/20 lg:pl-10' : ''
              }`}
            >
              <span className="font-display text-2xl sm:text-[32px] font-semibold text-white leading-none tracking-tight mb-1.5">
                {stat.value}
              </span>
              <span className="font-sans text-xs text-white/70 font-normal">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
