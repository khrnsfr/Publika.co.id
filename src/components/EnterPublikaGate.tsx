import React, { useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PUBLIKA_CONFIG } from '../config/appConfig';
import { FloralCornerOrnament, VintageGateDivider } from './VintageOrnaments';
import { FloatingRibbon, SparkleStar, SwayingBlossom } from './WhimsicalDecor';

interface EnterPublikaGateProps {
  visible: boolean;
  onEnter: () => void;
}

export const EnterPublikaGate: React.FC<EnterPublikaGateProps> = ({ visible, onEnter }) => {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enter-publika-title"
          initial={{ opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.03 }
          }
          transition={{ duration: prefersReduced ? 0.15 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FCFFE0] vintage-dot-pattern p-4 sm:p-6 overflow-hidden"
        >
          {/* Ornamen Floral Sudut */}
          <FloralCornerOrnament
            className="absolute top-4 left-4 w-24 h-18 sm:w-32 sm:h-24 opacity-45 pointer-events-none"
            color="#B5175E"
          />
          <FloralCornerOrnament
            flip
            className="absolute top-4 right-4 w-24 h-18 sm:w-32 sm:h-24 opacity-45 pointer-events-none"
            color="#B5175E"
          />

          {/* Ornamen Whimsical */}
          <div className="pointer-events-none absolute top-14 right-8 sm:right-20">
            <FloatingRibbon
              className="w-16 h-11 sm:w-20 sm:h-14"
              color="#E84C98"
              accentColor="#34C2C1"
              delay={0.15}
            />
          </div>
          <div className="pointer-events-none absolute bottom-20 left-6 sm:left-20">
            <SwayingBlossom
              className="w-12 h-12 sm:w-14 sm:h-14"
              petalColor="#E84C98"
              centerColor="#FFE152"
              delay={0.2}
            />
          </div>
          <div className="pointer-events-none absolute bottom-24 right-8 sm:right-24">
            <SparkleStar
              className="w-10 h-10 sm:w-12 sm:h-12"
              color="#FFE152"
              secondaryColor="#34C2C1"
              delay={0.1}
            />
          </div>

          {/* Kartu Selamat Datang */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="relative z-10 w-full max-w-lg rounded-[32px] bg-[#FFFAD7] border-2 border-[#B5175E]/45 px-6 py-9 sm:px-10 sm:py-11 text-center shadow-xl space-y-6"
          >
            <div className="flex flex-col items-center space-y-3">
              <motion.img
                src={PUBLIKA_CONFIG.assets.logo}
                alt="PUBLIKA"
                referrerPolicy="no-referrer"
                initial={prefersReduced ? false : { scale: 0.7, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                className="w-20 h-20 rounded-full object-cover border-4 border-[#FCFFE0] shadow-md"
              />

              <h1
                id="enter-publika-title"
                className="font-hellprint-shadow text-4xl sm:text-5xl tracking-wide text-[#B5175E]"
              >
                PUBLIKA
              </h1>

              <p className="font-welcome text-3xl sm:text-4xl text-[#B5175E] leading-tight">
                Publika, Let’s make it public!
              </p>
            </div>

            <p className="font-silverstone text-sm sm:text-base text-[#4A2538] leading-relaxed max-w-md mx-auto">
              Dari ide hingga publikasi, semua lebih terkendali dalam satu platform Content Planner
              untuk tim media dan content creator.
            </p>

            <div className="pt-1 flex justify-center">
              <motion.button
                type="button"
                onClick={onEnter}
                whileHover={prefersReduced ? undefined : { scale: 1.05, y: -3 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-[#B5175E] text-[#FCFFE0] font-bold text-base sm:text-lg shadow-md hover:bg-[#9E1251] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5175E]"
              >
                <Sparkles className="w-5 h-5 text-[#FFE152]" />
                <span>Enter Publika</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            </div>
          </motion.div>

          {/* Gerbang Vintage di Bawah Overlay */}
          <div className="absolute bottom-0 inset-x-0 pointer-events-none opacity-80">
            <VintageGateDivider />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
