import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EnterPublikaGate } from './components/EnterPublikaGate';
import { FeaturesSection } from './components/FeaturesSection';
import {
  BurstOrigin,
  FloatingHeartTrigger,
  HeartSurprisePopup,
  PopupMode,
} from './components/HeartSurprisePopup';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import {
  preloadPublikaBackgroundTrack,
  startPublikaBackgroundMusic,
} from './utils/publikaAudio';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupMode, setPopupMode] = useState<PopupMode>('surprise');
  const [burstOrigin, setBurstOrigin] = useState<BurstOrigin | null>(null);

  useEffect(() => {
    void preloadPublikaBackgroundTrack();
  }, []);

  const handleEnterPublika = () => {
    startPublikaBackgroundMusic();
    setHasEntered(true);
  };

  const openAnimatedPopup = (mode: PopupMode, origin: BurstOrigin) => {
    setPopupMode(mode);
    setBurstOrigin(origin);
    setPopupOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FCFFE0] text-[#2B192E]">
        <Navbar />

        <main className="flex-1">
          <HeroSection onOpenQuickStart={(origin) => openAnimatedPopup('quickstart', origin)} />
          <FeaturesSection />
          <HowItWorksSection />
          <AboutSection />
        </main>

        <ContactSection />

        <FloatingHeartTrigger onTrigger={(origin) => openAnimatedPopup('surprise', origin)} />

        <HeartSurprisePopup
          open={popupOpen}
          mode={popupMode}
          origin={burstOrigin}
          onClose={() => setPopupOpen(false)}
        />

        <EnterPublikaGate visible={!hasEntered} onEnter={handleEnterPublika} />
      </div>
    </MotionConfig>
  );
}
