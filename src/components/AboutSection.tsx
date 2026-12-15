import React from 'react';
import { CheckCircle2, Layers, Split } from 'lucide-react';
import { MaskReveal, ParallaxOrnament, PopReveal, Reveal } from './MotionPrimitives';
import { VintageGateDivider } from './VintageOrnaments';
import { FloatingRibbon, SparkleStar, SwayingBlossom } from './WhimsicalDecor';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative pt-16 sm:pt-20 pb-8 bg-[#F3FBC9] overflow-hidden">
      {/* Elemen Dekoratif Parallax */}
      <ParallaxOrnament
        offsetY={60}
        offsetX={10}
        rotateRange={[-12, 12]}
        className="absolute top-6 left-2 sm:top-14 sm:left-6 lg:left-12 z-20 pointer-events-none"
      >
        <FloatingRibbon className="w-12 h-8 sm:w-16 sm:h-11 lg:w-20 lg:h-14" color="#E84C98" accentColor="#34C2C1" />
      </ParallaxOrnament>
      <ParallaxOrnament
        offsetY={-55}
        rotateRange={[12, -12]}
        className="absolute top-6 right-2 sm:top-16 sm:right-6 lg:right-12 z-20 pointer-events-none"
      >
        <SwayingBlossom className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14" petalColor="#34C2C1" centerColor="#FFE152" />
      </ParallaxOrnament>
      <ParallaxOrnament
        offsetY={45}
        rotateRange={[-14, 14]}
        className="hidden md:block absolute bottom-24 right-8 z-20 pointer-events-none"
      >
        <SparkleStar className="w-9 h-9" color="#FFE152" secondaryColor="#B5175E" />
      </ParallaxOrnament>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <MaskReveal>
            <p className="font-welcome text-3xl text-[#B5175E]">Tentang PUBLIKA</p>
          </MaskReveal>
          <MaskReveal delay={0.08}>
            <h2 className="font-lambada font-bold text-[#2B192E] text-[clamp(1.85rem,3.2vw,2.75rem)] leading-tight text-balance">
              Mengelola Konten Lebih Terkoordinasi Bersama Publika
            </h2>
          </MaskReveal>
        </div>

        <Reveal
          delay={0.12}
          className="max-w-4xl mx-auto space-y-4 text-center font-silverstone text-base sm:text-lg text-[#4A2538] leading-relaxed mb-12"
        >
          <p>
            Berbeda dengan penggunaan Excel atau grup WhatsApp yang membuat informasi jadwal,
            deadline, dan pembagian tugas tersebar di berbagai tempat, Publika mengintegrasikan
            pengelolaan konten dalam satu platform.
          </p>
          <p>
            Pengguna dapat melihat kalender publikasi, memantau deadline, mengelola perencanaan
            bersama anggota tim, serta melakukan review dan pemberian revisi melalui ketua tim.
          </p>
          <p className="font-bold text-[#2B192E]">
            Dengan begitu, tim dapat mengelola jadwal dan proses konten dengan lebih terkoordinasi
            serta mengurangi risiko konten terlewat deadline.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          <PopReveal delay={0.08} className="h-full">
            <div className="group publika-card-hover h-full rounded-[28px] bg-[#FCFFE0] border border-[#B5B991] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#C691A5]/35 text-[#2B192E] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                    <Split className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#6E495B]">Pola Kerja Terpisah</p>
                    <h3 className="font-lambada font-bold text-xl text-[#2B192E]">
                      Pengelolaan Melalui Berbagai Media yang Terpisah
                    </h3>
                  </div>
                </div>

                <ul className="space-y-3 text-sm sm:text-base text-[#4A2538] pt-2">
                  <li className="rounded-xl bg-[#FFFAD7] border border-[#B5B991]/60 px-4 py-3 transition-transform duration-200 hover:translate-x-1">
                    Jadwal konten berada di file Excel atau catatan yang terpisah-pisah.
                  </li>
                  <li className="rounded-xl bg-[#FFFAD7] border border-[#B5B991]/60 px-4 py-3 transition-transform duration-200 hover:translate-x-1">
                    Pembagian tugas dan revisi tenggelam di dalam obrolan grup WhatsApp.
                  </li>
                  <li className="rounded-xl bg-[#FFFAD7] border border-[#B5B991]/60 px-4 py-3 transition-transform duration-200 hover:translate-x-1">
                    Pengingat deadline mudah terlewat karena tidak terhubung dengan jadwal tim.
                  </li>
                </ul>
              </div>
            </div>
          </PopReveal>

          <PopReveal delay={0.16} className="h-full">
            <div className="group publika-card-hover h-full rounded-[28px] bg-[#D1E86F]/55 border-2 border-[#B5175E]/60 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#B5175E] text-[#FCFFE0] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#B5175E]">Terintegrasi</p>
                    <h3 className="font-lambada font-bold text-xl text-[#2B192E]">
                      Pengelolaan Melalui Satu Platform Menggunakan Publika
                    </h3>
                  </div>
                </div>

                <ul className="space-y-3 text-sm sm:text-base text-[#2B192E] pt-2">
                  <li className="rounded-xl bg-[#FCFFE0] border border-[#34C2C1] px-4 py-3 flex items-start gap-2.5 transition-transform duration-200 hover:translate-x-1">
                    <CheckCircle2 className="w-4 h-4 mt-1 text-[#B5175E] shrink-0" />
                    <span>Kalender publikasi terpusat melalui Content Calendar.</span>
                  </li>
                  <li className="rounded-xl bg-[#FCFFE0] border border-[#34C2C1] px-4 py-3 flex items-start gap-2.5 transition-transform duration-200 hover:translate-x-1">
                    <CheckCircle2 className="w-4 h-4 mt-1 text-[#B5175E] shrink-0" />
                    <span>Pembagian tugas, arahan, dan revisi ketua tim tersimpan rapi.</span>
                  </li>
                  <li className="rounded-xl bg-[#FCFFE0] border border-[#34C2C1] px-4 py-3 flex items-start gap-2.5 transition-transform duration-200 hover:translate-x-1">
                    <CheckCircle2 className="w-4 h-4 mt-1 text-[#B5175E] shrink-0" />
                    <span>Pemantauan deadline dan progres staff terlihat jelas dalam satu tempat.</span>
                  </li>
                </ul>
              </div>
            </div>
          </PopReveal>
        </div>
      </div>

      <VintageGateDivider className="mt-14" />
    </section>
  );
};
