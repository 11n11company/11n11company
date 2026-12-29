import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../assets/logo.png';

interface NavbarProps {
  onOpenContactModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContactModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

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
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-full transition-all duration-500 px-5 sm:px-7 py-2.5 flex items-center justify-between border ${
          scrolled
            ? 'bg-[#0E0E12]/90 backdrop-blur-xl border-[#2A2A34] shadow-[0_16px_48px_rgba(0,0,0,0.65)]'
            : 'bg-[#0B0B0F]/65 backdrop-blur-md border-[#22222A]/80'
        }`}
      >
        {/* LEFT: LOGO */}
        <a href="#home" className="group flex items-center select-none py-0.5">
          <img
            src={logoImg}
            alt="11 n 11 Company"
            className="h-8 sm:h-9 w-auto object-contain brightness-0 invert opacity-95 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
          />
        </a>

        {/* CENTER: PILL NAVIGATION */}
        <nav className="hidden md:flex items-center gap-1 bg-[#141419]/80 border border-[#22222A] rounded-full p-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-1.5 rounded-full font-sans text-xs tracking-[0.04em] transition-colors ${
                  isActive ? 'text-[#070709] font-semibold' : 'text-[#A19E95] hover:text-[#F5F2EB]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill-active"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#C9A96E]"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* RIGHT: DESKTOP CTA BUTTON */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenContactModal}
            className="group inline-flex items-center justify-center bg-[#F5F2EB] text-[#070709] px-5 py-2 rounded-full text-[11px] font-semibold tracking-[0.08em] uppercase hover:bg-[#C9A96E] transition-all duration-300 active:scale-95 cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowRight size={12} className="ml-1.5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#F5F2EB] hover:text-[#C9A96E] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE FLOATING MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto md:hidden max-w-6xl mx-auto mt-2 rounded-3xl bg-[#0E0E12]/95 backdrop-blur-xl border border-[#2A2A34] px-6 py-7 shadow-2xl"
          >
            <div className="flex flex-col space-y-5">
              {navLinks.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif-editorial text-2xl text-[#F5F2EB] hover:text-[#C9A96E] transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono tracking-widest text-[#C9A96E]/70">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <div className="pt-4 border-t border-[#22222A]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenContactModal) onOpenContactModal();
                  }}
                  className="w-full inline-flex items-center justify-center bg-[#C9A96E] text-[#070709] py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <span>Start a Project</span>
                  <ArrowRight size={13} className="ml-2" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
