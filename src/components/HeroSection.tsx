import React, { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import { LocaleContent, RealisationItem } from '../data/kirooData';

interface HeroSectionProps {
  content: LocaleContent['hero'];
  realisations: RealisationItem[];
  slideCtaLabel: string;
  prevSlideLabel: string;
  nextSlideLabel: string;
  onOpenRealisation: (projectId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  content,
  realisations,
  slideCtaLabel,
  nextSlideLabel,
  onOpenRealisation,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  const totalSlides = realisations.length;
  const safeIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;
  const activeSlide = realisations[safeIndex];

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const goNext = () => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const goPrev = () => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <section id="top" className="relative overflow-hidden bg-white pt-14 pb-12 sm:pt-24 sm:pb-16">
      {/* Dual radial atmospheric glows matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 -left-24 w-[460px] h-[460px] rounded-full opacity-35 blur-[95px]"
        style={{ background: 'radial-gradient(circle, #334E68 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -right-24 w-[480px] h-[480px] rounded-full opacity-30 blur-[100px]"
        style={{ background: 'radial-gradient(circle, #E52D2B 0%, transparent 70%)' }}
      />

      <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1
            className="font-display font-bold tracking-tight text-[#111111] leading-[1.01]"
            style={{ fontSize: 'clamp(3.35rem, 6.8vw, 5.75rem)', textWrap: 'balance' }}
          >
            {content.headlineLead}
            <br />
            <span className="text-[#E52D2B]">{content.headlineAccent}</span>
          </h1>

          <p className="mt-7 font-medium text-xl sm:text-3xl text-[#333333] leading-[1.4] max-w-2xl mx-auto">
            {content.subheadline}
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-9 py-4 text-base sm:text-lg font-medium text-white bg-[#111111] hover:bg-[#E52D2B] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[54px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E52D2B]"
            >
              <span>{content.primaryCta}</span>
            </a>
          </div>
        </div>

        {/* Wide Animated Realisations Carousel inside Kiroo pictogram silhouette (click to advance, no directional arrows) */}
        {activeSlide && (
          <div
            className="relative mt-16 sm:mt-20 kiroo-shape-lg overflow-hidden bg-[#111111] shadow-[0_24px_65px_rgba(0,0,0,0.12)] h-[340px] sm:h-[460px] lg:h-[580px] group cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E52D2B]"
            role="region"
            aria-roledescription="carousel"
            aria-label={`${activeSlide.title} — ${nextSlideLabel}`}
            tabIndex={0}
            onClick={goNext}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            onKeyDown={handleKeyDown}
          >
            {/* Crossfading slides with continuous Ken Burns motion */}
            {realisations.map((slide, idx) => {
              const isActive = idx === safeIndex;
              const hasError = failedSlides[slide.id];
              const motionClass =
                idx % 2 === 0 ? 'animate-kiroo-kenburns-a' : 'animate-kiroo-kenburns-b';

              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  {hasError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#1D1D1F] text-white">
                      <Camera className="w-10 h-10 text-[#E52D2B] mb-3" aria-hidden="true" />
                      <p className="font-display font-bold">{slide.title}</p>
                    </div>
                  ) : (
                    <img
                      key={isActive ? `${slide.id}-active-${safeIndex}` : slide.id}
                      src={slide.image}
                      alt={`${slide.title} — ${slide.client}`}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      draggable={false}
                      onError={() =>
                        setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                      }
                      className={`w-full h-full object-cover object-center ${
                        isActive ? motionClass : ''
                      }`}
                    />
                  )}
                </div>
              );
            })}

            {/* Subtle editorial gradient scrim for crisp caption legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
            />

            {/* Animated caption (no directional arrows, no indicator dots) */}
            <div className="absolute inset-x-0 bottom-0 z-30 p-6 sm:p-10 lg:p-12 pl-10 sm:pl-14 lg:pl-16 pb-8 sm:pb-11 flex flex-col items-start">
              <div
                key={activeSlide.id}
                className="max-w-3xl text-white animate-kiroo-caption-in"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-base font-medium text-white/90">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#E52D2B] tabular-nums leading-none">
                    {activeSlide.number}
                  </span>
                  <span>{activeSlide.categoryLabel}</span>
                  <span className="text-white/50" aria-hidden="true">·</span>
                  <span>{activeSlide.client}</span>
                </div>

                <h2
                  className="mt-2.5 font-display font-bold tracking-tight leading-[1.06] text-white"
                  style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
                >
                  {activeSlide.title}
                </h2>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenRealisation(activeSlide.id);
                  }}
                  className="mt-6 inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-[#111111] bg-white hover:bg-[#E52D2B] hover:text-white rounded-full transition-colors duration-150 whitespace-nowrap min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {slideCtaLabel}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
