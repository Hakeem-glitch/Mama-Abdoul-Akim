import React from 'react';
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
import { LocaleContent } from '../data/kirooData';

interface ExpertiseSectionProps {
  content: LocaleContent['expertise'];
  selectedPoles: string[];
  onOpenExpertisePage: (poleId?: string) => void;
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

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({
  content,
  selectedPoles,
  onOpenExpertisePage,
}) => {
  return (
    <section id="expertises" className="py-16 sm:py-24 bg-[#F6F6F6]">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <h2
              className="font-display font-bold text-[#111111] tracking-tight leading-[1.03]"
              style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)', textWrap: 'balance' }}
            >
              {content.title}
              <span className="text-[#E52D2B]">.</span>
            </h2>
            <p className="mt-4 font-normal text-xl sm:text-2xl text-[#4A4A48] leading-[1.45] max-w-2xl">
              {content.heroIntro}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenExpertisePage()}
            className="inline-flex items-center justify-center px-8 py-4 text-base sm:text-lg font-medium text-white bg-[#111111] hover:bg-[#E52D2B] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[54px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E52D2B] self-start lg:self-auto"
          >
            {content.viewAllCta}
          </button>
        </div>

        {/* Compact editorial index in the signature Kiroo pictogram shape */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {content.poles.map((pole, index) => {
            const isSelected = selectedPoles.includes(pole.id);
            const isDark = index === 0 || index === content.poles.length - 1;
            const Icon = DOMAIN_ICONS[pole.id] || Layers;

            return (
              <button
                key={pole.id}
                type="button"
                onClick={() => onOpenExpertisePage(pole.id)}
                className={`group text-left kiroo-shape p-7 sm:p-8 pl-9 sm:pl-10 pb-9 sm:pb-10 flex flex-col justify-between min-h-[210px] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E52D2B] ${
                  index === 0 ? 'sm:col-span-2 lg:col-span-2' : 'lg:col-span-1'
                } ${
                  isDark
                    ? 'bg-[#111111] text-white shadow-[0_18px_45px_rgba(0,0,0,0.12)]'
                    : 'bg-white text-[#111111] shadow-[0_12px_35px_rgba(0,0,0,0.04)] border border-[#111111]/6'
                }`}
              >
                <div className="flex items-start justify-between gap-4 w-full">
                  <span className="font-display text-4xl sm:text-5xl font-bold text-[#E52D2B] tabular-nums leading-none">
                    {pole.number}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    {isSelected && (
                      <Check
                        className="w-5 h-5 text-[#E52D2B]"
                        aria-hidden={true}
                      />
                    )}
                    <Icon
                      className={`w-6 h-6 ${isDark ? 'text-white/70' : 'text-[#111111]/60'} group-hover:text-[#E52D2B] transition-colors`}
                      aria-hidden={true}
                    />
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight group-hover:text-[#E52D2B] transition-colors">
                    {pole.title}
                  </h3>
                  <p
                    className={`mt-3 text-base sm:text-[17px] leading-relaxed ${
                      isDark ? 'text-white/80' : 'text-[#4A4A48]'
                    }`}
                  >
                    {pole.deliverables.join(' · ')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
