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
      setScrolled(window.scrollY > 20);

      // Section spy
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
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#070709]/85 backdrop-blur-md py-3 sm:py-3.5 border-b border-[#22222A] shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-transparent py-4 sm:py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
        {/* LEFT: LOGO */}
        <a href="#home" className="group flex items-center select-none py-0.5">
          <img
            src={logoImg}
            alt="11 n 11 Company"
            className="h-9 sm:h-11 w-auto object-contain brightness-0 invert opacity-95 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
          />
        </a>

        {/* CENTER: DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center space-x-10 lg:space-x-12">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-1 font-sans text-xs sm:text-[13px] tracking-[0.06em] transition-colors font-normal ${
                  isActive ? 'text-[#F5F2EB]' : 'text-[#A19E95] hover:text-[#F5F2EB]'
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C9A96E] translate-y-0.5"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: DESKTOP CTA BUTTON */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenContactModal}
            className="group inline-flex items-center justify-center bg-[#C9A96E] text-[#070709] px-6 py-2.5 rounded-full text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#DFC28B] transition-all duration-300 shadow-[0_0_20px_rgba(201,169,110,0.18)] hover:shadow-[0_0_28px_rgba(201,169,110,0.35)] active:scale-95 cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowRight size={13} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#F5F2EB] hover:text-[#C9A96E] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* MOBILE FULLSCREEN/SLIDE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-x-0 top-full bg-[#0E0E12]/95 backdrop-blur-xl border-b border-[#22222A] px-6 py-8 shadow-2xl"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif-editorial text-2xl text-[#F5F2EB] hover:text-[#C9A96E] transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-sans tracking-widest text-[#C9A96E]/70">
                    0{navLinks.indexOf(link) + 1}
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
