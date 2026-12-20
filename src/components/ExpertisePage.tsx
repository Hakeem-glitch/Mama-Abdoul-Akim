import React, { useState } from 'react';
import {
  Camera,
  Check,
  Compass,
  GraduationCap,
  Layers,
  MonitorSmartphone,
  Palette,
  Printer,
  Sparkles,
} from 'lucide-react';
import { ASSETS, ExpertisePole, LocaleContent } from '../data/kirooData';

interface ExpertisePageProps {
  content: LocaleContent['expertise'];
  selectedPoles: string[];
  onIncludePole: (poleId: string) => void;
}

const DOMAIN_ICONS: Record<string, React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  strategie: Compass,
  identite: Palette,
  audiovisuel: Camera,
  digital: MonitorSmartphone,
  impression: Printer,
  evenementiel: Sparkles,
  formation: GraduationCap,
};

const ExpertiseVisual: React.FC<{ pole: ExpertisePole; dark: boolean }> = ({ pole, dark }) => {
  const [imgError, setImgError] = useState(false);
  const src = ASSETS.expertise[pole.id];
  const Icon = DOMAIN_ICONS[pole.id] || Layers;

  return (
    <div
      className={`relative w-full h-[280px] sm:h-[360px] lg:h-[400px] overflow-hidden kiroo-shape-media ${
        dark ? 'bg-[#1D1D1F]' : 'bg-[#ECECEC]'
      }`}
    >
      {!src || imgError ? (
        <div
          className={`w-full h-full flex flex-col items-center justify-center gap-3 p-8 ${
            dark
              ? 'bg-gradient-to-br from-[#1D1D1F] via-[#141416] to-[#2A1515] text-white/80'
              : 'bg-gradient-to-br from-[#EFEFEF] via-[#F6F6F6] to-[#E8E2E2] text-[#111111]/70'
          }`}
        >
          <Icon className="w-10 h-10 text-[#E52D2B]" aria-hidden={true} />
          <span className="font-display text-sm font-bold tracking-tight">
            {pole.number} · {pole.title}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={`${pole.title} — ${pole.deliverables.join(', ')}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      )}
    </div>
  );
};

export const ExpertisePage: React.FC<ExpertisePageProps> = ({
  content,
  selectedPoles,
  onIncludePole,
}) => {
  const handleRequestPole = (poleId: string) => {
    onIncludePole(poleId);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-kiroo-canvas">
      {/* Independent Page Hero inspired by user reference Screenshot 1 */}
      <section className="relative overflow-hidden pt-14 pb-16 sm:pt-24 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-[10%] w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full opacity-35 blur-[95px]"
          style={{ background: 'radial-gradient(circle, #334E68 0%, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-[8%] w-[380px] h-[380px] sm:w-[500px] sm:h-[500px] rounded-full opacity-30 blur-[100px]"
          style={{ background: 'radial-gradient(circle, #E52D2B 0%, transparent 70%)' }}
        />

        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 text-center">
          <h1
            className="font-display font-bold tracking-tight text-[#111111] leading-[1.03] max-w-4xl mx-auto"
            style={{ fontSize: 'clamp(2.75rem, 5.8vw, 4.85rem)', textWrap: 'balance' }}
          >
            {content.heroTitle}
            <span className="text-[#E52D2B]">.</span>
          </h1>

          <p className="mt-7 font-normal text-xl sm:text-2xl text-[#333333] leading-[1.45] max-w-3xl mx-auto">
            {content.heroIntro}
          </p>
        </div>
      </section>

      {/* Full-Width Stacked Split Cards inspired by user reference Screenshot 2 with Kiroo Pictogram Shape */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
          {content.poles.map((pole, index) => {
            const isSelected = selectedPoles.includes(pole.id);
            const isDark = index === content.poles.length - 1;
            const imageOnLeft = index % 2 === 1;

            return (
              <article
                key={pole.id}
                id={`domaine-${pole.id}`}
                className={`group kiroo-shape-lg p-7 sm:p-11 lg:p-14 pl-9 sm:pl-12 lg:pl-14 pb-10 sm:pb-12 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${
                  isDark
                    ? 'bg-[#111111] text-white shadow-[0_24px_65px_rgba(0,0,0,0.16)]'
                    : 'bg-white text-[#111111] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-[#111111]/6'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div
                    className={`lg:col-span-6 ${
                      imageOnLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <span className="font-display text-4xl sm:text-5xl font-bold text-[#E52D2B] tabular-nums leading-none">
                      {pole.number}
                    </span>

                    <h2
                      className="mt-4 font-display font-bold tracking-tight leading-[1.05]"
                      style={{ fontSize: 'clamp(2.35rem, 4vw, 3.5rem)', textWrap: 'balance' }}
                    >
                      {pole.title}
                    </h2>

                    <p
                      className={`mt-5 font-normal text-lg sm:text-xl leading-relaxed max-w-xl ${
                        isDark ? 'text-white/85' : 'text-[#333333]'
                      }`}
                    >
                      {pole.shortDesc}
                    </p>

                    {/* Clean unboxed deliverables with typographic middot separators */}
                    <p
                      className={`mt-7 pt-6 border-t text-base sm:text-lg font-medium leading-relaxed ${
                        isDark
                          ? 'border-white/15 text-white/90'
                          : 'border-[#111111]/10 text-[#111111]'
                      }`}
                    >
                      {pole.deliverables.map((item, idx) => (
                        <React.Fragment key={item}>
                          <span>{item}</span>
                          {idx < pole.deliverables.length - 1 && (
                            <span
                              className="mx-2.5 text-[#E52D2B] font-bold"
                              aria-hidden="true"
                            >
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </p>

                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={() => handleRequestPole(pole.id)}
                        className={`inline-flex items-center justify-center gap-2.5 px-9 py-4 text-base sm:text-lg font-medium rounded-full transition-colors duration-150 whitespace-nowrap min-h-[52px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E52D2B] ${
                          isSelected
                            ? 'bg-[#E52D2B] text-white hover:bg-[#C82220]'
                            : isDark
                              ? 'bg-white text-[#111111] hover:bg-[#E52D2B] hover:text-white'
                              : 'bg-[#111111] text-white hover:bg-[#E52D2B]'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        <span>{pole.cta}</span>
                      </button>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      imageOnLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <ExpertiseVisual pole={pole} dark={isDark} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complementary Services — Hairline Editorial Index */}
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 mt-24 pt-14 border-t border-[#111111]/12">
          <h2
            className="font-display font-bold text-[#111111] tracking-tight leading-[1.04]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)', textWrap: 'balance' }}
          >
            {content.complementaryTitle}
            <span className="text-[#E52D2B]">.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-[#111111]/12">
            {content.complementary.map((service, idx) => (
              <div
                key={service.title}
                className={`${
                  idx === 0
                    ? 'md:pr-10'
                    : idx === 1
                      ? 'md:px-10'
                      : 'md:pl-10'
                }`}
              >
                <span className="font-display text-4xl sm:text-5xl font-bold text-[#E52D2B] tabular-nums leading-none">
                  0{idx + 1}
                </span>
                <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight leading-tight">
                  {service.title}
                </h3>
                <p className="mt-3 font-normal text-lg sm:text-xl text-[#4A4A48] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
