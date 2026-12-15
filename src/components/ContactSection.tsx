import React from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PUBLIKA_CONFIG, getPublikaAuthUrl } from '../config/appConfig';
import { ParallaxOrnament, PopReveal } from './MotionPrimitives';
import { FloralCornerOrnament } from './VintageOrnaments';
import { DoodleSparkHeart, FloatingRibbon, SparkleStar } from './WhimsicalDecor';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const ContactSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  const handleSmoothNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.replace(/^#/, '');
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <footer id="contact" className="relative bg-[#FCFFE0] vintage-dot-pattern pt-14 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Kartu Kontak Utama dengan Identitas PUBLIKA */}
        <PopReveal>
          <div className="relative rounded-[32px] bg-[#B5175E] text-[#FCFFE0] p-8 sm:p-10 lg:p-12 overflow-hidden shadow-md">
            <FloralCornerOrnament
              className="hidden sm:block absolute top-3 left-3 w-24 h-16 opacity-35 pointer-events-none"
              color="#FCFFE0"
            />
            <FloralCornerOrnament
              flip
              className="hidden sm:block absolute top-3 right-3 w-24 h-16 opacity-35 pointer-events-none"
              color="#FCFFE0"
            />

            {/* Aksen Bintang, Pita & Doodle Whimsical Parallax pada Kartu Kontak */}
            <ParallaxOrnament
              offsetY={-25}
              rotateRange={[-12, 12]}
              className="absolute bottom-5 right-5 sm:bottom-7 sm:right-8 z-10 pointer-events-none"
            >
              <SparkleStar
                className="w-8 h-8 sm:w-10 sm:h-10"
                color="#FFE152"
                secondaryColor="#8BFCFA"
                delay={0.2}
                duration={4.0}
              />
            </ParallaxOrnament>
            <ParallaxOrnament
              offsetY={22}
              rotateRange={[10, -10]}
              className="hidden sm:block absolute top-6 right-16 z-10 pointer-events-none"
            >
              <FloatingRibbon
                className="w-16 h-11"
                color="#8BFCFA"
                accentColor="#FFE152"
                delay={0.35}
              />
            </ParallaxOrnament>
            <DoodleSparkHeart
              className="hidden md:block absolute top-10 right-40 w-7 h-7"
              color="#8BFCFA"
              delay={0.5}
              duration={4.8}
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Kolom Kiri: Logo, Tagline, Ajakan Masuk / Daftar */}
              <div className="lg:col-span-5 space-y-5">
                <div className="group flex items-center gap-3.5">
                  <img
                    src={PUBLIKA_CONFIG.assets.logo}
                    alt="Logo PUBLIKA"
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#FCFFE0]/80 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105"
                  />
                  <div>
                    <h2 className="font-hellprint-shadow text-2xl sm:text-3xl tracking-wide text-[#FCFFE0]">
                      PUBLIKA
                    </h2>
                    <p className="font-welcome text-2xl sm:text-3xl text-[#D1E86F]">
                      Publika, Let’s make it public!
                    </p>
                  </div>
                </div>

                <p className="font-silverstone text-sm sm:text-base text-[#FCFFE0]/90 leading-relaxed max-w-md">
                  Siap mengelola perencanaan, kalender publikasi, deadline, dan kolaborasi tim media
                  dalam satu platform? Masuk atau daftarkan akun tim Anda melalui aplikasi PUBLIKA.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <motion.a
                    href={getPublikaAuthUrl('register')}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={prefersReduced ? undefined : { y: -3, scale: 1.04 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 17 }}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FCFFE0] text-[#B5175E] font-bold text-sm hover:bg-[#ECFAAC] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#FCFFE0]"
                  >
                    <span>Register</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.a>
                  <motion.a
                    href={getPublikaAuthUrl('login')}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={prefersReduced ? undefined : { y: -3, scale: 1.04 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 17 }}
                    className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#34C2C1] text-[#0C4A4A] font-bold text-sm hover:bg-[#8BFCFA] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#FCFFE0]"
                  >
                    Login
                  </motion.a>
                </div>
              </div>

              {/* Kolom Tengah: Informasi Kontak Resmi PUBLIKA */}
              <div className="lg:col-span-4 space-y-3">
                <h3 className="font-bwp text-2xl text-[#FCFFE0]">Informasi Kontak</h3>
                <dl className="space-y-2.5 pt-1">
                  {PUBLIKA_CONFIG.contactInfo.map((item) => (
                    <div
                      key={item.id}
                      className="group rounded-xl bg-[#FCFFE0]/12 border border-[#FCFFE0]/25 px-4 py-2.5 flex items-center justify-between gap-3 transition-all duration-200 hover:bg-[#FCFFE0]/20 hover:translate-x-1"
                    >
                      <div>
                        <dt className="text-xs font-bold text-[#ECFAAC]">{item.label}</dt>
                        <dd className="text-sm font-semibold text-[#FCFFE0] mt-0.5">
                          {item.href ? (
                            <a
                              href={item.href}
                              target={item.href.startsWith('http') ? '_blank' : undefined}
                              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="hover:text-[#8BFCFA] underline-offset-4 hover:underline"
                            >
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </dd>
                      </div>
                      {item.id === 'phone' && (
                        <Phone className="w-4 h-4 text-[#ECFAAC] shrink-0 transition-transform duration-200 group-hover:rotate-12" />
                      )}
                      {item.id === 'email' && (
                        <Mail className="w-4 h-4 text-[#ECFAAC] shrink-0 transition-transform duration-200 group-hover:-rotate-12" />
                      )}
                    </div>
                  ))}
                </dl>
              </div>

              {/* Kolom Kanan: Navigation Links */}
              <div className="lg:col-span-3 space-y-3">
                <h3 className="font-bwp text-2xl text-[#FCFFE0]">Navigasi</h3>
                <nav aria-label="Navigasi footer" className="flex flex-col space-y-2">
                  {FOOTER_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleSmoothNav(e, link.href)}
                      className="font-bwp text-lg text-[#FCFFE0]/90 hover:text-[#8BFCFA] hover:translate-x-1.5 underline-offset-4 hover:underline transition-all duration-200 w-fit"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </PopReveal>

        {/* Quiet Footer Bottom */}
        <div className="mt-8 pt-4 border-t border-[#B5175E]/25 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6E495B]">
          <p>© {new Date().getFullYear()} PUBLIKA — Content Planner untuk Tim Media &amp; Content Creator.</p>
          <p className="font-welcome text-lg text-[#B5175E]">Publika, Let’s make it public!</p>
        </div>
      </div>
    </footer>
  );
};
