import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0C] text-white pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Top Statement Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-14 border-b border-white/10 gap-8">
          <div>
            <a href="#home" className="inline-block mb-6 select-none">
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                11n11
              </span>
            </a>
            <p className="font-display text-3xl sm:text-4xl lg:text-5xl text-white font-bold tracking-tight">
              Digital Products <span className="text-white/55">for a Modern World.</span>
            </p>
          </div>

          <a
            href="mailto:11n11company@gmail.com"
            className="group inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.14em] text-white hover:text-white/70 transition-colors pb-1 border-b border-white/50 self-start lg:self-end break-all sm:break-normal"
          >
            <span>11n11company@gmail.com</span>
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Middle 3-Column Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 py-12 border-b border-white/10">
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-white/50 block mb-4 font-bold">
              Practice
            </span>
            <p className="font-sans text-sm text-white/65 max-w-xs leading-relaxed">
              Designing and building digital experiences, products, and intelligent systems from Kochi for ambitious teams worldwide.
            </p>
          </div>

          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-white/50 block mb-4 font-bold">
              Navigation
            </span>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 max-w-xs">
              {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-sans text-sm text-white/70 hover:text-white transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-white/50 block mb-4 font-bold">
              Connect
            </span>
            <div className="flex flex-col space-y-2.5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="font-sans text-sm text-white/70 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/11n11company?stkn=MTQ3YTFxbjl0b2Jyaw=="
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm text-white/70 hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href="mailto:11n11company@gmail.com"
                className="font-sans text-sm text-white/70 hover:text-white transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 font-sans gap-2">
          <span>© {currentYear} 11 n 11 Company. All rights reserved.</span>
          <span>11 n 11 Company — Global Digital Practice</span>
        </div>
      </div>
    </footer>
  );
};
