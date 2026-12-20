import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, Lang, LocaleContent } from '../data/kirooData';
import type { AppPage } from '../App';

interface NavbarProps {
  lang: Lang;
  activePage: AppPage;
  onChangeLang: (lang: Lang) => void;
  onNavigate: (page: AppPage, sectionId?: string) => void;
  content: LocaleContent['nav'];
}

export const KirooLogo: React.FC<{ className?: string; variant?: 'dark' | 'light' }> = ({
  className = 'h-[84px] sm:h-[104px] w-auto',
  variant = 'dark',
}) => (
  <img
    src={variant === 'light' ? ASSETS.logoWhite : ASSETS.logo}
    alt="Kiroo"
    className={`object-contain select-none ${className}`}
  />
);

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  activePage,
  onChangeLang,
  onNavigate,
  content,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: Array<{
    key: string;
    href: string;
    label: string;
    page: AppPage;
    sectionId?: string;
    isActive?: boolean;
  }> = [
    { key: 'apropos', href: '#apropos', label: content.about, page: 'home', sectionId: 'apropos' },
    {
      key: 'expertises',
      href: '#/expertises',
      label: content.expertise,
      page: 'expertises',
      isActive: activePage === 'expertises',
    },
    {
      key: 'realisations',
      href: '#/realisations',
      label: content.realisations,
      page: 'realisations',
      isActive: activePage === 'realisations',
    },
    { key: 'formules', href: '#formules', label: content.plans, page: 'home', sectionId: 'formules' },
    { key: 'methode', href: '#methode', label: content.method, page: 'home', sectionId: 'methode' },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: AppPage,
    sectionId?: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-kiroo-canvas">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 h-24 sm:h-28 flex items-center justify-between gap-8">
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Kiroo — Accueil"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E52D2B] rounded-sm"
        >
          <KirooLogo className="h-11 sm:h-14 w-auto mix-blend-multiply shrink-0" />
        </a>

        <nav className="hidden lg:flex items-center gap-8 font-display text-base font-semibold text-[#111111]" aria-label="Navigation principale">
          {navLinks.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.page, item.sectionId)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`hover:text-[#E52D2B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E52D2B] rounded-sm ${
                item.isActive ? 'text-[#E52D2B]' : 'text-[#111111]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onChangeLang(lang === 'fr' ? 'en' : 'fr')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#111111] hover:bg-[#F6F6F6] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
            aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            <span className={lang === 'fr' ? 'text-[#E52D2B]' : 'text-[#666666]'}>FR</span>
            <span className="text-[#111111]/30" aria-hidden="true">/</span>
            <span className={lang === 'en' ? 'text-[#E52D2B]' : 'text-[#666666]'}>EN</span>
          </button>

          <a
            href="#contact"
            onClick={handleContactClick}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-[15px] font-semibold text-[#111111] border border-[#E52D2B] hover:bg-[#E52D2B] hover:text-white rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {content.contact}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#111111]/15 text-[#111111] hover:bg-[#F6F6F6] transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-kiroo-canvas px-4 py-4 space-y-2 shadow-lg">
          {navLinks.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.page, item.sectionId)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`block py-2.5 px-4 font-display text-base font-semibold hover:bg-[#F6F6F6] kiroo-shape-sm transition-colors ${
                item.isActive ? 'text-[#E52D2B]' : 'text-[#111111]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleContactClick}
            className="mt-2 flex items-center justify-center w-full py-3 px-4 text-sm font-semibold text-white bg-[#E52D2B] hover:bg-[#C82220] rounded-full transition-colors"
          >
            {content.contact}
          </a>
        </div>
      )}
    </header>
  );
};
