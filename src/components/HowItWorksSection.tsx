import React, { useState } from 'react';
import { ArrowRight, Bell, Calendar, CheckCircle2, ClipboardCheck, Users } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MaskReveal, ParallaxOrnament, PopReveal, Reveal } from './MotionPrimitives';
import { FloralCornerOrnament } from './VintageOrnaments';
import { DoodleSparkHeart, FloatingRibbon, SparkleStar } from './WhimsicalDecor';

const WORKFLOW_STEPS = [
  {
    step: 'STEP 1',
    title: 'Content Planning',
    module: 'Content Calendar',
    description:
      'Tim mulai menyusun perencanaan dan menentukan jadwal publikasi melalui Content Calendar.',
    detail:
      'Setiap ide konten dicatat lengkap dengan detail judul, platform, serta tanggal publikasi agar seluruh anggota melihat jadwal yang sama.',
    accent: 'bg-[#ECFAAC] border-[#B5B991] text-[#2B192E]',
    badgeColor: 'bg-[#B5175E] text-[#FCFFE0]',
    Icon: Calendar,
  },
  {
    step: 'STEP 2',
    title: 'Team Collaboration',
    module: 'Team Workspace',
    description:
      'Leader dan staff mengelola pembagian tugas melalui Team Workspace.',
    detail:
      'Ketua tim dapat mengundang anggota, menetapkan tanggung jawab tiap konten, serta memberikan arahan kerja di ruang bersama.',
    accent: 'bg-[#FFFAD7] border-[#E84C98]/55 text-[#2B192E]',
    badgeColor: 'bg-[#B5175E] text-[#FCFFE0]',
    Icon: Users,
  },
  {
    step: 'STEP 3',
    title: 'Deadline Management',
    module: 'Deadline Reminder',
    description:
      'Anggota memantau jadwal pengerjaan dan deadline melalui Deadline Reminder.',
    detail:
      'Daftar tenggat waktu terdekat dan pengingat membantu anggota menyelesaikan tugas tepat waktu sebelum konten harus dipublikasikan.',
    accent: 'bg-[#8BFCFA]/35 border-[#34C2C1] text-[#0C4A4A]',
    badgeColor: 'bg-[#0C4A4A] text-[#FCFFE0]',
    Icon: Bell,
  },
  {
    step: 'STEP 4',
    title: 'Review & Monitoring',
    module: 'Performance Monitoring',
    description:
      'Leader memantau pekerjaan staff, melakukan review, memberikan revisi, serta mengevaluasi perkembangan pekerjaan melalui Performance Monitoring.',
    detail:
      'Konten yang diajukan anggota diperiksa oleh ketua tim—bisa langsung disetujui untuk publikasi atau dikembalikan dengan catatan revisi.',
    accent: 'bg-[#FBCFE8]/35 border-[#B5175E]/50 text-[#2B192E]',
    badgeColor: 'bg-[#B5175E] text-[#FCFFE0]',
    Icon: ClipboardCheck,
  },
];

