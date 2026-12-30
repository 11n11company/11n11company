import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/logo.png';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F3F0E8] border-t border-[#E6E0D4] pt-20 pb-12">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Statement Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-14 border-b border-[#E3DDD0] gap-8">
          <div>
            <a href="#home" className="inline-block group mb-5">
              <img
                src={logoImg}
                alt="11 n 11 company"
                className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>
            <p className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#181714] font-normal tracking-tight">
              Make a Wish. <span className="italic font-light text-[#C5A56A]">We Build It.</span>
            </p>
          </div>

          <a
            href="mailto:11n11company@gmail.com"
            className="group inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.18em] text-[#A38348] hover:text-[#181714] transition-colors pb-1 border-b border-[#C5A56A]/50 self-start lg:self-end"
          >
            <span>11n11company@gmail.com</span>
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Middle 3-Column Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 py-12 border-b border-[#E3DDD0]">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A38348] block mb-4 font-semibold">
              Practice
            </span>
            <p className="font-sans text-xs text-[#5C5850] max-w-xs leading-relaxed">
              Designing and building digital experiences, products, and intelligent systems from Kochi for ambitious teams worldwide.
            </p>
          </div>

          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A38348] block mb-4 font-semibold">
              Navigation
            </span>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 max-w-xs">
              {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-sans text-xs text-[#5C5850] hover:text-[#181714] transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A38348] block mb-4 font-semibold">
              Connect
            </span>
            <div className="flex flex-col space-y-2.5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="font-sans text-xs text-[#5C5850] hover:text-[#181714] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/11n11company?stkn=MTQ3YTFxbjl0b2Jyaw=="
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs text-[#5C5850] hover:text-[#181714] transition-colors"
              >
                Instagram
              </a>
              <a
                href="mailto:11n11company@gmail.com"
                className="font-sans text-xs text-[#5C5850] hover:text-[#181714] transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8F8A7F] font-sans gap-2">
          <span>© {currentYear} 11 n 11 company. All rights reserved.</span>
          <span>11 n 11 Company — Global Digital Practice</span>
        </div>
      </div>
    </footer>
  );
};
