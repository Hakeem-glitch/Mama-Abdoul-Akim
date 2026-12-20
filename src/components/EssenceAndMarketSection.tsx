import React, { useState } from 'react';
import { AudienceSegment, LocaleContent } from '../data/kirooData';

interface EssenceAndMarketSectionProps {
  essence: LocaleContent['essence'];
  market: LocaleContent['market'];
  ctaLabel: string;
  onOpenExpertisePage: () => void;
}

export const EssenceAndMarketSection: React.FC<EssenceAndMarketSectionProps> = ({
  essence,
  market,
  ctaLabel,
  onOpenExpertisePage,
}) => {
  const [activeSegment, setActiveSegment] = useState<AudienceSegment>('pme');

  const currentChallenges = market.challengesBySegment[activeSegment];

  return (
    <>
      {/* Band 1: À propos de nous — DYRA bold sans-serif editorial split */}
      <section id="apropos" className="py-16 sm:py-20 bg-kiroo-canvas">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2
                className="font-display font-bold text-[#111111] tracking-tight leading-[1.04]"
                style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)', textWrap: 'balance' }}
              >
                {essence.title}
                <span className="text-[#E52D2B]">.</span>
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="font-normal text-lg sm:text-2xl text-[#222222] leading-[1.5]">
                {essence.definition}
              </p>

              <div className="mt-9">
                <a
                  href="#/expertises"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenExpertisePage();
                  }}
                  className="inline-flex items-center justify-center px-8 py-4 text-base sm:text-lg font-medium text-white bg-[#111111] hover:bg-[#E52D2B] rounded-full transition-colors duration-150 whitespace-nowrap min-h-[52px]"
                >
                  <span>{ctaLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Quatre freins levés */}
      <section className="py-16 sm:py-20 bg-kiroo-canvas border-t border-[#111111]/8">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2
              className="font-display font-bold text-[#111111] tracking-tight leading-[1.04]"
              style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)', textWrap: 'balance' }}
            >
              {market.title}
              <span className="text-[#E52D2B]">.</span>
            </h2>

            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F6F6F6] rounded-full shrink-0"
              role="tablist"
              aria-label={market.segmentLabel}
            >
              {market.segments.map((seg) => (
                <button
                  key={seg.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSegment === seg.id}
                  onClick={() => setActiveSegment(seg.id)}
                  className={`px-5 py-2.5 text-sm font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[42px] ${
                    activeSegment === seg.id
                      ? 'bg-[#111111] text-white'
                      : 'text-[#4A4A48] hover:text-[#111111]'
                  }`}
                >
                  {seg.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentChallenges.map((row, index) => (
              <div
                key={row.challenge}
                className="p-9 sm:p-11 pl-10 sm:pl-12 pb-10 sm:pb-12 kiroo-shape bg-[#F6F6F6] flex flex-col justify-between gap-5"
              >
                <div>
                  <span className="font-display text-4xl sm:text-5xl font-bold text-[#E52D2B] tabular-nums leading-none">
                    0{index + 1}
                  </span>
                  <p className="mt-3 text-base sm:text-lg font-medium text-[#4A4A48]">
                    {row.challenge}
                  </p>
                </div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#111111] leading-tight">
                  {row.response}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
