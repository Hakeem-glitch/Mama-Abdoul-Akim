import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { LocaleContent } from '../data/kirooData';
import { PartnersMarqueeSection } from './PartnersMarqueeSection';

interface MethodAndBoosterSectionProps {
  method: LocaleContent['method'];
  booster: LocaleContent['booster'];
  partnersTitle: string;
  partners: LocaleContent['hero']['partners'];
  onSelectPlan: (planId: string) => void;
}

export const MethodAndBoosterSection: React.FC<MethodAndBoosterSectionProps> = ({
  method,
  booster,
  partnersTitle,
  partners,
  onSelectPlan,
}) => {
  const [activePhaseId, setActivePhaseId] = useState<string>(method.phases[0].id);
  const [activeCycleId, setActiveCycleId] = useState<string>(method.agileCycles[0].id);

  const activePhase =
    method.phases.find((p) => p.id === activePhaseId) || method.phases[0];

  const activeCycle =
    method.agileCycles.find((c) => c.id === activeCycleId) || method.agileCycles[0];

  const allSteps = method.phases.flatMap((phase) =>
    phase.steps.map((step) => ({
      ...step,
      phaseId: phase.id,
      phaseTitle: phase.title,
    }))
  );

  const handlePlanClick = (planId: string) => {
    onSelectPlan(planId);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 1. Three Collaboration Plans + Kiroo Booster (Ordered right after Expertises) */}
      <section id="formules" className="py-16 sm:py-20 bg-kiroo-canvas">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
          <h2
            className="text-center font-display font-bold text-[#111111] tracking-tight leading-[1.04] max-w-2xl mx-auto"
            style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)', textWrap: 'balance' }}
          >
            {booster.modelsTitle}
            <span className="text-[#E52D2B]">.</span>
          </h2>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {booster.models.map((model) => {
              const isFeatured = Boolean(model.highlighted);
              return (
                <div
                  key={model.id}
                  className={`kiroo-shape-lg p-9 sm:p-10 pl-10 sm:pl-12 pb-10 sm:pb-12 flex flex-col justify-between ${
                    isFeatured
                      ? 'bg-[#0A0A0A] text-white shadow-[0_24px_65px_rgba(0,0,0,0.16)] lg:-my-2'
                      : 'bg-[#F6F6F6] text-[#111111]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold tracking-tight">
                        {model.title}
                      </h3>
                      {model.badge && (
                        <span className="text-sm font-medium text-[#E52D2B] shrink-0">
                          {model.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-5">
                      <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight tabular-nums leading-none">
                        {model.cadence}
                      </span>
                    </div>

                    <p
                      className={`mt-4 font-normal text-lg leading-snug ${
                        isFeatured ? 'text-white/80' : 'text-[#4A4A48]'
                      }`}
                    >
                      {model.description}
                    </p>

                    <ul className="mt-8 space-y-3.5 text-base sm:text-lg font-normal">
                      {model.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <Check
                            className="w-5 h-5 text-[#E52D2B] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span className={isFeatured ? 'text-white/90' : 'text-[#111111]'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9">
                    <button
                      type="button"
                      onClick={() => handlePlanClick(model.id)}
                      className={`w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base sm:text-lg font-medium rounded-full transition-colors duration-150 whitespace-nowrap min-h-[54px] focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isFeatured
                          ? 'bg-[#E52D2B] hover:bg-[#C82220] text-white focus-visible:outline-white'
                          : 'bg-[#111111] hover:bg-[#E52D2B] text-white focus-visible:outline-[#E52D2B]'
                      }`}
                    >
                      <span>{model.cta}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 bg-[#F6F6F6] kiroo-shape-lg p-8 sm:p-12 pl-10 sm:pl-14 pb-10 sm:pb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <h3
                className="font-display font-bold text-[#111111] tracking-tight leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
              >
                {booster.boosterHighlightTitle}
                <span className="text-[#E52D2B]">.</span>
              </h3>
              <p className="mt-3 font-medium text-xl sm:text-2xl text-[#4A4A48] leading-snug">
                {booster.boosterHighlightBody}
              </p>
            </div>
            <div className="lg:col-span-6 space-y-4">
              {booster.boosterFormats.map((item, idx) => (
                <div key={item} className="flex items-center gap-4">
                  <span className="font-display text-3xl font-bold text-[#E52D2B] tabular-nums shrink-0 leading-none">
                    0{idx + 1}
                  </span>
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scrolling Partners Marquee directly below Collaboration Plans */}
      <PartnersMarqueeSection
        title={partnersTitle}
        partners={partners}
      />

      {/* 3. 4 Phases + 8-Step DYRA-style Methodology Grid */}
      <section id="methode" className="py-16 sm:py-20 bg-kiroo-canvas overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2
              className="font-display font-bold text-[#111111] tracking-tight leading-[1.04] max-w-2xl"
              style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)', textWrap: 'balance' }}
            >
              {method.title}
              <span className="text-[#E52D2B]">.</span>
            </h2>

            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F6F6F6] rounded-full shrink-0"
              role="tablist"
            >
              {method.phases.map((phase) => {
                const isActive = phase.id === activePhase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePhaseId(phase.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] ${
                      isActive
                        ? 'bg-[#111111] text-white'
                        : 'text-[#4A4A48] hover:text-[#111111]'
                    }`}
                  >
                    {phase.phaseNumber}. {phase.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 px-8 py-4 kiroo-shape-sm bg-[#F6F6F6] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl font-bold text-[#E52D2B] tabular-nums">
                {activePhase.phaseNumber}
              </span>
              <span className="font-display text-2xl font-bold text-[#111111]">
                {activePhase.title}
              </span>
            </div>
            <p className="text-lg font-medium text-[#111111]">
              {activePhase.deliverable}
            </p>
          </div>

          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[380px] rounded-full opacity-35 blur-[95px]"
              style={{ background: 'radial-gradient(circle, #E52D2B 0%, transparent 70%)' }}
            />

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {allSteps.map((step) => {
                const isHighlighted = step.phaseId === activePhase.id;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => setActivePhaseId(step.phaseId)}
                    className={`text-left kiroo-shape p-8 pl-9 sm:pl-10 pb-10 transition-all duration-150 flex flex-col justify-between min-h-[240px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E52D2B] ${
                      isHighlighted
                        ? 'bg-[#111111] text-white shadow-[0_20px_50px_rgba(0,0,0,0.14)]'
                        : 'bg-white text-[#111111] shadow-[0_16px_45px_rgba(0,0,0,0.04)] hover:bg-white/90'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-display text-5xl sm:text-6xl font-bold tabular-nums leading-none ${
                          isHighlighted ? 'text-[#E52D2B]' : 'text-[#111111]'
                        }`}
                      >
                        {step.stepNumber}
                      </span>
                      <h3 className="mt-5 font-display text-2xl sm:text-[26px] font-bold tracking-tight leading-snug">
                        {step.title}
                      </h3>
                    </div>

                    <p
                      className={`mt-3 font-normal text-base sm:text-lg leading-snug ${
                        isHighlighted ? 'text-white/85' : 'text-[#4A4A48]'
                      }`}
                    >
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-14 relative overflow-hidden bg-[#111111] text-white kiroo-shape-lg p-8 sm:p-12 pl-10 sm:pl-14 pb-10 sm:pb-14 shadow-[0_24px_65px_rgba(0,0,0,0.12)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -bottom-16 w-[340px] h-[340px] rounded-full opacity-25 blur-[85px]"
              style={{ background: 'radial-gradient(circle, #E52D2B 0%, transparent 70%)' }}
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <h3
                  className="font-display font-bold text-white tracking-tight leading-[1.06]"
                  style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
                >
                  {method.agileTitle}
                  <span className="text-[#E52D2B]">.</span>
                </h3>
                <p className="mt-4 font-medium text-lg sm:text-xl text-white/80 leading-snug">
                  {method.agileSubtitle}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-3.5">
                {method.agileCycles.map((cycle) => {
                  const selected = cycle.id === activeCycle.id;
                  return (
                    <button
                      key={cycle.id}
                      type="button"
                      onClick={() => setActiveCycleId(cycle.id)}
                      className={`text-left p-6 pl-7 kiroo-shape-sm transition-colors duration-150 flex items-start gap-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E52D2B] ${
                        selected
                          ? 'bg-white text-[#111111]'
                          : 'bg-white/[0.06] text-white hover:bg-white/[0.1]'
                      }`}
                      aria-pressed={selected}
                    >
                      <span className="font-display text-3xl sm:text-4xl font-bold tabular-nums shrink-0 leading-none text-[#E52D2B]">
                        {cycle.step}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display text-xl sm:text-2xl font-bold leading-tight">
                          {cycle.title}
                        </h4>
                        <p
                          className={`mt-1.5 font-normal text-base sm:text-lg leading-snug ${
                            selected ? 'text-[#4A4A48]' : 'text-white/80'
                          }`}
                        >
                          {cycle.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
