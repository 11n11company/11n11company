import React from 'react';
import logoImg from '../assets/logo.png';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050507] border-t border-[#22222A] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          {/* LEFT: Logo & Copyright */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <a href="#home" className="inline-block group mb-4">
                <img
                  src={logoImg}
                  alt="11 n 11 company"
                  className="h-12 sm:h-14 w-auto object-contain brightness-0 invert opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                />
              </a>
              <p className="font-sans text-xs text-[#A19E95] max-w-xs leading-relaxed">
                Designing and building digital experiences, products, and intelligent systems.
              </p>
            </div>
            <p className="font-sans text-xs text-[#6E6B64] mt-8 md:mt-0">
              © {currentYear} 11 n 11 company. All rights reserved.
            </p>
          </div>

          {/* CENTER: Navigation Links */}
          <div className="md:col-span-4 flex flex-col md:items-center">
            <div className="flex flex-col space-y-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#C9A96E] mb-1 font-medium">
                Navigation
              </span>
              {['Home', 'Services', 'Projects', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-sans text-xs sm:text-[13px] text-[#A19E95] hover:text-[#F5F2EB] transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT: Social & Closing phrase */}
          <div className="md:col-span-4 flex flex-col justify-between md:items-end">
            <div className="flex flex-col md:items-end space-y-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#C9A96E] mb-1 font-medium">
                Connect
              </span>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="font-sans text-xs sm:text-[13px] text-[#A19E95] hover:text-[#F5F2EB] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/11n11company?stkn=MTQ3YTFxbjl0b2Jyaw=="
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs sm:text-[13px] text-[#A19E95] hover:text-[#F5F2EB] transition-colors"
              >
                Instagram
              </a>
              <a
                href="mailto:11n11company@gmail.com"
                className="font-sans text-xs sm:text-[13px] text-[#A19E95] hover:text-[#F5F2EB] transition-colors"
              >
                Email
              </a>
            </div>

            <div className="mt-8 md:mt-0 text-left md:text-right">
              <p className="font-serif-editorial text-lg sm:text-xl text-[#F5F2EB] italic">
                Make a Wish. <span className="text-[#C9A96E]">We Make It Happen.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom divider line */}
        <div className="border-t border-[#1A1A20] pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#6E6B64] font-sans">
          <span>Crafted with editorial precision for the modern web.</span>
          <span className="mt-2 sm:mt-0 text-[#A19E95]/70">11 n 11 Company — Global Digital Practice</span>
        </div>
      </div>
    </footer>
  );
};
