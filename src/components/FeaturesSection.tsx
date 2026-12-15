import React, { useState } from 'react';
import { Bell, Calendar, Check, ClipboardCheck, Search, UserPlus, Users } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MaskReveal, ParallaxOrnament, PopReveal, Reveal } from './MotionPrimitives';
import { FloralCornerOrnament, MonochromeContentThumbnail } from './VintageOrnaments';
import { FloatingRibbon, SparkleStar, SwayingBlossom } from './WhimsicalDecor';

const CALENDAR_EVENTS: Record<
  number,
  { platform: string; title: string; time: string; thumb: 'reels' | 'carousel' | 'snapgram' }
> = {
  12: {
    platform: 'Instagram Reels',
    title: 'Tips Produktif Ala Gen Z',
    time: '17.00 WIB',
    thumb: 'reels',
  },
  16: {
    platform: 'Instagram Carousel',
    title: 'Panduan Perencanaan Konten Mingguan',
    time: '16.00 WIB',
    thumb: 'carousel',
  },
  22: {
    platform: 'Instagram Snapgram',
    title: 'Behind The Scene Tim Media',
    time: '17.00 WIB',
    thumb: 'snapgram',
  },
};

export const FeaturesSection: React.FC = () => {
  const [workspaceTab, setWorkspaceTab] = useState<'anggota' | 'arahan'>('anggota');
  const [selectedDay, setSelectedDay] = useState<number>(12);
  const [monitoringTab, setMonitoringTab] = useState<'Tim' | 'Konten' | 'Anggota'>('Anggota');
  const prefersReduced = useReducedMotion();

  const activeCalendarEvent = CALENDAR_EVENTS[selectedDay] ?? {
    platform: 'Jadwal Terencana',
    title: `Slot Publikasi ${selectedDay} Desember 2026`,
    time: 'Belum dijadwalkan detail',
    thumb: 'carousel' as const,
  };

  return (
    <section id="features" className="relative py-16 sm:py-20 bg-[#F3FBC9] overflow-hidden">
      {/* Elemen Dekoratif Parallax saat Scroll (terlihat di mobile, tablet, & desktop) */}
      <ParallaxOrnament
        offsetY={75}
        offsetX={12}
        rotateRange={[-16, 16]}
        className="absolute top-6 left-2 sm:top-14 sm:left-4 lg:left-8 z-20 pointer-events-none"
      >
        <SwayingBlossom className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14" petalColor="#E84C98" centerColor="#FFE152" />
      </ParallaxOrnament>
      <ParallaxOrnament
        offsetY={-70}
        offsetX={-14}
        rotateRange={[14, -14]}
        className="absolute top-8 right-2 sm:top-20 sm:right-4 lg:right-10 z-20 pointer-events-none"
      >
        <FloatingRibbon className="w-12 h-8 sm:w-16 sm:h-11 lg:w-20 lg:h-14" color="#E84C98" accentColor="#34C2C1" />
      </ParallaxOrnament>
      <ParallaxOrnament
        offsetY={80}
        rotateRange={[-18, 18]}
        className="hidden md:block absolute top-[46%] right-3 lg:right-8 z-20 pointer-events-none"
      >
        <SparkleStar className="w-10 h-10 lg:w-12 lg:h-12" color="#FFE152" secondaryColor="#34C2C1" />
      </ParallaxOrnament>
      <ParallaxOrnament
        offsetY={-65}
        rotateRange={[15, -15]}
        className="hidden md:block absolute bottom-24 left-3 lg:left-8 z-20 pointer-events-none"
      >
        <FloatingRibbon className="w-16 h-11 lg:w-20 lg:h-14" color="#34C2C1" accentColor="#E84C98" />
      </ParallaxOrnament>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <MaskReveal>
            <p className="font-welcome text-3xl text-[#B5175E]">Empat Pilar Pengelolaan Konten</p>
          </MaskReveal>
          <MaskReveal delay={0.08}>
            <h2 className="font-lambada font-bold text-[#2B192E] text-[clamp(1.85rem,3.2vw,2.75rem)] leading-tight text-balance">
              Kenali Fitur Publika
            </h2>
          </MaskReveal>
          <Reveal delay={0.14}>
            <p className="font-silverstone text-base text-[#4A2538] leading-relaxed">
              Dirancang agar tim media dan content creator dapat menyusun jadwal, membagi tugas,
              mengingat tenggat waktu, serta memantau proses review dalam satu tampilan terpadu.
            </p>
          </Reveal>
        </div>

        <div className="space-y-12">
          {/* FEATURE 1: TEAM WORKSPACE */}
          <PopReveal delay={0.04}>
            <article className="group/card publika-card-hover relative rounded-[28px] bg-[#FCFFE0] border-2 border-[#E84C98]/45 p-6 sm:p-8 lg:p-10 overflow-hidden shadow-xs">
              <FloralCornerOrnament
                flip
                className="hidden sm:block absolute top-3 right-3 w-20 h-14 opacity-45 pointer-events-none"
                color="#C691A5"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <p className="text-xs font-bold tracking-wide text-[#B5175E]">
                    Fitur 01 · Ruang Kerja Bersama
                  </p>
                  <h3 className="font-bwp text-3xl sm:text-4xl text-[#B5175E] flex items-center gap-3">
                    <span>Team Workspace</span>
                    <Users className="w-7 h-7 text-[#E84C98] shrink-0 transition-transform duration-300 group-hover/card:rotate-12 group-hover/card:scale-110" />
                  </h3>
                  <p className="font-silverstone text-base text-[#4A2538] leading-relaxed">
                    Memungkinkan beberapa anggota tim mengakses dan mengelola konten dalam satu ruang
                    kerja bersama.
                  </p>
                  <ul className="space-y-2.5 pt-1 text-sm sm:text-base text-[#2B192E]">
                    {[
                      'Mengelola anggota tim dalam satu ruang kerja.',
                      'Melihat pembagian tugas secara jelas.',
                      'Memantau tanggung jawab setiap anggota.',
                      'Leader dapat menambahkan tugas dan memberikan arahan.',
                      'Leader dapat melakukan review dan memberikan revisi terhadap pekerjaan staff.',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 mt-1 text-[#B5175E] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-[24px] bg-[#FFFAD7] border border-[#E84C98]/50 shadow-sm overflow-hidden">
                    <div className="bg-[#E84C98] px-5 py-3 flex items-center justify-between text-[#FCFFE0]">
                      <span className="font-bwp text-lg">Team Workspace</span>
                      <span className="text-xs font-semibold text-[#FCFFE0]/90">
                        Contoh Tampilan · Data Demonstrasi
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 space-y-4">
                      <div className="rounded-2xl bg-[#B5175E] text-[#FCFFE0] p-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#C691A5] text-[#2B192E] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/card:rotate-[-8deg]">
                            <Users className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-lambada font-bold text-base leading-tight">
                              Tim Redaksi Kreatif
                            </p>
                            <p className="text-xs text-[#FCFFE0]/90 tabular-nums">
                              6 Anggota · 1 Ruang Kerja
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-bold bg-[#FCFFE0] text-[#B5175E] px-3 py-1.5 rounded-xl whitespace-nowrap">
                          Aktif
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#ECFAAC]/60 border border-[#C691A5]/60">
                        <button
                          type="button"
                          onClick={() => setWorkspaceTab('anggota')}
                          className={`py-2 px-3 rounded-lg text-xs font-bold active:scale-[0.97] transition-all duration-200 ${
                            workspaceTab === 'anggota'
                              ? 'bg-[#B5175E] text-[#FCFFE0] shadow-xs'
                              : 'text-[#2B192E] hover:bg-[#C691A5]/25'
                          }`}
                        >
                          Daftar Anggota
                        </button>
                        <button
                          type="button"
                          onClick={() => setWorkspaceTab('arahan')}
                          className={`py-2 px-3 rounded-lg text-xs font-bold active:scale-[0.97] transition-all duration-200 ${
                            workspaceTab === 'arahan'
                              ? 'bg-[#B5175E] text-[#FCFFE0] shadow-xs'
                              : 'text-[#2B192E] hover:bg-[#C691A5]/25'
                          }`}
                        >
                          Tugas &amp; Arahan Leader
                        </button>
                      </div>

                      <AnimatePresence mode="wait">
                        {workspaceTab === 'anggota' ? (
                          <motion.div
                            key="anggota"
                            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="rounded-2xl bg-[#C691A5]/30 border border-[#C691A5] p-3.5 space-y-2.5"
                          >
                            {[
                              { name: 'Ketua Tim (Contoh)', role: 'Leader · Review & Arahan' },
                              { name: 'Anggota Tim 1 (Contoh)', role: 'Staff · Penulisan & Konsep' },
                              { name: 'Anggota Tim 2 (Contoh)', role: 'Staff · Desain Visual' },
                              { name: 'Anggota Tim 3 (Contoh)', role: 'Staff · Video Pendek' },
                            ].map((member) => (
                              <div
                                key={member.name}
                                className="flex items-center justify-between gap-3 rounded-xl bg-[#FCFFE0] text-[#2B192E] px-3 py-2 border border-[#C691A5]/50 transition-transform duration-200 hover:translate-x-1"
                              >
                                <div>
                                  <p className="font-lambada text-sm font-bold text-[#2B192E]">
                                    {member.name}
                                  </p>
                                  <p className="text-[11px] text-[#6E495B]">{member.role}</p>
                                </div>
                                <span className="text-[11px] font-bold text-[#B5175E] whitespace-nowrap">
                                  Terdaftar
                                </span>
                              </div>
                            ))}
                            <div className="pt-1 flex justify-end">
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#B5175E] text-[#FCFFE0] px-3 py-1.5 rounded-xl">
                                <UserPlus className="w-3.5 h-3.5" />
                                <span>Tambah Anggota</span>
                              </span>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="arahan"
                            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="rounded-2xl bg-[#C691A5]/25 border border-[#C691A5] p-4 space-y-3"
                          >
                            <div className="rounded-xl bg-[#FCFFE0] p-3 border border-[#C691A5]/50">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-bold text-[#B5175E]">Arahan Ketua Tim</span>
                                <span className="text-[#6E495B] font-semibold">Perlu Revisi</span>
                              </div>
                              <p className="mt-1 text-xs text-[#2B192E]">
                                Sesuaikan caption pembuka untuk konten Reels minggu ini sebelum jadwal
                                publikasi.
                              </p>
                            </div>
                            <div className="rounded-xl bg-[#FCFFE0] p-3 border border-[#C691A5]/50">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-bold text-[#B5175E]">Pembagian Tugas</span>
                                <span className="text-[#6E495B] font-semibold">Dalam Pengerjaan</span>
                              </div>
                              <p className="mt-1 text-xs text-[#2B192E]">
                                Desain Carousel Tahun Baru — ditugaskan kepada Staff Desain.
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </PopReveal>

          {/* FEATURE 2: CONTENT CALENDAR */}
          <PopReveal delay={0.04}>
            <article className="group/card publika-card-hover relative rounded-[28px] bg-[#D1E86F]/45 border-2 border-[#B5B991] p-6 sm:p-8 lg:p-10 overflow-hidden shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 order-2 lg:order-1">
                  <div className="rounded-[24px] bg-[#FCFFE0] border border-[#B5B991] shadow-sm overflow-hidden">
                    <div className="bg-[#B5B991] px-5 py-3 flex items-center justify-between text-[#FCFFE0]">
                      <span className="font-bwp text-lg flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Content Calendar</span>
                      </span>
                      <span className="text-xs font-semibold text-[#FCFFE0]">
                        Contoh Tampilan · Data Demonstrasi
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="px-4 py-1.5 rounded-full bg-[#34C2C1] text-[#0C4A4A] font-lambada font-bold text-sm">
                          December 2026
                        </span>
                        <span className="text-xs font-semibold text-[#6E495B]">
                          Klik tanggal kalender
                        </span>
                      </div>

                      <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-bold text-[#B5175E]">
                        {['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'].map((day) => (
                          <div key={day} className="py-1">
                            {day}
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1.5">
                        {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => {
                          const hasContent = Boolean(CALENDAR_EVENTS[day]);
                          const isSelected = selectedDay === day;
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => setSelectedDay(day)}
                              className={`h-8 rounded-lg text-xs font-bold tabular-nums transition-all duration-150 active:scale-90 focus-visible:outline-2 focus-visible:outline-[#2B192E] ${
                                isSelected
                                  ? 'bg-[#34C2C1] text-[#0C4A4A] ring-2 ring-[#B5175E] scale-105 shadow-xs'
                                  : hasContent
                                    ? 'bg-[#B5175E] text-[#FCFFE0] hover:bg-[#9E1251] hover:-translate-y-0.5'
                                    : 'bg-[#B5175E]/80 text-[#FCFFE0]/90 hover:bg-[#B5175E]'
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>

                      <div className="pt-1">
                        <p className="text-xs font-bold text-[#B5175E] mb-1.5">
                          Konten Tanggal {selectedDay} Desember 2026
                        </p>
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={selectedDay}
                            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="rounded-2xl bg-[#34C2C1] text-[#0C4A4A] p-3.5 border border-[#B5175E]/35 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <MonochromeContentThumbnail
                                variant={activeCalendarEvent.thumb}
                                className="w-11 h-11"
                              />
                              <div className="min-w-0">
                                <p className="text-[11px] font-bold uppercase tracking-wide">
                                  {activeCalendarEvent.platform}
                                </p>
                                <p className="font-lambada text-sm font-bold truncate">
                                  {activeCalendarEvent.title}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs font-bold tabular-nums bg-[#FCFFE0] text-[#2B192E] px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
                              {activeCalendarEvent.time}
                            </span>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
                  <p className="text-xs font-bold tracking-wide text-[#B5175E]">
                    Fitur 02 · Jadwal Publikasi Terpusat
                  </p>
                  <h3 className="font-bwp text-3xl sm:text-4xl text-[#2B192E] flex items-center gap-3">
                    <span>Content Calendar</span>
                    <Calendar className="w-7 h-7 text-[#B5175E] shrink-0 transition-transform duration-300 group-hover/card:-rotate-12 group-hover/card:scale-110" />
                  </h3>
                  <p className="font-silverstone text-base text-[#4A2538] leading-relaxed">
                    Membantu tim mengatur dan melihat seluruh jadwal publikasi konten dalam satu
                    kalender. Semua jadwal konten tersusun rapi agar tim mudah mengelola perencanaan.
                  </p>
                  <ul className="space-y-2.5 pt-1 text-sm sm:text-base text-[#2B192E]">
                    {[
                      'Melihat jadwal publikasi secara menyeluruh.',
                      'Mengatur tanggal konten dengan rapi.',
                      'Mengetahui konten yang akan dipublikasikan setiap hari.',
                      'Membantu tim mengelola perencanaan konten bersama.',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 mt-1 text-[#B5175E] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </PopReveal>

          {/* FEATURE 3: DEADLINE REMINDER */}
          <PopReveal delay={0.04}>
            <article className="group/card publika-card-hover relative rounded-[28px] bg-[#FCFFE0] border-2 border-[#34C2C1] p-6 sm:p-8 lg:p-10 overflow-hidden shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <p className="text-xs font-bold tracking-wide text-[#B5175E]">
                    Fitur 03 · Pengingat Tenggat Waktu
                  </p>
                  <h3 className="font-bwp text-3xl sm:text-4xl text-[#E84C98] flex items-center gap-3">
                    <span>Deadline Reminder</span>
                    <Bell className="w-7 h-7 text-[#34C2C1] shrink-0 transition-transform duration-300 group-hover/card:rotate-15 group-hover/card:scale-110" />
                  </h3>
                  <p className="font-silverstone text-base text-[#4A2538] leading-relaxed">
                    Membantu anggota tim mengetahui dan mengingat deadline pengerjaan konten sebelum
                    konten harus dipublikasikan.
                  </p>
                  <ul className="space-y-2.5 pt-1 text-sm sm:text-base text-[#2B192E]">
                    {[
                      'Melihat daftar deadline terdekat secara berurutan.',
                      'Mengetahui jumlah tugas yang perlu diselesaikan.',
                      'Mendapatkan pengingat sebelum deadline tiba.',
                      'Mengurangi risiko keterlambatan pekerjaan.',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 mt-1 text-[#B5175E] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-[24px] bg-[#D1E86F] border border-[#A9BE53] shadow-sm overflow-hidden">
                    <div className="bg-[#ECFAAC] px-5 py-3 flex items-center justify-between text-[#E84C98] border-b border-[#A9BE53]/40">
                      <span className="font-bwp text-lg flex items-center gap-2">
                        <Bell className="w-4 h-4" />
                        <span>Deadline Reminder</span>
                      </span>
                      <span className="text-xs font-semibold text-[#4D6A11]">
                        Contoh Tampilan · Data Demonstrasi
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 space-y-4">
                      <div className="rounded-2xl bg-[#34C2C1] p-4 text-[#0C4A4A]">
                        <p className="font-bwp text-base mb-2.5">Ringkasan</p>
                        <div className="grid grid-cols-3 gap-2.5 text-center">
                          <div className="rounded-xl bg-[#FCFFE0] p-2.5">
                            <p className="text-[11px] font-semibold text-[#6E495B]">Total Konten</p>
                            <p className="font-hellprint text-xl text-[#B5175E] tabular-nums">3</p>
                          </div>
                          <div className="rounded-xl bg-[#FCFFE0] p-2.5">
                            <p className="text-[11px] font-semibold text-[#6E495B]">Segera Deadline</p>
                            <p className="font-hellprint text-xl text-[#B5175E] tabular-nums">2</p>
                          </div>
                          <div className="rounded-xl bg-[#FCFFE0] p-2.5">
                            <p className="text-[11px] font-semibold text-[#6E495B]">Terlambat</p>
                            <p className="font-hellprint text-xl text-[#B5175E] tabular-nums">1</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <p className="font-bwp text-base text-[#2B192E]">Deadline Terdekat</p>
                        {[
                          {
                            title: 'Instagram Reels — Tips Produktif Ala Gen Z',
                            time: '17.00 WIB',
                            countdown: '1 Hari Lagi',
                            tone: 'bg-[#34C2C1] text-[#0C4A4A]',
                            thumb: 'reels' as const,
                          },
                          {
                            title: 'Instagram Carousel — Happy New Year',
                            time: '16.00 WIB',
                            countdown: '2 Hari Lagi',
                            tone: 'bg-[#B5175E] text-[#FCFFE0]',
                            thumb: 'carousel' as const,
                          },
                          {
                            title: 'Instagram Snapgram — Work-Life Balance',
                            time: '17.00 WIB',
                            countdown: '3 Hari Lagi',
                            tone: 'bg-[#FCFFE0] text-[#2B192E]',
                            thumb: 'snapgram' as const,
                          },
                        ].map((item) => (
                          <div
                            key={item.title}
                            className={`rounded-2xl ${item.tone} border border-[#2B192E]/15 px-3.5 py-2.5 flex items-center justify-between gap-3 transition-transform duration-200 hover:translate-x-1`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <MonochromeContentThumbnail
                                variant={item.thumb}
                                className="w-10 h-10"
                              />
                              <div className="min-w-0">
                                <p className="font-lambada text-sm font-bold truncate">
                                  {item.title}
                                </p>
                                <p className="text-[11px] opacity-85 tabular-nums">{item.time}</p>
                              </div>
                            </div>
                            <span className="text-xs font-bold tabular-nums bg-[#FCFFE0] text-[#B5175E] px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
                              {item.countdown}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </PopReveal>

          {/* FEATURE 4: PERFORMANCE MONITORING */}
          <PopReveal delay={0.04}>
            <article className="group/card publika-card-hover relative rounded-[28px] bg-[#8BFCFA]/30 border-2 border-[#34C2C1] p-6 sm:p-8 lg:p-10 overflow-hidden shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 order-2 lg:order-1">
                  <div className="rounded-[24px] bg-[#FCFFE0] border border-[#34959C] shadow-sm overflow-hidden">
                    <div className="bg-[#8BFCFA] px-5 py-3 flex items-center justify-between gap-2 text-[#0C4A4A]">
                      <span className="font-bwp text-lg flex items-center gap-2">
                        <ClipboardCheck className="w-4 h-4 shrink-0" />
                        <span>Performance Monitoring</span>
                      </span>
                      <span className="text-xs font-semibold text-right">
                        Contoh Tampilan · Data Demonstrasi
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 space-y-4">
                      <div className="grid grid-cols-3 gap-2">
                        {(['Tim', 'Konten', 'Anggota'] as const).map((tab) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setMonitoringTab(tab)}
                            className={`py-2 rounded-xl text-xs font-bold active:scale-[0.96] transition-all duration-200 ${
                              monitoringTab === tab
                                ? 'bg-[#B5175E] text-[#FCFFE0] shadow-xs'
                                : 'bg-[#ECFAAC] text-[#2B192E] border border-[#B5175E]/25 hover:bg-[#D1E86F]'
                            }`}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between px-3.5 py-2 rounded-full bg-[#D1E86F]/75 text-xs text-[#2B192E]">
                        <span>Cari progres {monitoringTab.toLowerCase()}...</span>
                        <Search className="w-3.5 h-3.5 text-[#B5175E]" />
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={monitoringTab}
                          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="rounded-2xl bg-[#B5175E] p-3.5 space-y-2.5 text-[#FCFFE0]"
                        >
                          {monitoringTab === 'Anggota' &&
                            [
                              { name: 'Ketua Tim (Contoh)', status: 'Memberi Review', pct: '90%' },
                              { name: 'Staff 1 (Contoh)', status: 'Konten Disetujui', pct: '100%' },
                              { name: 'Staff 2 (Contoh)', status: 'Menunggu Review', pct: '75%' },
                              { name: 'Staff 3 (Contoh)', status: 'Perlu Revisi', pct: '55%' },
                            ].map((row) => (
                              <div
                                key={row.name}
                                className="rounded-xl bg-[#FCFFE0] text-[#2B192E] p-2.5 space-y-1.5 transition-transform duration-200 hover:translate-x-1"
                              >
                                <div className="flex items-center justify-between text-xs">
                                  <span className="font-lambada text-sm font-bold">{row.name}</span>
                                  <span className="font-bold text-[#B5175E]">{row.status}</span>
                                </div>
                                <div className="w-full h-2 rounded-full bg-[#C691A5]/35 overflow-hidden">
                                  <div
                                    className="h-full bg-[#34C2C1] rounded-full transition-all duration-300"
                                    style={{ width: row.pct }}
                                  />
                                </div>
                              </div>
                            ))}

                          {monitoringTab === 'Konten' &&
                            [
                              { title: 'Reels Tips Produktif', status: 'Siap Publikasi', pct: '100%' },
                              { title: 'Carousel Panduan Tim', status: 'Review Ketua Tim', pct: '80%' },
                              {
                                title: 'Snapgram Work-Life Balance',
                                status: 'Revisi Minor',
                                pct: '60%',
                              },
                            ].map((row) => (
                              <div
                                key={row.title}
                                className="rounded-xl bg-[#FCFFE0] text-[#2B192E] p-2.5 space-y-1.5 transition-transform duration-200 hover:translate-x-1"
                              >
                                <div className="flex items-center justify-between text-xs">
                                  <span className="font-lambada text-sm font-bold">{row.title}</span>
                                  <span className="font-bold text-[#B5175E]">{row.status}</span>
                                </div>
                                <div className="w-full h-2 rounded-full bg-[#C691A5]/35 overflow-hidden">
                                  <div
                                    className="h-full bg-[#B5175E] rounded-full transition-all duration-300"
                                    style={{ width: row.pct }}
                                  />
                                </div>
                              </div>
                            ))}

                          {monitoringTab === 'Tim' && (
                            <div className="rounded-xl bg-[#FCFFE0] text-[#2B192E] p-3.5 space-y-2 text-xs">
                              <p className="font-bold text-[#B5175E]">Ringkasan Perkembangan Tim</p>
                              <p className="text-[#4A2538] leading-relaxed">
                                Ketua tim memantau kinerja setiap anggota (staff) serta perkembangan
                                konten yang dikelola, sehingga produktivitas tim dan efektivitas
                                publikasi dapat dievaluasi dengan lebih mudah.
                              </p>
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
                  <p className="text-xs font-bold tracking-wide text-[#B5175E]">
                    Fitur 04 · Evaluasi &amp; Review Ketua Tim
                  </p>
                  <h3 className="font-bwp text-3xl sm:text-4xl text-[#0C4A4A] flex items-center gap-3">
                    <span>Performance Monitoring</span>
                    <ClipboardCheck className="w-7 h-7 text-[#B5175E] shrink-0 transition-transform duration-300 group-hover/card:-rotate-12 group-hover/card:scale-110" />
                  </h3>
                  <p className="font-silverstone text-base text-[#4A2538] leading-relaxed">
                    Memungkinkan ketua tim memantau kinerja setiap anggota (staff) serta perkembangan
                    konten yang dikelola, sehingga produktivitas tim dan efektivitas publikasi dapat
                    dievaluasi dengan lebih mudah.
                  </p>
                  <ul className="space-y-2.5 pt-1 text-sm sm:text-base text-[#2B192E]">
                    {[
                      'Memantau pekerjaan anggota secara berkala.',
                      'Melihat perkembangan tugas hingga selesai.',
                      'Memastikan tugas dikerjakan sesuai tanggung jawab.',
                      'Memberikan review dan revisi secara terarah.',
                      'Menambahkan tugas serta memberikan arahan kepada staff.',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 mt-1 text-[#B5175E] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </PopReveal>
        </div>
      </div>
    </section>
  );
};