export const HowItWorksSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="relative py-16 sm:py-20 bg-[#FCFFE0] vintage-dot-pattern overflow-hidden"
    >
      <FloralCornerOrnament
        className="hidden md:block absolute top-6 left-6 w-24 h-16 opacity-40 pointer-events-none"
        color="#B5175E"
      />
      <FloralCornerOrnament
        flip
        className="hidden md:block absolute top-6 right-6 w-24 h-16 opacity-40 pointer-events-none"
        color="#B5175E"
      />

      {/* Ornamen Parallax Terlihat saat Scroll */}
      <ParallaxOrnament
        offsetY={60}
        rotateRange={[-15, 15]}
        className="absolute top-6 right-2 sm:top-16 sm:right-6 lg:right-12 z-20 pointer-events-none"
      >
        <SparkleStar className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12" color="#FFE152" secondaryColor="#E84C98" />
      </ParallaxOrnament>
      <ParallaxOrnament
        offsetY={-55}
        offsetX={10}
        rotateRange={[12, -12]}
        className="absolute top-8 left-2 sm:top-24 sm:left-6 lg:left-12 z-20 pointer-events-none"
      >
        <FloatingRibbon className="w-12 h-8 sm:w-16 sm:h-11" color="#34C2C1" accentColor="#E84C98" />
      </ParallaxOrnament>
      <ParallaxOrnament
        offsetY={50}
        rotateRange={[10, -10]}
        className="hidden md:block absolute bottom-16 left-6 lg:left-10 z-20 pointer-events-none"
      >
        <DoodleSparkHeart className="w-8 h-8 lg:w-9 lg:h-9" color="#E84C98" />
      </ParallaxOrnament>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <MaskReveal>
            <p className="font-welcome text-3xl text-[#B5175E]">Alur Kerja Terstruktur</p>
          </MaskReveal>
          <MaskReveal delay={0.08}>
            <h2 className="font-lambada font-bold text-[#2B192E] text-[clamp(1.85rem,3.2vw,2.75rem)] leading-tight text-balance">
              Bagaimana Publika Bekerja?
            </h2>
          </MaskReveal>
          <Reveal delay={0.14}>
            <p className="font-silverstone text-base text-[#4A2538] leading-relaxed">
              Mulai dari perencanaan ide hingga persetujuan akhir oleh ketua tim, setiap langkah
              berjalan berurutan dan mudah dipantau.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = item.Icon;
            const isSelected = activeStepIndex === idx;
            return (
              <PopReveal key={item.step} delay={idx * 0.08} className="h-full">
                <motion.button
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  whileHover={prefersReduced ? undefined : { y: -5, scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className={`group publika-card-hover w-full h-full text-left rounded-[24px] border-2 p-6 focus-visible:outline-2 focus-visible:outline-[#B5175E] ${
                    item.accent
                  } ${isSelected ? 'ring-2 ring-[#B5175E] shadow-md' : 'shadow-xs'}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-lg whitespace-nowrap ${item.badgeColor}`}
                    >
                      {item.step}
                    </span>
                    <Icon className="w-5 h-5 text-[#B5175E] shrink-0 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                  </div>

                  <h3 className="font-bwp text-2xl text-[#2B192E] mb-1">{item.title}</h3>
                  <p className="text-xs font-bold text-[#B5175E] mb-2.5">{item.module}</p>
                  <p className="font-silverstone text-sm text-[#4A2538] leading-relaxed">
                    {item.description}
                  </p>
                </motion.button>
              </PopReveal>
            );
          })}
        </div>

        <Reveal
          delay={0.15}
          className="mt-10 rounded-[28px] bg-[#ECFAAC]/65 border border-[#B5B991] p-6 sm:p-8 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStepIndex}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-3"
                >
                  <p className="text-xs font-bold text-[#B5175E]">
                    Sorotan {WORKFLOW_STEPS[activeStepIndex].step} ·{' '}
                    {WORKFLOW_STEPS[activeStepIndex].module}
                  </p>
                  <h3 className="font-lambada font-bold text-2xl text-[#2B192E]">
                    {WORKFLOW_STEPS[activeStepIndex].title}
                  </h3>
                  <p className="font-silverstone text-sm sm:text-base text-[#4A2538] leading-relaxed">
                    {WORKFLOW_STEPS[activeStepIndex].detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[#FCFFE0] border border-[#B5175E]/25 p-4 sm:p-5">
                <p className="text-xs font-bold text-[#2B192E] mb-3">
                  Alur Kolaborasi Anggota &amp; Ketua Tim
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 text-xs">
                  <div className="flex-1 rounded-xl bg-[#D1E86F]/55 border border-[#B5B991] p-3 transition-transform duration-200 hover:-translate-y-1">
                    <p className="font-bold text-[#B5175E]">Anggota Tim</p>
                    <p className="text-[#2B192E] mt-0.5">Buat / Edit konten &amp; ajukan review</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#B5175E] self-center rotate-90 sm:rotate-0 shrink-0" />
                  <div className="flex-1 rounded-xl bg-[#8BFCFA]/40 border border-[#34C2C1] p-3 transition-transform duration-200 hover:-translate-y-1">
                    <p className="font-bold text-[#0C4A4A]">Ketua Tim</p>
                    <p className="text-[#0C4A4A] mt-0.5">Periksa konten &amp; beri komentar</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#B5175E] self-center rotate-90 sm:rotate-0 shrink-0" />
                  <div className="flex-1 rounded-xl bg-[#B5175E] text-[#FCFFE0] p-3 transition-transform duration-200 hover:-translate-y-1">
                    <p className="font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Keputusan</span>
                    </p>
                    <p className="text-[#FCFFE0]/90 mt-0.5">
                      Disetujui siap tayang atau revisi ke anggota
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
