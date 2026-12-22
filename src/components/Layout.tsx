import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MessageCircle, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../lib/whatsapp';

const NAV_LINKS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#packages', id: 'packages', label: 'Packages' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F1EBD1] text-[#003049]">
      {/* Transparent Sticky Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#F1EBD1]/45 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/images/orin-logo.jpeg"
              alt="Orin Studio official logo"
              className="w-10 h-10 rounded-full object-contain bg-white"
            />
            <span className="font-display font-bold text-xl tracking-tight text-[#003049]">
              Orin <span className="text-[#D95816]">Studio</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold pb-0.5 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#D95816] border-[#D95816]'
                      : 'text-[#003049] border-transparent hover:text-[#D95816]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#003049] text-[#EAE2B7] text-sm font-semibold hover:bg-[#D95816] hover:text-white transition-colors"
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-[#003049]"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#F1EBD1]/95 backdrop-blur-md px-4 py-4 space-y-2 border-b border-[#003049]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-3 py-2 text-base font-medium ${
                  activeId === link.id ? 'text-[#D95816]' : 'text-[#003049]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#003049] text-[#EAE2B7] font-semibold"
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-[#003049] text-[#EAE2B7] border-t-4 border-[#FCBF49]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <a href="#home" className="inline-flex items-center gap-3">
                <img
                  src="/images/orin-logo.jpeg"
                  alt="Orin Studio official logo"
                  className="w-12 h-12 rounded-full object-contain border-2 border-[#FCBF49] bg-white"
                />
                <div>
                  <div className="font-display font-bold text-2xl text-white leading-none">
                    Orin <span className="text-[#FCBF49]">Studio</span>
                  </div>
                  <div className="text-xs text-[#EAE2B7]/80 mt-1">{BUSINESS_INFO.tagline}</div>
                </div>
              </a>
              <p className="text-sm text-[#EAE2B7]/85 max-w-sm leading-relaxed">
                A practical digital studio in Ernakulam, Kerala helping small businesses move beyond
                WhatsApp, paper registers, and spreadsheets with websites, web apps, and custom tools.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display font-semibold text-[#FCBF49] text-sm uppercase tracking-wider mb-4">
                Sections
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-[#EAE2B7]/85 hover:text-[#FCBF49] transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm">
              <h3 className="font-display font-semibold text-[#FCBF49] text-sm uppercase tracking-wider mb-4">
                Contact
              </h3>
              <div className="flex items-start gap-2.5 text-[#EAE2B7]/85">
                <MapPin className="w-4 h-4 mt-0.5 text-[#D95816] shrink-0" />
                <span>{BUSINESS_INFO.addressLines.join(', ')}</span>
              </div>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="flex items-center gap-2.5 text-[#EAE2B7]/85 hover:text-[#FCBF49] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D95816] shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#EAE2B7]/85 hover:text-[#FCBF49] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FCBF49] shrink-0" />
                <span>{BUSINESS_INFO.phoneDisplay} (WhatsApp)</span>
              </a>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#EAE2B7]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAE2B7]/70">
            <p>© {new Date().getFullYear()} Orin Studio. All rights reserved.</p>
            <p>Fixed scope. Clear pricing. Built in Kerala.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Orin Studio on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#D95816] text-white font-semibold text-sm border-2 border-[#003049] shadow-[3px_3px_0_#003049] hover:bg-[#B5440E] transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
};
