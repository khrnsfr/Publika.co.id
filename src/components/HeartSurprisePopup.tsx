import React, { useEffect, useState } from 'react';
import { ArrowRight, Calendar, ClipboardCheck, Heart, Sparkles, Users, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PUBLIKA_CONFIG, getPublikaAuthUrl } from '../config/appConfig';

export interface BurstOrigin {
  x: number;
  y: number;
}

export type PopupMode = 'surprise' | 'quickstart';

interface HeartSurprisePopupProps {
  open: boolean;
  mode: PopupMode;
  origin: BurstOrigin | null;
  onClose: () => void;
}

interface MiniHeartSpec {
  id: number;
  angleDeg: number;
  radius: number;
  size: number;
  color: string;
  delay: number;
  spin: number;
}

interface SparkleParticleSpec {
  id: number;
  angleDeg: number;
  radius: number;
  size: number;
  color: string;
  delay: number;
  isStar: boolean;
}

const MINI_HEARTS: MiniHeartSpec[] = [
  { id: 1, angleDeg: -75, radius: 92, size: 22, color: '#E84C98', delay: 0.14, spin: -18 },
  { id: 2, angleDeg: -25, radius: 108, size: 18, color: '#FF7EB6', delay: 0.18, spin: 22 },
  { id: 3, angleDeg: 25, radius: 100, size: 24, color: '#B5175E', delay: 0.16, spin: -14 },
  { id: 4, angleDeg: 75, radius: 94, size: 17, color: '#FF9ECE', delay: 0.22, spin: 26 },
  { id: 5, angleDeg: 128, radius: 104, size: 21, color: '#E84C98', delay: 0.19, spin: -20 },
  { id: 6, angleDeg: 175, radius: 96, size: 16, color: '#FF7EB6', delay: 0.24, spin: 18 },
  { id: 7, angleDeg: 222, radius: 110, size: 22, color: '#B5175E', delay: 0.17, spin: -24 },
  { id: 8, angleDeg: 268, radius: 92, size: 18, color: '#FF9ECE', delay: 0.21, spin: 16 },
];

const SPARKLE_PARTICLES: SparkleParticleSpec[] = [
  { id: 1, angleDeg: -95, radius: 122, size: 18, color: '#FFE152', delay: 0.12, isStar: true },
  { id: 2, angleDeg: -50, radius: 132, size: 12, color: '#8BFCFA', delay: 0.2, isStar: false },
  { id: 3, angleDeg: -8, radius: 126, size: 20, color: '#FFE152', delay: 0.15, isStar: true },
  { id: 4, angleDeg: 42, radius: 136, size: 14, color: '#FCFFE0', delay: 0.23, isStar: true },
  { id: 5, angleDeg: 92, radius: 124, size: 11, color: '#34C2C1', delay: 0.18, isStar: false },
  { id: 6, angleDeg: 142, radius: 130, size: 19, color: '#FFE152', delay: 0.16, isStar: true },
  { id: 7, angleDeg: 192, radius: 126, size: 12, color: '#FF9ECE', delay: 0.24, isStar: false },
  { id: 8, angleDeg: 238, radius: 134, size: 18, color: '#8BFCFA', delay: 0.14, isStar: true },
  { id: 9, angleDeg: -145, radius: 74, size: 10, color: '#FFE152', delay: 0.26, isStar: false },
  { id: 10, angleDeg: 15, radius: 76, size: 10, color: '#FCFFE0', delay: 0.28, isStar: false },
  { id: 11, angleDeg: 110, radius: 72, size: 15, color: '#FFE152', delay: 0.25, isStar: true },
  { id: 12, angleDeg: 205, radius: 76, size: 11, color: '#8BFCFA', delay: 0.27, isStar: false },
];

const PinkHeartSvg: React.FC<{ className?: string; color?: string; highlight?: boolean }> = ({
  className = 'w-full h-full',
  color = '#E84C98',
  highlight = false,
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 56C32 56 8 40.6 8 22.8C8 14.8 14.3 9 21.8 9C26.4 9 30.3 11.4 32 14.9C33.7 11.4 37.6 9 42.2 9C49.7 9 56 14.8 56 22.8C56 40.6 32 56 32 56Z"
      fill={color}
      stroke="#FCFFE0"
      strokeWidth={highlight ? '2.5' : '1.6'}
    />
    {highlight && (
      <path
        d="M17.5 21.5C17.5 17.8 20.1 15 23.5 14.5"
        stroke="#FCFFE0"
        strokeOpacity="0.85"
        strokeWidth="3"
        strokeLinecap="round"
      />
    )}
  </svg>
);

const FourPointSparkSvg: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-full h-full',
  color = '#FFE152',
}) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 2C17.4 10.6 21.4 14.6 30 16C21.4 17.4 17.4 21.4 16 30C14.6 21.4 10.6 17.4 2 16C10.6 14.6 14.6 10.6 16 2Z"
      fill={color}
    />
  </svg>
);

