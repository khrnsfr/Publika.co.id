import React, { useState } from 'react';
import { ArrowRight, Bell, Calendar, CheckCircle2, Search, Users } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PUBLIKA_CONFIG, getPublikaAuthUrl } from '../config/appConfig';
import { FloatingFrame, ParallaxLayer, ParallaxOrnament, PlayfulTextReveal } from './MotionPrimitives';
import {
  FloralCornerOrnament,
  MonochromeContentThumbnail,
  VintageGateDivider,
} from './VintageOrnaments';
import { DoodleSparkHeart, FloatingRibbon, SparkleStar, SwayingBlossom } from './WhimsicalDecor';

interface HeroSectionProps {
  onOpenQuickStart: (origin: { x: number; y: number }) => void;
}

type DashboardPreviewTab = 'overview' | 'calendar' | 'deadline' | 'workspace' | 'monitoring';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuickStart }) => {
  const [activeTab, setActiveTab] = useState<DashboardPreviewTab>('overview');
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FCFFE0] vintage-dot-pattern pt-10 pb-6 sm:pt-14 lg:pt-16"
    >
      {/* Ornamen Floral Sudut */}
      <FloralCornerOrnament
        className="hidden md:block absolute top-4 left-4 w-28 h-20 opacity-40 pointer-events-none"
        color="#B5175E"
      />
      <FloralCornerOrnament
        flip
        className="hidden md:block absolute top-4 right-4 w-28 h-20 opacity-40 pointer-events-none"
        color="#B5175E"
      />

      {/* Ornamen Whimsical Parallax yang Langsung Terlihat di Hero */}
      <ParallaxOrnament
        offsetY={45}
        offsetX={-12}
        rotateRange={[-12, 12]}
        className="absolute top-6 right-5 sm:right-12 z-10 pointer-events-none"
      >
        <FloatingRibbon className="w-16 h-11 sm:w-20 sm:h-14" color="#E84C98" accentColor="#34C2C1" delay={0.3} />
      </ParallaxOrnament>

      <ParallaxOrnament
        offsetY={-35}
        rotateRange={[8, -10]}
        className="absolute bottom-6 left-2 sm:bottom-20 sm:left-4 lg:left-8 z-10 pointer-events-none"
      >
        <SparkleStar className="w-8 h-8 sm:w-10 sm:h-10" color="#FFE152" secondaryColor="#34C2C1" delay={0.45} />
      </ParallaxOrnament>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Kolom Kiri: Opening Experience dengan Playful Text Reveal & CTA Pop-Up */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 230, damping: 18 }}
              className="flex items-center gap-3.5"
            >
              <motion.img
                src={PUBLIKA_CONFIG.assets.logo}
                alt="PUBLIKA"
                referrerPolicy="no-referrer"
                initial={prefersReduced ? false : { scale: 0.6, rotate: -14 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.08 }}
                whileHover={prefersReduced ? undefined : { rotate: -8, scale: 1.08 }}
                className="w-14 h-14 rounded-full object-cover shadow-sm cursor-pointer"
              />
              <div>
                <p className="font-welcome text-3xl sm:text-4xl text-[#B5175E] leading-tight">
                  Publika, Let’s make it public!
                </p>
                <p className="font-silverstone text-xs font-semibold text-[#6E495B]">
                  Content Planner · Tim Media &amp; Content Creator
                </p>
              </div>
            </motion.div>

            <h1 className="font-hellprint text-[#2B192E] text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.18] tracking-wide text-balance">
              <PlayfulTextReveal
                text="Dari Ide Hingga Publikasi, Semua Lebih Terkendali"
                baseDelay={0.14}
              />
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE_OUT_EXPO }}
              className="font-silverstone text-base sm:text-lg text-[#4A2538] leading-relaxed max-w-xl"
            >
              Publika mengintegrasikan pengelolaan konten dalam satu platform, mulai dari kalender
              publikasi, pemantauan deadline, perencanaan bersama anggota tim, hingga proses review
              dan pemberian revisi oleh ketua tim.
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 250, damping: 18, delay: 0.52 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.a
                href={getPublikaAuthUrl('register')}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReduced ? undefined : { y: -3, scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-bold text-[#FCFFE0] bg-[#B5175E] rounded-2xl hover:bg-[#9E1251] hover:shadow-md shadow-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5175E]"
              >
                <span>Register Sekarang</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href={getPublikaAuthUrl('login')}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReduced ? undefined : { y: -3, scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                className="inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-bold text-[#2B192E] bg-[#ECFAAC] border border-[#B5175E]/40 rounded-2xl hover:bg-[#D1E86F] hover:shadow-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5175E]"
              >
                Login ke Aplikasi
              </motion.a>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.65 }}
              className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-silverstone text-xs sm:text-sm font-semibold text-[#6E495B]"
            >
              <span>Team Workspace</span>
              <span aria-hidden="true">·</span>
              <span>Content Calendar</span>
              <span aria-hidden="true">·</span>
              <span>Deadline Reminder</span>
              <span aria-hidden="true">·</span>
              <span>Performance Monitoring</span>
            </motion.div>
          </div>

          {/* Kolom Kanan: Visual Utama dengan Scale-up + Bounce + Parallax + Ornamen Whimsical */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 210, damping: 17, delay: 0.22 }}
            className="relative lg:col-span-6 flex flex-col items-center pt-4"
          >
            {/* Ornamen Whimsical yang Tampak Jelas di Sekitar Dashboard Mockup */}
            <ParallaxOrnament
              offsetY={-40}
              rotateRange={[-14, 14]}
              className="absolute -top-4 left-2 sm:left-8 z-20 pointer-events-none"
            >
              <SparkleStar className="w-10 h-10 sm:w-12 sm:h-12" color="#FFE152" secondaryColor="#E84C98" delay={0.35} />
            </ParallaxOrnament>

            <ParallaxOrnament
              offsetY={50}
              rotateRange={[10, -10]}
              className="absolute -bottom-3 left-1 sm:left-4 z-20 pointer-events-none"
            >
              <SwayingBlossom
                className="w-12 h-12 sm:w-14 sm:h-14"
                petalColor="#E84C98"
                centerColor="#FFE152"
                delay={0.55}
              />
            </ParallaxOrnament>

            <ParallaxOrnament
              offsetY={-32}
              offsetX={10}
              rotateRange={[-10, 10]}
              className="absolute top-1/3 -right-1 sm:right-2 z-20 pointer-events-none"
            >
              <DoodleSparkHeart className="w-8 h-8 sm:w-9 sm:h-9" color="#34C2C1" delay={0.7} />
            </ParallaxOrnament>

            <ParallaxLayer offsetY={18} className="w-full max-w-[460px]">
              <FloatingFrame className="w-full" amplitude={6} duration={5.5}>
              <div className="w-full rounded-[28px] bg-[#FCFFE0] border-2 border-[#B5B991]/60 shadow-lg overflow-hidden">
                {/* Header Aplikasi Live: HI PUBLIKA! */}
                <div className="bg-[#B5175E] px-5 py-3.5 flex items-center justify-between text-[#FCFFE0]">
                  <span className="font-hellprint-shadow text-xl tracking-wide">HI PUBLIKA!</span>
                  <motion.button
                    type="button"
                    onClick={() => setActiveTab('deadline')}
                    aria-label="Lihat ringkasan deadline"
                    whileHover={prefersReduced ? undefined : { rotate: 14, scale: 1.08 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                    className="relative p-1.5 rounded-lg bg-[#34C2C1] text-[#0C4A4A] hover:bg-[#8BFCFA] transition-colors"
                  >
                    <Bell className="w-4 h-4" />
                  </motion.button>
                </div>

                {/* Ornamen Floral + Search Bar */}
                <div className="relative px-5 pt-4 pb-3 bg-[#FCFFE0]">
                  <div className="flex justify-between items-start opacity-65 -mt-1 mb-2 pointer-events-none">
                    <FloralCornerOrnament className="w-14 h-10" color="#34C2C1" />
                    <FloralCornerOrnament flip className="w-14 h-10" color="#34C2C1" />
                  </div>

                  <div className="flex items-center justify-between px-4 py-2 rounded-full bg-[#D1E86F] border border-[#B5B991] text-sm text-[#2B192E]">
                    <span className="font-silverstone font-semibold opacity-80">
                      Search konten atau anggota...
                    </span>
                    <Search className="w-4 h-4 text-[#B5175E]" />
                  </div>
                </div>

                {/* Tab Folder Bertumpuk ala Live App PUBLIKA */}
                <div className="px-4 pb-4 space-y-2.5">
                  {/* Tab 1: Content Calendar */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTab((prev) => (prev === 'calendar' ? 'overview' : 'calendar'))
                    }
                    className="group w-full text-left rounded-2xl overflow-hidden border border-[#B5B991] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#B5175E]"
                  >
                    <div className="bg-[#B5B991] px-4 py-2 flex items-center justify-between">
                      <span className="font-bwp text-lg text-[#FCFFE0] flex items-center gap-2">
                        <Calendar className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" />
                        <span>Content Calendar</span>
                      </span>
                      <span className="text-xs font-bold text-[#FCFFE0]">
                        {activeTab === 'calendar' ? 'Tutup' : 'Buka'}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {(activeTab === 'calendar' || activeTab === 'overview') && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={prefersReduced ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="bg-[#FFFAD7] p-3 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <MonochromeContentThumbnail variant="reels" className="w-10 h-10" />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#B5175E]">
                                Konten Hari Ini · 17.00 WIB
                              </p>
                              <p className="font-lambada text-sm text-[#2B192E] truncate">
                                Instagram Reels — Tips Produktif Ala Gen Z
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-bold tabular-nums text-[#0C4A4A] bg-[#8BFCFA] px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
                            Des 2026
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>

                  {/* Tab 2: Deadline Reminder */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTab((prev) => (prev === 'deadline' ? 'overview' : 'deadline'))
                    }
                    className="group w-full text-left rounded-2xl overflow-hidden border border-[#A9BE53] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#B5175E]"
                  >
                    <div className="bg-[#ECFAAC] px-4 py-2 flex items-center justify-between">
                      <span className="font-bwp text-lg text-[#E84C98] flex items-center gap-2">
                        <Bell className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" />
                        <span>Deadline Reminder</span>
                      </span>
                      <span className="text-xs font-bold text-[#4D6A11]">
                        {activeTab === 'deadline' ? 'Tutup' : '3 Konten'}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {activeTab === 'deadline' && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={prefersReduced ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="bg-[#D1E86F] p-3 grid grid-cols-3 gap-2 text-center"
                        >
                          <div className="rounded-xl bg-[#FCFFE0] p-2">
                            <p className="text-[11px] font-semibold text-[#6E495B]">Total Konten</p>
                            <p className="font-hellprint text-base text-[#B5175E] tabular-nums">3</p>
                          </div>
                          <div className="rounded-xl bg-[#FCFFE0] p-2">
                            <p className="text-[11px] font-semibold text-[#6E495B]">Segera</p>
                            <p className="font-hellprint text-base text-[#B5175E] tabular-nums">2</p>
                          </div>
                          <div className="rounded-xl bg-[#FCFFE0] p-2">
                            <p className="text-[11px] font-semibold text-[#6E495B]">Terlambat</p>
                            <p className="font-hellprint text-base text-[#B5175E] tabular-nums">1</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>

                  {/* Tab 3: Team Workspace */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTab((prev) => (prev === 'workspace' ? 'overview' : 'workspace'))
                    }
                    className="group w-full text-left rounded-2xl overflow-hidden border border-[#B5175E] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#2B192E]"
                  >
                    <div className="bg-[#E84C98] px-4 py-2 flex items-center justify-between">
                      <span className="font-bwp text-lg text-[#FCFFE0] flex items-center gap-2">
                        <Users className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" />
                        <span>Team Workspace</span>
                      </span>
                      <span className="text-xs font-bold text-[#FCFFE0]">
                        {activeTab === 'workspace' ? 'Tutup' : '6 Anggota'}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {(activeTab === 'workspace' || activeTab === 'overview') && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={prefersReduced ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="bg-[#B5175E] p-3"
                        >
                          <div className="rounded-xl bg-[#FCFFE0] text-[#2B192E] p-2.5 flex items-center justify-between gap-2">
                            <div>
                              <p className="font-lambada text-sm font-bold text-[#B5175E]">
                                Ruang Kerja Tim Media
                              </p>
                              <p className="text-xs text-[#4A2538]">
                                Pembagian tugas, review &amp; arahan revisi
                              </p>
                            </div>
                            <span className="text-xs font-bold text-[#B5175E] whitespace-nowrap">
                              Ketua &amp; Staff
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>

                  {/* Tab 4: Performance Monitoring */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTab((prev) => (prev === 'monitoring' ? 'overview' : 'monitoring'))
                    }
                    className="group w-full text-left rounded-2xl overflow-hidden border border-[#34959C] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#B5175E]"
                  >
                    <div className="bg-[#8BFCFA] px-4 py-2 flex items-center justify-between">
                      <span className="font-bwp text-lg text-[#0C4A4A] flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" />
                        <span>Performance Monitoring</span>
                      </span>
                      <span className="text-xs font-bold text-[#0C4A4A]">
                        {activeTab === 'monitoring' ? 'Tutup' : 'Evaluasi'}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {activeTab === 'monitoring' && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={prefersReduced ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="bg-[#34C2C1] p-3"
                        >
                          <div className="rounded-xl bg-[#FCFFE0] p-2.5 space-y-1.5 text-xs text-[#2B192E]">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold">
                                Pantau kinerja &amp; progres konten staff
                              </span>
                              <span className="font-bold text-[#B5175E]">Review Ketua Tim</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-[#ECFAAC] overflow-hidden">
                              <div className="h-full w-3/4 bg-[#B5175E] rounded-full" />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* Bottom Bar ala Dashboard PUBLIKA dengan Tombol (+) Interaktif */}
                <div className="bg-[#D1E86F] border-t border-[#B5B991] px-6 py-2.5 flex items-center justify-between text-xs font-bold text-[#2B192E]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('overview')}
                    className="hover:text-[#B5175E] transition-colors"
                  >
                    Beranda
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('workspace')}
                    className="hover:text-[#B5175E] transition-colors"
                  >
                    Tim
                  </button>
                  <motion.button
                    type="button"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      onOpenQuickStart({
                        x: rect.left + rect.width / 2,
                        y: rect.top + rect.height / 2,
                      });
                    }}
                    aria-label="Lihat info mulai cepat PUBLIKA"
                    whileHover={prefersReduced ? undefined : { scale: 1.15, rotate: 90 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 16 }}
                    className="w-8 h-8 rounded-full bg-[#B5175E] text-[#FCFFE0] inline-flex items-center justify-center font-bold text-base shadow-xs hover:bg-[#9E1251] focus-visible:outline-2 focus-visible:outline-[#2B192E]"
                  >
                    +
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('calendar')}
                    className="hover:text-[#B5175E] transition-colors"
                  >
                    Kalender
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('monitoring')}
                    className="hover:text-[#B5175E] transition-colors"
                  >
                    Profil
                  </button>
                </div>
              </div>
              </FloatingFrame>
            </ParallaxLayer>

            <p className="mt-6 text-center text-xs text-[#6E495B]">
              Pratinjau Interaktif Dashboard PUBLIKA (Data Demonstrasi)
            </p>
          </motion.div>
        </div>
      </div>

      {/* Ornamen Gerbang Vintage ala Welcome Screen PUBLIKA */}
      <VintageGateDivider className="mt-10" />
    </section>
  );
};
