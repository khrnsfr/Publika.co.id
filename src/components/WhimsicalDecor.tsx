import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface DecorProps {
  className?: string;
  color?: string;
  delay?: number;
  duration?: number;
}

/**
 * Klaster bintang berkilau 4-sudut bergaya retro-whimsical yang jelas dan ceria.
 */
export const SparkleStar: React.FC<DecorProps & { secondaryColor?: string }> = ({
  className = 'w-12 h-12',
  color = '#FFE152',
  secondaryColor = '#E84C98',
  delay = 0,
  duration = 3.4,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      initial={prefersReduced ? false : { opacity: 0, scale: 0, rotate: -30 }}
      animate={
        prefersReduced
          ? { opacity: 1, scale: 1, rotate: 0 }
          : {
              opacity: [0.8, 1, 0.78, 1],
              scale: [0.92, 1.15, 0.95, 1.08, 0.92],
              rotate: [-6, 10, -4, 8, -6],
            }
      }
      transition={{
        opacity: { duration, repeat: Infinity, ease: 'easeInOut', delay },
        scale: { duration, repeat: Infinity, ease: 'easeInOut', delay },
        rotate: { duration: duration * 1.4, repeat: Infinity, ease: 'easeInOut', delay },
      }}
    >
      {/* Bintang utama */}
      <path
        d="M30 8C32.2 21 39 27.8 52 30C39 32.2 32.2 39 30 52C27.8 39 21 32.2 8 30C21 27.8 27.8 21 30 8Z"
        fill={color}
        stroke="#B5175E"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <circle cx="30" cy="30" r="3.2" fill="#FCFFE0" />
      {/* Bintang kecil pendamping */}
      <path
        d="M52 8C52.9 12.6 55.4 15.1 60 16C55.4 16.9 52.9 19.4 52 24C51.1 19.4 48.6 16.9 44 16C48.6 15.1 51.1 12.6 52 8Z"
        fill={secondaryColor}
      />
      <circle cx="13" cy="49" r="2.6" fill="#34C2C1" />
    </motion.svg>
  );
};

/**
 * Bunga retro 5-kelopak dengan daun kecil & ayunan lembut.
 */
export const SwayingBlossom: React.FC<DecorProps & { petalColor?: string; centerColor?: string }> = ({
  className = 'w-14 h-14',
  petalColor = '#E84C98',
  centerColor = '#FFE152',
  delay = 0.2,
  duration = 4.4,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none origin-bottom ${className}`}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.4 }}
      animate={
        prefersReduced
          ? { opacity: 0.95, scale: 1 }
          : {
              opacity: 0.95,
              scale: 1,
              rotate: [-6, 7, -6],
              y: [0, -5, 0],
            }
      }
      transition={{
        opacity: { duration: 0.5, delay },
        scale: { type: 'spring', stiffness: 250, damping: 16, delay },
        rotate: { duration, repeat: Infinity, ease: 'easeInOut', delay },
        y: { duration: duration * 0.85, repeat: Infinity, ease: 'easeInOut', delay },
      }}
    >
      {/* Tangkai & daun kecil */}
      <path d="M32 38C32 46 31 53 33 59" stroke="#4D6A11" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M32 50C25 48 21 44 21 40C26 40 30 43 32 50Z" fill="#D1E86F" stroke="#4D6A11" strokeWidth="1.4" />
      {/* 5 Kelopak */}
      <circle cx="32" cy="14" r="8" fill={petalColor} />
      <circle cx="44.5" cy="23" r="8" fill={petalColor} />
      <circle cx="39.8" cy="37.5" r="8" fill={petalColor} />
      <circle cx="24.2" cy="37.5" r="8" fill={petalColor} />
      <circle cx="19.5" cy="23" r="8" fill={petalColor} />
      <circle cx="32" cy="27" r="7" fill={centerColor} stroke="#FCFFE0" strokeWidth="2" />
    </motion.svg>
  );
};

/**
 * Pita lengkung whimsical dengan simpul manis yang melayang lembut.
 */
export const FloatingRibbon: React.FC<DecorProps & { accentColor?: string }> = ({
  className = 'w-20 h-14',
  color = '#E84C98',
  accentColor = '#34C2C1',
  delay = 0.25,
  duration = 5.0,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 96 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.65, rotate: -10 }}
      animate={
        prefersReduced
          ? { opacity: 0.92, scale: 1 }
          : {
              opacity: 0.92,
              scale: 1,
              y: [0, -8, 0],
              rotate: [-4, 5, -4],
            }
      }
      transition={{
        opacity: { duration: 0.5, delay },
        scale: { type: 'spring', stiffness: 220, damping: 16, delay },
        y: { duration, repeat: Infinity, ease: 'easeInOut', delay },
        rotate: { duration: duration * 1.15, repeat: Infinity, ease: 'easeInOut', delay },
      }}
    >
      {/* Simpul pita kiri & kanan */}
      <path
        d="M46 28C36 16 18 14 14 24C11 32 25 36 46 28Z"
        fill={color}
        fillOpacity="0.88"
        stroke="#B5175E"
        strokeWidth="1.6"
      />
      <path
        d="M50 28C60 16 78 14 82 24C85 32 71 36 50 28Z"
        fill={color}
        fillOpacity="0.88"
        stroke="#B5175E"
        strokeWidth="1.6"
      />
      {/* Ekor pita melambai */}
      <path
        d="M45 31C37 40 28 48 18 54"
        stroke={accentColor}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M51 31C59 41 69 48 79 54"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="48" cy="28" r="5" fill="#FFE152" stroke="#B5175E" strokeWidth="1.6" />
    </motion.svg>
  );
};

/**
 * Doodle hati / kelopak kecil melayang lembut.
 */
export const DoodleSparkHeart: React.FC<DecorProps> = ({
  className = 'w-9 h-9',
  color = '#E84C98',
  delay = 0.3,
  duration = 4.0,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      initial={prefersReduced ? false : { opacity: 0, scale: 0 }}
      animate={
        prefersReduced
          ? { opacity: 0.9, scale: 1 }
          : {
              opacity: 0.9,
              scale: [1, 1.14, 1],
              y: [0, -6, 0],
              rotate: [-8, 8, -8],
            }
      }
      transition={{
        opacity: { duration: 0.45, delay },
        scale: { duration, repeat: Infinity, ease: 'easeInOut', delay },
        y: { duration: duration * 1.1, repeat: Infinity, ease: 'easeInOut', delay },
        rotate: { duration: duration * 1.3, repeat: Infinity, ease: 'easeInOut', delay },
      }}
    >
      <path
        d="M18 30C18 30 5.5 21.8 5.5 13.2C5.5 9 8.8 6 12.6 6C15 6 17 7.3 18 9C19 7.3 21 6 23.4 6C27.2 6 30.5 9 30.5 13.2C30.5 21.8 18 30 18 30Z"
        fill={color}
        stroke="#FCFFE0"
        strokeWidth="1.5"
      />
    </motion.svg>
  );
};
