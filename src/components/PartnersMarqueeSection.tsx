import React from 'react';
import { LocaleContent } from '../data/kirooData';

interface PartnersMarqueeSectionProps {
  title: string;
  partners: LocaleContent['hero']['partners'];
}

const PartnerGlyph: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'agrinord':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="11" height="11" rx="2.5" fill="#111111" />
          <rect x="18" y="18" width="11" height="11" rx="2.5" fill="#E52D2B" />
          <circle cx="23.5" cy="8.5" r="5.5" fill="#111111" />
        </svg>
      );
    case 'horizon':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11.5" stroke="#111111" strokeWidth="3.2" />
          <circle cx="16" cy="16" r="4.5" fill="#E52D2B" />
        </svg>
      );
    case 'karite':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <path d="M16 3L29 27H3L16 3Z" fill="#111111" />
          <circle cx="16" cy="19.5" r="3.5" fill="#E52D2B" />
        </svg>
      );
    case 'bioexport':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <rect x="4" y="8" width="24" height="5" rx="2.5" fill="#111111" />
          <rect x="4" y="18" width="17" height="5" rx="2.5" fill="#E52D2B" />
        </svg>
      );
    case 'savoirs':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="11" height="24" rx="5.5" fill="#111111" />
          <circle cx="23" cy="10" r="5" fill="#E52D2B" />
          <rect x="18" y="18" width="10" height="10" rx="2" fill="#111111" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <rect x="12.5" y="3" width="7" height="26" rx="2" fill="#111111" />
          <rect x="3" y="12.5" width="26" height="7" rx="2" fill="#E52D2B" />
        </svg>
      );
  }
};

export const PartnersMarqueeSection: React.FC<PartnersMarqueeSectionProps> = ({
  title,
  partners,
}) => {
  return (
    <section id="partenaires" className="py-16 sm:py-20 bg-[#F6F6F6] overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 mb-10 sm:mb-12">
        <h2
          className="font-display font-bold text-[#111111] tracking-tight leading-[1.04]"
          style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)', textWrap: 'balance' }}
        >
          {title}
          <span className="text-[#E52D2B]">.</span>
        </h2>
      </div>

      <div className="relative w-full group">
        {/* Soft edge fade masks matching #F6F6F6 section background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 z-10 bg-gradient-to-r from-[#F6F6F6] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 z-10 bg-gradient-to-l from-[#F6F6F6] to-transparent"
        />

        <div className="flex w-max animate-kiroo-marquee group-hover:[animation-play-state:paused]">
          {[0, 1].map((trackIndex) => (
            <div
              key={trackIndex}
              aria-hidden={trackIndex === 1}
              className="flex items-center gap-5 sm:gap-7 pr-5 sm:pr-7 shrink-0"
            >
              {partners.map((partner) => (
                <div
                  key={`${trackIndex}-${partner.id}`}
                  className="inline-flex items-center gap-4 px-8 py-5 sm:px-10 sm:py-6 kiroo-shape-sm bg-white shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-transform duration-200 hover:-translate-y-0.5 shrink-0"
                >
                  <PartnerGlyph id={partner.id} />
                  <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111111] whitespace-nowrap">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
