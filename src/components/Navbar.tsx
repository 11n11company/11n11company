import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenContactModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContactModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const sections = ['home', 'about', 'services', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 140;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-[#E6E8ED] shadow-[0_6px_24px_-12px_rgba(10,10,12,0.08)] py-3.5'
          : 'bg-white/95 backdrop-blur-sm border-[#F0F1F5] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
        {/* LEFT: RED DOUBLE-SLASH BRAND MARK + 11 N 11 COMPANY */}
        <a href="#home" className="group flex items-center gap-3 select-none">
          <svg
            width="32"
            height="28"
            viewBox="0 0 32 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 group-hover:scale-105 shrink-0"
          >
            <path d="M7.2 26H0L9.2 2H16.4L7.2 26Z" fill="#0A0A0C" />
            <path d="M22.8 26H15.6L24.8 2H32L22.8 26Z" fill="#0A0A0C" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[19px] font-extrabold tracking-tight text-[#0A0A0C]">
              11 N 11
            </span>
            <span className="font-sans text-[10px] font-bold tracking-[0.22em] text-[#0A0A0C] uppercase mt-0.5">
              COMPANY
            </span>
          </div>
        </a>

        {/* CENTER: DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-1.5 font-sans text-sm transition-colors ${
                  isActive
                    ? 'text-[#0A0A0C] font-semibold'
                    : 'text-[#525560] font-medium hover:text-[#0A0A0C]'
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-red-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#0A0A0C] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: JET BLACK PILL CTA */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenContactModal}
            className="group inline-flex items-center justify-center bg-[#0A0A0C] text-white px-6 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold tracking-wide hover:bg-[#27272A] transition-all duration-300 active:scale-95 cursor-pointer"
          >
            <span>Make a Wish</span>
            <ArrowRight size={14} className="ml-2 group-hover:translate-x-0.5 transition-transform duration-300" />
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#0A0A0C] hover:text-[#0A0A0C] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-x-0 top-full bg-white border-b border-[#E6E8ED] px-6 py-7 shadow-xl"
          >
            <div className="flex flex-col space-y-5">
              {navLinks.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-xl font-bold text-[#0A0A0C] hover:text-[#0A0A0C] transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono tracking-widest text-[#0A0A0C]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <div className="pt-4 border-t border-[#ECEEF2]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenContactModal) onOpenContactModal();
                  }}
                  className="w-full inline-flex items-center justify-center bg-[#0A0A0C] text-white py-3.5 rounded-full text-sm font-semibold"
                >
                  <span>Make a Wish</span>
                  <ArrowRight size={14} className="ml-2" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
