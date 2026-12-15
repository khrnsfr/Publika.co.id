import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Scroll reveal standar dengan slide-up + fade-in yang halus dan bersih.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 22,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Reveal halus untuk judul section tanpa memotong ascender/descender font dekoratif.
 */
export const MaskReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.58, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Playful pop reveal dengan spring lembut untuk kartu.
 */
export const PopReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        opacity: { duration: 0.4, delay },
        scale: { type: 'spring', stiffness: 220, damping: 20, delay },
        y: { type: 'spring', stiffness: 220, damping: 22, delay },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Playful word-by-word reveal untuk Hero Headline tanpa memotong huruf.
 */
export const PlayfulTextReveal: React.FC<{
  text: string;
  className?: string;
  baseDelay?: number;
}> = ({ text, className = '', baseDelay = 0.08 }) => {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block mr-[0.26em] last:mr-0"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: baseDelay + index * 0.055,
            ease: EASE_OUT_EXPO,
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

/**
 * Gerakan mengambang vertikal lembut untuk elemen visual utama di Hero Section.
 */
export const FloatingFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
}> = ({ children, className = '', amplitude = 6, duration = 5.5 }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{ y: [0, -amplitude, 0] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Elemen dekoratif dengan efek parallax scrolling multi-arah (vertikal, horizontal opsional, & rotasi).
 */
export const ParallaxOrnament: React.FC<{
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
  offsetX?: number;
  rotateRange?: [number, number];
}> = ({
  children,
  className = '',
  offsetY = 65,
  offsetX = 0,
  rotateRange = [-14, 14],
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offsetY, offsetY]);
  const x = useTransform(scrollYProgress, [0, 1], [-offsetX, offsetX]);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <motion.div style={{ y, x, rotate }}>{children}</motion.div>
    </div>
  );
};

/**
 * Wrapper parallax lembut untuk frame visual utama agar terasa kedalaman saat scroll.
 */
export const ParallaxLayer: React.FC<{
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
}> = ({ children, className = '', offsetY = 26 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offsetY, offsetY]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};
