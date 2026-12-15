import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PUBLIKA_CONFIG, getPublikaAuthUrl } from '../config/appConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = href.replace(/^#/, '');
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#B5175E] border-b-2 border-[#9E1251] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup with playful logo tilt */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCFFE0] rounded-lg"
        >
          <img
            src={PUBLIKA_CONFIG.assets.logo}
            alt="Logo PUBLIKA"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover border-2 border-[#FCFFE0]/80 shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-8"
          />
          <span className="font-hellprint-shadow text-2xl tracking-wide text-[#FCFFE0] transition-transform duration-200 group-hover:translate-x-0.5">
            PUBLIKA
          </span>
        </a>

        {/* Zone 2: Navigation Links with Smooth Scroll */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="font-bwp text-lg text-[#FCFFE0] hover:text-[#FFE152] underline-offset-8 hover:underline decoration-2 decoration-[#34C2C1] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCFFE0] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Auth Actions + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-3">
            <motion.a
              href={getPublikaAuthUrl('login')}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.04 }}
              whileTap={prefersReduced ? undefined : { scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className="px-4 py-2 text-sm font-bold text-[#B5175E] bg-[#FCFFE0] rounded-xl hover:bg-[#ECFAAC] shadow-xs whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCFFE0]"
            >
              Login
            </motion.a>
            <motion.a
              href={getPublikaAuthUrl('register')}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.04 }}
              whileTap={prefersReduced ? undefined : { scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className="px-4 py-2 text-sm font-bold text-[#0C4A4A] bg-[#34C2C1] rounded-xl hover:bg-[#8BFCFA] shadow-xs whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCFFE0]"
            >
              Register
            </motion.a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#FCFFE0]/40 bg-[#9E1251] text-[#FCFFE0] hover:bg-[#8F1049] active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCFFE0]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scaleY: 0.96 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden origin-top border-t border-[#9E1251] bg-[#FCFFE0] px-4 py-4 space-y-3 shadow-md"
          >
            <nav aria-label="Navigasi seluler" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-3 py-2.5 rounded-lg font-bwp text-lg text-[#2B192E] hover:bg-[#ECFAAC] hover:text-[#B5175E] transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-[#B5B991]/40 flex items-center gap-3">
              <a
                href={getPublikaAuthUrl('login')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center px-4 py-2.5 text-sm font-bold text-[#B5175E] bg-[#FFFAD7] border border-[#B5175E]/40 rounded-xl hover:bg-[#ECFAAC] active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
              >
                Login
              </a>
              <a
                href={getPublikaAuthUrl('register')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center px-4 py-2.5 text-sm font-bold text-[#FCFFE0] bg-[#B5175E] rounded-xl hover:bg-[#9E1251] active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
              >
                Register
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
