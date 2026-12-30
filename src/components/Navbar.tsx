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
      const scrollPosition = window.scrollY + 160;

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
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-[1160px] mx-auto rounded-full transition-all duration-500 px-5 sm:px-6 py-2.5 flex items-center justify-between border bg-white/95 backdrop-blur-xl ${
          scrolled
            ? 'border-[#E6E0D4] shadow-[0_14px_40px_-10px_rgba(28,25,19,0.12)]'
            : 'border-[#EFECE4] shadow-[0_8px_30px_-8px_rgba(28,25,19,0.06)]'
        }`}
      >
        {/* LEFT: LOGO (Natural dark ink on white) */}
        <a href="#home" className="group flex items-center select-none pl-1">
          <img
            src={logoImg}
            alt="11 n 11 Company"
            className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* CENTER: PILL NAVIGATION */}
        <nav className="hidden md:flex items-center gap-1 bg-[#FAF9F6] border border-[#EDE8DC] rounded-full p-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-5 py-1.5 rounded-full font-sans text-xs tracking-[0.02em] transition-colors ${
                  isActive ? 'text-white font-medium' : 'text-[#5C5850] hover:text-[#181714]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill-active"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#C5A56A] shadow-[0_4px_12px_rgba(197,165,106,0.35)]"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* RIGHT: DESKTOP CTA BUTTON */}
        <div className="hidden md:flex items-center pr-0.5">
          <button
            onClick={onOpenContactModal}
            className="group inline-flex items-center justify-center bg-[#C5A56A] text-white px-5 py-2.5 rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase hover:bg-[#B59458] transition-all duration-300 shadow-[0_6px_18px_-4px_rgba(197,165,106,0.5)] active:scale-95 cursor-pointer"
          >
            <span>Make a Wish</span>
            <ArrowRight size={13} className="ml-2 group-hover:translate-x-0.5 transition-transform duration-300" />
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#181714] hover:text-[#C5A56A] transition-colors"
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
            className="pointer-events-auto md:hidden max-w-[1160px] mx-auto mt-2 rounded-3xl bg-white/95 backdrop-blur-xl border border-[#E9E4D8] px-6 py-7 shadow-[0_24px_60px_-15px_rgba(28,25,19,0.16)]"
          >
            <div className="flex flex-col space-y-5">
              {navLinks.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif-editorial text-2xl text-[#181714] hover:text-[#C5A56A] transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono tracking-widest text-[#C5A56A]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <div className="pt-4 border-t border-[#EFECE4]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenContactModal) onOpenContactModal();
                  }}
                  className="w-full inline-flex items-center justify-center bg-[#C5A56A] text-white py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <span>Make a Wish</span>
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
