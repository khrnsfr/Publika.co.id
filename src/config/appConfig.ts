export type AuthMode = 'login' | 'register';

const LIVE_APP_URL = 'https://publikamake-it-public.vercel.app';

const configuredUrl =
  typeof import.meta !== 'undefined' &&
  import.meta.env &&
  typeof import.meta.env.VITE_PUBLIKA_APP_URL === 'string' &&
  import.meta.env.VITE_PUBLIKA_APP_URL.trim().length > 0
    ? import.meta.env.VITE_PUBLIKA_APP_URL.trim().replace(/\/+$/, '')
    : LIVE_APP_URL;

export const PUBLIKA_CONFIG = {
  appBaseUrl: configuredUrl,
  isPlaceholderUrl: false,
  assets: {
    logo: '/assets/aistudio/logo_04a18e7f.png',
    backgroundMusic: '/assets/audio/publika-theme.mp3',
  },
  contactInfo: [
    {
      id: 'phone',
      label: 'Telepon / WhatsApp',
      value: '08123456789 (MinKa)',
      href: 'tel:08123456789',
    },
    {
      id: 'email',
      label: 'Email Resmi',
      value: 'publika@gmail.com',
      href: 'mailto:publika@gmail.com',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: 'publika.id',
      href: 'https://instagram.com/publika.id',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      value: 'Publika',
      href: '',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      value: 'Publika',
      href: '',
    },
  ],
} as const;

export function getPublikaAuthUrl(_mode: AuthMode): string {
  return PUBLIKA_CONFIG.appBaseUrl;
}
