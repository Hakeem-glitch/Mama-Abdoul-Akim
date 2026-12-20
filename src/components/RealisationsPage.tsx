import React, { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { LocaleContent, RealisationItem } from '../data/kirooData';

interface RealisationsPageProps {
  content: LocaleContent['realisations'];
  initialProjectId?: string | null;
  onClearInitialProject?: () => void;
  onRequestSimilar: (poleId: string) => void;
}

export const RealisationsPage: React.FC<RealisationsPageProps> = ({
  content,
  initialProjectId,
  onClearInitialProject,
  onRequestSimilar,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<RealisationItem | null>(null);

  useEffect(() => {
    if (!initialProjectId) return;
    const match = content.items.find((item) => item.id === initialProjectId);
    if (match) {
      setActiveCategory('all');
      setSelectedProject(match);
    }
    onClearInitialProject?.();
  }, [initialProjectId, content.items, onClearInitialProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    content.items.forEach((item) => {
      if (!map.has(item.category)) {
        map.set(item.category, item.categoryLabel);
      }
    });
    return [
      { id: 'all', label: content.allLabel },
      ...Array.from(map.entries()).map(([id, label]) => ({ id, label })),
    ];
  }, [content.items, content.allLabel]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return content.items;
    return content.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, content.items]);

  const handleStartSimilar = (poleId: string) => {
    setSelectedProject(null);
    onRequestSimilar(poleId);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    });
  };

  return (
    <div className="bg-kiroo-canvas">
      {/* Independent Page Hero matching Expertises aesthetic */}
      <section className="relative overflow-hidden pt-14 pb-14 sm:pt-24 sm:pb-20">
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

          {/* Clean category filter tabs */}
          <div
            className="mt-10 inline-flex flex-wrap justify-center items-center gap-1.5 p-1.5 bg-[#F6F6F6] rounded-full max-w-full"
            role="tablist"
            aria-label={content.heroTitle}
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-3 text-base font-medium rounded-full transition-colors duration-150 whitespace-nowrap min-h-[46px] ${
                    isActive
                      ? 'bg-[#111111] text-white'
                      : 'text-[#4A4A48] hover:text-[#111111]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid in signature Kiroo pictogram shapes */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9">
            {filteredItems.map((project, index) => {
              const isFeatured = index === 0 && activeCategory === 'all';
              const isDark = isFeatured || index === filteredItems.length - 1;

              return (
                <article
                  key={project.id}
                  id={`realisation-${project.id}`}
                  className={`group kiroo-shape-lg overflow-hidden transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${
                    isFeatured ? 'md:col-span-2' : 'flex flex-col'
                  } ${
                    isDark
                      ? 'bg-[#111111] text-white shadow-[0_24px_65px_rgba(0,0,0,0.16)]'
                      : 'bg-white text-[#111111] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-[#111111]/6'
                  }`}
                >
                  <div
                    className={
                      isFeatured
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-7 sm:p-11 lg:p-14 pl-9 sm:pl-12 lg:pl-14 pb-10 sm:pb-12 items-center'
                        : 'flex flex-col h-full p-7 sm:p-9 pl-9 sm:pl-11 pb-10 sm:pb-11'
                    }
                  >
                    <div
                      className={
                        isFeatured
                          ? 'lg:col-span-7 overflow-hidden kiroo-shape-media bg-[#1D1D1F] h-[280px] sm:h-[380px] lg:h-[440px]'
                          : 'overflow-hidden kiroo-shape-media bg-[#ECECEC] h-[240px] sm:h-[300px] shrink-0'
                      }
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.client}`}
                        loading={index < 2 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    </div>

                    <div
                      className={
                        isFeatured
                          ? 'lg:col-span-5 flex flex-col justify-between'
                          : 'flex-1 flex flex-col justify-between pt-7'
                      }
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-base font-medium">
                          <span className="font-display text-4xl sm:text-5xl font-bold text-[#E52D2B] tabular-nums leading-none">
                            {project.number}
                          </span>
                          <span className={isDark ? 'text-white/75' : 'text-[#4A4A48]'}>
                            {project.client} · {project.year}
                          </span>
                        </div>

                        <p
                          className={`mt-4 text-sm sm:text-base font-semibold tracking-wide uppercase ${
                            isDark ? 'text-white/70' : 'text-[#4A4A48]'
                          }`}
                        >
                          {project.categoryLabel}
                        </p>

                        <h2
                          className={`mt-2 font-display font-bold tracking-tight leading-[1.06] ${
                            isFeatured
                              ? 'text-3xl sm:text-[2.75rem]'
                              : 'text-2xl sm:text-3xl'
                          }`}
                        >
                          {project.title}
                        </h2>

                        <p
                          className={`mt-4 font-normal text-lg sm:text-xl leading-relaxed ${
                            isDark ? 'text-white/85' : 'text-[#333333]'
                          }`}
                        >
                          {project.summary}
                        </p>

                        <p
                          className={`mt-6 pt-5 border-t text-base sm:text-[17px] font-medium leading-relaxed ${
                            isDark
                              ? 'border-white/15 text-white/90'
                              : 'border-[#111111]/10 text-[#111111]'
                          }`}
                        >
                          {project.deliverables.map((item, idx) => (
                            <React.Fragment key={item}>
                              <span>{item}</span>
                              {idx < project.deliverables.length - 1 && (
                                <span
                                  className="mx-2 text-[#E52D2B] font-bold"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </p>
                      </div>

                      <div className="mt-8">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className={`inline-flex items-center justify-center px-8 py-4 text-base sm:text-lg font-medium rounded-full transition-colors duration-150 whitespace-nowrap min-h-[52px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E52D2B] ${
                            isDark
                              ? 'bg-white text-[#111111] hover:bg-[#E52D2B] hover:text-white'
                              : 'bg-[#111111] text-white hover:bg-[#E52D2B]'
                          }`}
                        >
                          {content.viewCaseLabel}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal in Kiroo pictogram shape */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="realisation-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-[#111111] kiroo-shape-lg p-6 sm:p-10 pl-8 sm:pl-12 pb-10 sm:pb-12 shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label={content.closeLabel}
              className="absolute top-5 right-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 border border-[#111111]/12 text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="kiroo-shape-media overflow-hidden bg-[#F6F6F6] h-[220px] sm:h-[340px]">
              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} — ${selectedProject.client}`}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-display text-3xl sm:text-4xl font-bold text-[#E52D2B] tabular-nums leading-none">
                  {selectedProject.number}
                </span>
                <span className="text-sm sm:text-base font-semibold text-[#4A4A48] uppercase tracking-wide">
                  {selectedProject.categoryLabel}
                </span>
              </div>
              <span className="text-base font-medium text-[#4A4A48]">
                {selectedProject.client} · {selectedProject.year}
              </span>
            </div>

            <h2
              id="realisation-modal-title"
              className="mt-3 font-display font-bold text-[#111111] tracking-tight leading-[1.06]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)' }}
            >
              {selectedProject.title}
            </h2>

            <p className="mt-4 text-lg sm:text-xl text-[#333333] leading-relaxed">
              {selectedProject.summary}
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="kiroo-shape-sm bg-[#F6F6F6] p-7 pl-8 pb-8">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
                  {content.challengeLabel}
                </h3>
                <p className="mt-2.5 text-base sm:text-lg text-[#4A4A48] leading-relaxed">
                  {selectedProject.challenge}
                </p>
              </div>
              <div className="kiroo-shape-sm bg-[#F6F6F6] p-7 pl-8 pb-8">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
                  {content.solutionLabel}
                </h3>
                <p className="mt-2.5 text-base sm:text-lg text-[#4A4A48] leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#111111]/10 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div>
                <h3 className="font-display text-base font-bold uppercase tracking-wide text-[#4A4A48]">
                  {content.deliverablesLabel}
                </h3>
                <p className="mt-2 text-base sm:text-lg font-medium text-[#111111] leading-relaxed">
                  {selectedProject.deliverables.join(' · ')}
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold uppercase tracking-wide text-[#4A4A48]">
                  {content.impactLabel}
                </h3>
                <p className="mt-2 text-base sm:text-lg font-medium text-[#111111] leading-relaxed">
                  {selectedProject.impact}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleStartSimilar(selectedProject.relatedPoleId)}
                className="inline-flex items-center justify-center px-9 py-4 text-base sm:text-lg font-medium text-white bg-[#111111] hover:bg-[#E52D2B] rounded-full transition-colors duration-150 whitespace-nowrap min-h-[52px]"
              >
                {content.similarCta}
              </button>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center justify-center px-7 py-4 text-base sm:text-lg font-medium text-[#111111] border border-[#111111]/20 hover:border-[#111111] rounded-full transition-colors duration-150 whitespace-nowrap min-h-[52px]"
              >
                {content.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