const TypingText: React.FC<{
  text: string;
  active: boolean;
  speedMs?: number;
  className?: string;
}> = ({ text, active, speedMs = 26, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setVisibleCount(0);
      return;
    }
    if (prefersReduced) {
      setVisibleCount(text.length);
      return;
    }

    setVisibleCount(0);
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setVisibleCount(current);
      if (current >= text.length) {
        window.clearInterval(interval);
      }
    }, speedMs);

    return () => window.clearInterval(interval);
  }, [active, text, speedMs, prefersReduced]);

  const isTyping = active && !prefersReduced && visibleCount < text.length;

  return (
    <span className={className}>
      {text.slice(0, visibleCount)}
      {isTyping && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[0.95em] align-middle ml-0.5 bg-[#E84C98] animate-pulse"
        />
      )}
    </span>
  );
};

export const HeartSurprisePopup: React.FC<HeartSurprisePopupProps> = ({
  open,
  mode,
  origin,
  onClose,
}) => {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'idle' | 'heart-burst' | 'modal'>('idle');
  const [viewportCenter, setViewportCenter] = useState<{ x: number; y: number }>({
    x: 640,
    y: 360,
  });

  useEffect(() => {
    if (!open) return;

    const cx = typeof window !== 'undefined' ? window.innerWidth / 2 : 640;
    const cy = typeof window !== 'undefined' ? window.innerHeight / 2 : 360;
    setViewportCenter({ x: cx, y: cy });

    if (prefersReduced) {
      setPhase('modal');
      return;
    }

    setPhase('heart-burst');
    const timer = window.setTimeout(() => {
      setPhase('modal');
    }, 920);

    return () => window.clearTimeout(timer);
  }, [open, prefersReduced]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const startX = origin ? origin.x - viewportCenter.x : 0;
  const startY = origin ? origin.y - viewportCenter.y : 140;

  const isQuickStart = mode === 'quickstart';
  const typedHeading = isQuickStart
    ? 'Mulai Kelola Konten di PUBLIKA'
    : 'Kejutan Manis dari PUBLIKA!';

  return (
    <AnimatePresence onExitComplete={() => setPhase('idle')}>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="heart-surprise-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.28 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B192E]/45 backdrop-blur-xs"
          onClick={phase === 'modal' ? onClose : undefined}
        >
          {/* FASE 1: Satu Hati Pink Muncul dari Titik Tombol -> Membesar -> Dikelilingi Hati Kecil & Sparkles */}
          <AnimatePresence>
            {phase === 'heart-burst' && !prefersReduced && (
              <motion.div
                key="heart-burst-stage"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.25 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center"
              >
                {/* Hati Pink Utama Muncul dari Titik Klik Tombol */}
                <motion.div
                  initial={{ x: startX, y: startY, scale: 0.22, rotate: -16, opacity: 0.95 }}
                  animate={{
                    x: [startX, startX * 0.25, 0],
                    y: [startY, startY * 0.15 - 24, 0],
                    scale: [0.22, 1.38, 1.15],
                    rotate: [-16, 10, 0],
                    opacity: [0.95, 1, 1],
                  }}
                  transition={{
                    duration: 0.72,
                    times: [0, 0.65, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex items-center justify-center"
                >
                  {/* Aura Pink Lembut di Belakang Hati */}
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: [0.5, 1.7, 1.45], opacity: [0, 0.75, 0.45] }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                    className="absolute w-36 h-36 rounded-full bg-[#FF8AC4]/45 blur-xl"
                  />

                  {/* Hati Utama */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_10px_24px_rgba(232,76,152,0.45)]">
                    <PinkHeartSvg color="#E84C98" highlight />
                  </div>

                  {/* Beberapa Hati Kecil Mengelilingi */}
                  {MINI_HEARTS.map((heart) => {
                    const rad = (heart.angleDeg * Math.PI) / 180;
                    const tx = Math.cos(rad) * heart.radius;
                    const ty = Math.sin(rad) * heart.radius;
                    const orbitX = Math.cos(rad + 0.42) * (heart.radius + 14);
                    const orbitY = Math.sin(rad + 0.42) * (heart.radius + 14);
                    return (
                      <motion.div
                        key={heart.id}
                        initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
                        animate={{
                          x: [0, tx, orbitX],
                          y: [0, ty, orbitY],
                          scale: [0, 1.15, 0.92],
                          opacity: [0, 1, 0.9],
                          rotate: [0, heart.spin, heart.spin * 1.4],
                        }}
                        transition={{
                          duration: 0.72,
                          delay: heart.delay,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ width: heart.size, height: heart.size }}
                        className="absolute"
                      >
                        <PinkHeartSvg color={heart.color} />
                      </motion.div>
                    );
                  })}

                  {/* Sparkling Particles Bergerak Mengelilingi */}
                  {SPARKLE_PARTICLES.map((spark) => {
                    const rad = (spark.angleDeg * Math.PI) / 180;
                    const tx = Math.cos(rad) * spark.radius;
                    const ty = Math.sin(rad) * spark.radius;
                    const driftX = Math.cos(rad - 0.35) * (spark.radius + 18);
                    const driftY = Math.sin(rad - 0.35) * (spark.radius + 18);
                    return (
                      <motion.div
                        key={spark.id}
                        initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: -30 }}
                        animate={{
                          x: [0, tx, driftX],
                          y: [0, ty, driftY],
                          scale: [0, 1.3, 0.8],
                          opacity: [0, 1, 0.85],
                          rotate: [-30, 45, 90],
                        }}
                        transition={{
                          duration: 0.74,
                          delay: spark.delay,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ width: spark.size, height: spark.size }}
                        className="absolute"
                      >
                        {spark.isStar ? (
                          <FourPointSparkSvg color={spark.color} />
                        ) : (
                          <span
                            className="block w-full h-full rounded-full shadow-xs"
                            style={{ backgroundColor: spark.color }}
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* FASE 2: Modal Pop-up Muncul Setelah Animasi Hati Selesai */}
          {phase === 'modal' && (
            <motion.div
              key="surprise-modal-card"
              initial={
                prefersReduced
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.72, y: 24, rotate: -1.5 }
              }
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.86, y: 16, rotate: 1 }
              }
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-[30px] bg-[#FCFFE0] border-2 border-[#E84C98] p-6 sm:p-7 shadow-2xl space-y-5 overflow-hidden"
            >
              {/* Aksen Hati & Sparkle Dekoratif Halus di Sudut Pop-up */}
              <motion.div
                initial={prefersReduced ? false : { scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: [-6, 6, -6] }}
                transition={{
                  scale: { type: 'spring', stiffness: 280, damping: 16, delay: 0.12 },
                  rotate: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="pointer-events-none absolute -top-2 left-6 w-8 h-8 opacity-85"
              >
                <FourPointSparkSvg color="#FFE152" />
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { scale: 0 }}
                animate={{ scale: [1, 1.15, 1] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.2,
                }}
                className="pointer-events-none absolute bottom-3 left-5 w-6 h-6 opacity-70"
              >
                <PinkHeartSvg color="#FF8AC4" />
              </motion.div>

              {/* Header Modal + Tombol Close Beranimasi Halus */}
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <motion.div
                    initial={prefersReduced ? false : { scale: 0.5, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 16, delay: 0.08 }}
                    className="relative shrink-0"
                  >
                    <img
                      src={PUBLIKA_CONFIG.assets.logo}
                      alt="PUBLIKA"
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#E84C98]/50 shadow-xs"
                    />
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#E84C98] text-[#FCFFE0] flex items-center justify-center shadow-xs">
                      <Heart className="w-3 h-3 fill-current" />
                    </span>
                  </motion.div>

                  <div className="min-w-0">
                    <h2
                      id="heart-surprise-title"
                      className="font-lambada font-bold text-xl text-[#2B192E] leading-snug"
                    >
                      <TypingText text={typedHeading} active={phase === 'modal'} speedMs={24} />
                    </h2>
                    <motion.p
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.35 }}
                      className="font-welcome text-2xl text-[#B5175E] leading-none mt-0.5"
                    >
                      Publika, Let’s make it public!
                    </motion.p>
                  </div>
                </div>

                <motion.button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup pop-up"
                  whileHover={prefersReduced ? undefined : { scale: 1.12, rotate: 90 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.88 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 18 }}
                  className="shrink-0 p-2 rounded-xl bg-[#ECFAAC] border border-[#E84C98]/35 text-[#B5175E] hover:bg-[#E84C98] hover:text-[#FCFFE0] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#B5175E]"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Konten Teks dengan Efek Fade-In Bertahap */}
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42 }}
                className="font-silverstone text-sm text-[#4A2538] leading-relaxed"
              >
                {isQuickStart ? (
                  <>
                    Tombol <span className="font-bold text-[#B5175E]">(+)</span> pada aplikasi
                    PUBLIKA digunakan tim untuk menambahkan jadwal konten baru ke dalam{' '}
                    <span className="font-semibold">Content Calendar</span> dan membagikannya di{' '}
                    <span className="font-semibold">Team Workspace</span>.
                  </>
                ) : (
                  <>
                    Dari ide hingga publikasi, semua rencana konten tim media dan content creator
                    kini terasa lebih ringan, manis, dan terkendali dalam satu tempat.
                  </>
                )}
              </motion.p>

              {/* Tiga Kartu Highlight dengan Staggered Fade-In */}
              <div className="grid grid-cols-1 gap-2 text-xs text-[#2B192E]">
                {[
                  {
                    Icon: Calendar,
                    text: 'Susun tanggal publikasi & pengingat deadline',
                  },
                  {
                    Icon: Users,
                    text: 'Atur pembagian tugas bersama anggota tim',
                  },
                  {
                    Icon: ClipboardCheck,
                    text: 'Pantau progres & review oleh ketua tim',
                  },
                ].map((item, idx) => {
                  const Icon = item.Icon;
                  return (
                    <motion.div
                      key={item.text}
                      initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.52 + idx * 0.09 }}
                      className="rounded-xl bg-[#FFFAD7] border border-[#E84C98]/30 px-3.5 py-2.5 flex items-center gap-2.5"
                    >
                      <Icon className="w-4 h-4 text-[#B5175E] shrink-0" />
                      <span>{item.text}</span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Tombol Aksi & Close yang Halus */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.8 }}
                className="flex flex-wrap items-center justify-end gap-3 pt-1"
              >
                <motion.button
                  type="button"
                  onClick={onClose}
                  whileHover={prefersReduced ? undefined : { scale: 1.04, y: -1 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                  className="px-4 py-2.5 rounded-xl bg-[#ECFAAC] border border-[#B5175E]/35 text-sm font-bold text-[#2B192E] hover:bg-[#D1E86F] transition-colors duration-200"
                >
                  Tutup
                </motion.button>
                <motion.a
                  href={getPublikaAuthUrl('register')}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { scale: 1.04, y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B5175E] text-sm font-bold text-[#FCFFE0] hover:bg-[#9E1251] shadow-xs transition-colors duration-200"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Buka Aplikasi PUBLIKA</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </motion.a>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface FloatingHeartTriggerProps {
  onTrigger: (origin: BurstOrigin) => void;
}

/**
 * Tombol hati pink menggemaskan di sudut layar sebagai pemicu kejutan pop-up interaktif
 * tanpa mengubah struktur, layout, warna, atau copywriting halaman yang sudah ada.
 */
export const FloatingHeartTrigger: React.FC<FloatingHeartTriggerProps> = ({ onTrigger }) => {
  const prefersReduced = useReducedMotion();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onTrigger({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label="Buka kejutan pop-up interaktif PUBLIKA"
      title="Klik untuk kejutan manis PUBLIKA"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.5, y: 20 }}
      animate={
        prefersReduced
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 1, scale: 1, y: [0, -6, 0] }
      }
      transition={{
        opacity: { duration: 0.45, delay: 0.9 },
        scale: { type: 'spring', stiffness: 260, damping: 16, delay: 0.9 },
        y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 1.3 },
      }}
      whileHover={prefersReduced ? undefined : { scale: 1.14, rotate: -6 }}
      whileTap={prefersReduced ? undefined : { scale: 0.88 }}
      className="fixed bottom-5 right-5 z-40 group flex items-center justify-center w-14 h-14 rounded-full bg-[#E84C98] border-2 border-[#FCFFE0] text-[#FCFFE0] shadow-lg hover:bg-[#B5175E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5175E]"
    >
      <Heart className="w-6 h-6 fill-[#FCFFE0] text-[#FCFFE0] transition-transform duration-300 group-hover:scale-110" />
      <span
        aria-hidden="true"
        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FFE152] border border-[#B5175E]/40 flex items-center justify-center"
      >
        <Sparkles className="w-2.5 h-2.5 text-[#B5175E]" />
      </span>
    </motion.button>
  );
};
