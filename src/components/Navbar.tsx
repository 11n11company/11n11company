import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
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
      setScrolled(window.scrollY > 36);

      const sections = ['home', 'about', 'services', 'projects', 'process', 'contact'];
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
    { name: 'Work', href: '#projects', id: 'projects' },
    { name: 'Team', href: '#philosophy', id: 'philosophy' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#08080A]/90 backdrop-blur-md border-b border-white/10 py-3.5'
          : 'bg-transparent border-b border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
        {/* LEFT: PROMINENT BRAND WORDMARK */}
        <a href="#home" className="select-none group flex flex-col leading-none">
          <span className="font-display text-2xl sm:text-[30px] font-extrabold tracking-tight text-white group-hover:opacity-80 transition-opacity">
            11n11
          </span>
          <span className="font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.3em] text-white/65 uppercase mt-0.5">
            COMPANY
          </span>
        </a>

        {/* CENTER: DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-1 font-sans text-xs sm:text-[13px] tracking-wide transition-colors ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-white/70 font-medium hover:text-white'
                }`}
              >
                <span>{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* RIGHT: PURE WHITE PILL CTA */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenContactModal}
            className="group inline-flex items-center justify-center bg-white text-[#08080A] px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-zinc-200 transition-all duration-300 active:scale-95 cursor-pointer"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={13} className="ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:opacity-75 transition-opacity"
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
            className="md:hidden fixed inset-x-0 top-full bg-[#08080A]/95 backdrop-blur-xl border-b border-white/10 px-6 py-7 shadow-2xl"
          >
            <div className="flex flex-col space-y-5">
              {navLinks.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-xl font-bold text-white hover:text-zinc-300 transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono tracking-widest text-white/40">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenContactModal) onOpenContactModal();
                  }}
                  className="w-full inline-flex items-center justify-center bg-white text-[#08080A] py-3.5 rounded-full text-sm font-semibold"
                >
                  <span>Let's Talk</span>
                  <ArrowUpRight size={14} className="ml-1.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
