import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { contact, whatsappLink } from '../data/site';

export const Header: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const links = (['work', 'calc', 'how', 'experience', 'contact'] as const).map((id) => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-3 hover:text-gold lg:py-2">
      {t.nav[id]}
    </a>
  ));

  return (
    <header className="on-pine sticky top-0 z-30 bg-pine text-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-4">
        {t.skip}
      </a>
      <div className="wrap flex h-16 items-center gap-4 lg:gap-6">
        <a href="#main" className="me-auto flex items-center gap-2.5 max-[359px]:gap-2 whitespace-nowrap leading-tight">
          <img src="/ali-abdelazim-small.webp" alt="" width="44" height="44" className="rounded-full" />
          <span className="font-bold max-[359px]:text-sm">{t.name}</span>
          <span className="hidden text-mint sm:inline">{t.role}</span>
        </a>
        <nav className="hidden items-center gap-6 whitespace-nowrap lg:flex">{links}</nav>
        <button
          onClick={toggleLang}
          lang={lang === 'ar' ? 'en' : 'ar'}
          className="min-h-[2.75rem] px-1 font-semibold text-gold hover:text-gold-soft"
        >
          {t.switchLang}
        </button>
        <a
          href={whatsappLink(t.whatsappHello)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold hidden !min-h-[2.75rem] whitespace-nowrap lg:inline-flex"
        >
          {t.whatsappShort}
        </a>
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? t.close : t.menu}
          className="-me-2 flex h-11 w-11 items-center justify-center lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="wrap absolute inset-x-0 flex flex-col border-t border-pine-line bg-pine pb-5 pt-2 text-lg lg:hidden">
          {links}
          <a href={contact.cv} target="_blank" rel="noopener noreferrer" className="py-3">
            {t.cv}
          </a>
        </nav>
      )}
    </header>
  );
};
