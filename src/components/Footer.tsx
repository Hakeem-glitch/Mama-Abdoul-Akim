import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LocaleContent } from '../data/kirooData';
import type { AppPage } from '../App';
import { KirooLogo } from './Navbar';

interface FooterProps {
  activePage: AppPage;
  onNavigate: (page: AppPage, sectionId?: string) => void;
  nav: LocaleContent['nav'];
  footer: LocaleContent['footer'];
}

export const Footer: React.FC<FooterProps> = ({ activePage, onNavigate, nav, footer }) => {
  const footerLinks: Array<{
    key: string;
    href: string;
    label: string;
    page?: AppPage;
    sectionId?: string;
    isContact?: boolean;
  }> = [
    { key: 'apropos', href: '#apropos', label: nav.about, page: 'home', sectionId: 'apropos' },
    { key: 'expertises', href: '#/expertises', label: nav.expertise, page: 'expertises' },
    { key: 'realisations', href: '#/realisations', label: nav.realisations, page: 'realisations' },
    { key: 'formules', href: '#formules', label: nav.plans, page: 'home', sectionId: 'formules' },
    { key: 'methode', href: '#methode', label: nav.method, page: 'home', sectionId: 'methode' },
    { key: 'contact', href: '#contact', label: nav.contact, isContact: true },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: (typeof footerLinks)[number]
  ) => {
    e.preventDefault();
    if (link.isContact) {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    onNavigate(link.page ?? 'home', link.sectionId);
  };

  return (
    <footer className="bg-[#000000] text-white py-12 sm:py-16">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-10 border-t border-white/15 pt-10">
          <div className="md:col-span-6">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="Kiroo — Accueil"
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E52D2B] rounded-sm"
            >
              <KirooLogo variant="light" className="h-12 sm:h-16 w-auto" />
            </a>
            <p className="mt-5 font-display text-lg sm:text-xl font-bold text-white">
              {footer.signatureLead}{' '}
              <span className="text-[#E52D2B]">{footer.signatureAccent}</span>
              {footer.signatureEnd}
            </p>
            <p className="mt-1.5 text-base text-white/65">
              {footer.location}
            </p>
          </div>

          <nav className="md:col-span-6 space-y-1" aria-label="Pied de page">
            {footerLinks.map((link) => {
              const isActive =
                (link.page === 'expertises' && activePage === 'expertises') ||
                (link.page === 'realisations' && activePage === 'realisations');
              return (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between py-3 border-b border-white/20 text-base font-medium hover:text-[#E52D2B] transition-colors ${
                    isActive ? 'text-[#E52D2B]' : 'text-white/90'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" aria-hidden="true" />
                </a>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 text-xs text-white/50">
          <p>{footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};
