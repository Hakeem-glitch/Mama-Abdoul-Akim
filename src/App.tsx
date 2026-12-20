/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { KIROO_CONTENT, Lang } from './data/kirooData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EssenceAndMarketSection } from './components/EssenceAndMarketSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ExpertisePage } from './components/ExpertisePage';
import { RealisationsPage } from './components/RealisationsPage';
import { MethodAndBoosterSection } from './components/MethodAndBoosterSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export type AppPage = 'home' | 'expertises' | 'realisations';

const getPageFromHash = (): AppPage => {
  if (typeof window === 'undefined') return 'home';
  if (window.location.hash.startsWith('#/expertises')) return 'expertises';
  if (window.location.hash.startsWith('#/realisations')) return 'realisations';
  return 'home';
};

export default function App() {
  const [lang, setLang] = useState<Lang>('fr');
  const [activePage, setActivePage] = useState<AppPage>(getPageFromHash);
  const [pendingRealisationId, setPendingRealisationId] = useState<string | null>(null);
  const [selectedPoles, setSelectedPoles] = useState<string[]>(['strategie', 'identite']);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('retainer');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const content = KIROO_CONTENT[lang];

  const navigateTo = (page: AppPage, sectionId?: string) => {
    const targetHash =
      page === 'expertises'
        ? '#/expertises'
        : page === 'realisations'
          ? '#/realisations'
          : '#/';
    const switchingPage = activePage !== page;
    setActivePage(page);

    if (typeof window !== 'undefined') {
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }

      if (!sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const scrollToTarget = () => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (switchingPage) {
        window.scrollTo({ top: 0 });
        window.requestAnimationFrame(() => {
          window.setTimeout(scrollToTarget, 60);
        });
      } else {
        scrollToTarget();
      }
    }
  };

  const handleOpenRealisation = (projectId: string) => {
    setPendingRealisationId(projectId);
    navigateTo('realisations');
  };

  const handleIncludePole = (poleId: string) => {
    setSelectedPoles((prev) => (prev.includes(poleId) ? prev : [...prev, poleId]));
  };

  const handleTogglePole = (poleId: string) => {
    setSelectedPoles((prev) =>
      prev.includes(poleId) ? prev.filter((id) => id !== poleId) : [...prev, poleId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-kiroo-canvas text-[#111111]">
      <Navbar
        lang={lang}
        activePage={activePage}
        onChangeLang={setLang}
        onNavigate={navigateTo}
        content={content.nav}
      />

      <main className="flex-1">
        {activePage === 'expertises' ? (
          <ExpertisePage
            content={content.expertise}
            selectedPoles={selectedPoles}
            onIncludePole={handleIncludePole}
          />
        ) : activePage === 'realisations' ? (
          <RealisationsPage
            content={content.realisations}
            initialProjectId={pendingRealisationId}
            onClearInitialProject={() => setPendingRealisationId(null)}
            onRequestSimilar={handleIncludePole}
          />
        ) : (
          <>
            <HeroSection
              content={content.hero}
              realisations={content.realisations.items}
              slideCtaLabel={content.realisations.heroSlideCta}
              prevSlideLabel={content.realisations.prevSlideLabel}
              nextSlideLabel={content.realisations.nextSlideLabel}
              onOpenRealisation={handleOpenRealisation}
            />

            <EssenceAndMarketSection
              essence={content.essence}
              market={content.market}
              ctaLabel={content.hero.secondaryCta}
              onOpenExpertisePage={() => navigateTo('expertises')}
            />

            <ExpertiseSection
              content={content.expertise}
              selectedPoles={selectedPoles}
              onOpenExpertisePage={(poleId) =>
                navigateTo('expertises', poleId ? `domaine-${poleId}` : undefined)
              }
            />

            <MethodAndBoosterSection
              method={content.method}
              booster={content.booster}
              partnersTitle={content.hero.trustTitle}
              partners={content.hero.partners}
              onSelectPlan={setSelectedPlanId}
            />
          </>
        )}

        <ContactSection
          content={content.contact}
          poles={content.expertise.poles}
          plans={content.booster.models}
          selectedPoles={selectedPoles}
          selectedPlanId={selectedPlanId}
          onTogglePole={handleTogglePole}
          onSelectPlan={setSelectedPlanId}
        />
      </main>

      <Footer
        activePage={activePage}
        onNavigate={navigateTo}
        nav={content.nav}
        footer={content.footer}
      />
    </div>
  );
}
