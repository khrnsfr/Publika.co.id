import React from 'react';

interface OrnamentProps {
  className?: string;
  flip?: boolean;
  color?: string;
}

/**
 * Ornamen floral scrollwork sudut yang terinspirasi langsung dari
 * desain layar Welcome dan Dashboard aplikasi PUBLIKA.
 */
export const FloralCornerOrnament: React.FC<OrnamentProps> = ({
  className = 'w-20 h-16',
  flip = false,
  color = '#B5175E',
}) => {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      aria-hidden="true"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
    >
      <path
        d="M12 16C28 10 46 14 54 26C60 35 55 48 45 48C37 48 34 40 39 34C43 29 50 32 50 38"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M18 28C32 30 42 40 42 54C42 66 31 74 21 71C13 68 12 58 19 54C24 51 29 55 28 60"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M46 18C62 12 80 18 89 31C95 40 91 52 82 53C75 54 71 48 74 42"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M72 18C84 10 100 12 108 22"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="14" cy="15" r="2.8" fill={color} />
      <circle cx="58" cy="14" r="2.2" fill={color} />
      <circle cx="96" cy="24" r="2.2" fill={color} />
      <path
        d="M28 14C29 8 34 6 38 9C35 13 31 15 28 14Z"
        fill={color}
        fillOpacity="0.6"
      />
      <path
        d="M65 24C69 19 75 19 78 24C73 27 68 27 65 24Z"
        fill={color}
        fillOpacity="0.55"
      />
    </svg>
  );
};

/**
 * Ornamen gerbang besi tempa vintage di bagian bawah/pemisah section,
 * terinspirasi langsung dari ilustrasi pagar dekoratif pada layar Selamat Datang PUBLIKA.
 */
export const VintageGateDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  const units = Array.from({ length: 12 });
  return (
    <div className={`w-full overflow-hidden select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 74"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-14"
      >
        <line x1="0" y1="22" x2="1200" y2="22" stroke="#B5175E" strokeWidth="1.5" strokeOpacity="0.4" />
        <line x1="0" y1="68" x2="1200" y2="68" stroke="#B5175E" strokeWidth="1.6" strokeOpacity="0.5" />
        {units.map((_, idx) => {
          const x = idx * 100;
          return (
            <g key={idx} transform={`translate(${x}, 0)`}>
              <line x1="25" y1="10" x2="25" y2="68" stroke="#B5175E" strokeWidth="1.5" strokeOpacity="0.5" />
              <path d="M25 4L29 12H21L25 4Z" fill="#B5175E" fillOpacity="0.65" />
              <line x1="75" y1="10" x2="75" y2="68" stroke="#B5175E" strokeWidth="1.5" strokeOpacity="0.5" />
              <path d="M75 4L79 12H71L75 4Z" fill="#B5175E" fillOpacity="0.65" />
              <path
                d="M25 36C36 24 48 26 50 38C52 26 64 24 75 36"
                stroke="#B5175E"
                strokeWidth="1.5"
                strokeOpacity="0.55"
                strokeLinecap="round"
              />
              <path
                d="M25 56C35 66 47 62 50 50C53 62 65 66 75 56"
                stroke="#34C2C1"
                strokeWidth="1.5"
                strokeOpacity="0.7"
                strokeLinecap="round"
              />
              <circle cx="50" cy="44" r="2.5" fill="#34C2C1" fillOpacity="0.85" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Thumbnail gambar hitam-putih (Black and White picture) untuk pratinjau kartu konten
 * pada Content Calendar dan Deadline Reminder, selaras dengan desain dashboard PUBLIKA.
 */
export const MonochromeContentThumbnail: React.FC<{
  variant: 'reels' | 'carousel' | 'snapgram';
  className?: string;
}> = ({ variant, className = 'w-12 h-12' }) => {
  return (
    <div
      className={`rounded-xl overflow-hidden border border-[#1E1B18]/25 bg-[#1E1B18] shrink-0 grayscale ${className}`}
      aria-hidden="true"
    >
      {variant === 'reels' && (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <rect width="64" height="64" fill="#232323" />
          <circle cx="24" cy="24" r="9" fill="#E6E6E6" />
          <path d="M10 56C10 43 18 37 25 37C32 37 40 43 40 56" fill="#CFCFCF" />
          <rect x="38" y="16" width="16" height="28" rx="3" fill="#F5F5F5" stroke="#111111" strokeWidth="2" />
          <polygon points="44,26 50,30 44,34" fill="#181818" />
        </svg>
      )}
      {variant === 'carousel' && (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <rect width="64" height="64" fill="#1C1C1C" />
          <rect x="10" y="12" width="32" height="40" rx="3" fill="#EFEFEF" />
          <rect x="22" y="18" width="32" height="34" rx="3" fill="#D4D4D4" stroke="#1C1C1C" strokeWidth="2" />
          <line x1="27" y1="27" x2="48" y2="27" stroke="#1C1C1C" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="27" y1="34" x2="44" y2="34" stroke="#444444" strokeWidth="2" strokeLinecap="round" />
          <circle cx="38" cy="43" r="4" fill="#1C1C1C" />
        </svg>
      )}
      {variant === 'snapgram' && (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <rect width="64" height="64" fill="#D9D9D9" />
          <rect x="12" y="38" width="40" height="16" rx="2" fill="#2B2B2B" />
          <circle cx="32" cy="22" r="8" fill="#3A3A3A" />
          <path d="M19 42C19 34 25 30 32 30C39 30 45 34 45 42" fill="#4A4A4A" />
          <rect x="20" y="34" width="24" height="14" rx="2" fill="#F4F4F4" stroke="#222222" strokeWidth="1.8" />
        </svg>
      )}
    </div>
  );
};
