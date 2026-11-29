import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUp, Globe, FileText } from 'lucide-react';

export const Footer: React.FC = () => {
  const { lang, t, toggleLang } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-ink border-t border-border-dark text-ink-light-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-border-dark">
          
          {/* Identity */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-canvas text-ink flex items-center justify-center font-bold text-xs tracking-tighter">
              AA
            </div>
            <div>
              <span className="font-extrabold text-sm text-white tracking-tight block">
                {lang === 'ar' ? 'علي عبد العظيم' : 'Ali Abdelazim'}
              </span>
              <span className="font-mono text-[10px] text-ink-light-muted uppercase">
                {lang === 'ar' ? 'تسويق أداء // ميديا باير' : 'Performance Marketing Atelier'}
              </span>
            </div>
          </div>

          {/* Center Colophon & Links */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs font-mono">
            <a
              href={t.meta.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white hover:text-accent transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current text-[#0077b5]" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <span className="text-border-dark hidden sm:inline">•</span>

            <a
              href={t.meta.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Ali_Abdelazim_Resume.pdf"
              className="inline-flex items-center gap-1.5 text-white hover:text-accent transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-accent" />
              <span>{t.meta.ctaResume}</span>
            </a>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleLang}
              className="min-h-[44px] flex items-center gap-1.5 text-xs text-white hover:text-accent font-medium transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>

            <button
              onClick={scrollToTop}
              className="min-h-[44px] flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-dark hover:bg-accent text-white text-xs font-mono transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-light-muted">
          <div>{t.footer.rights}</div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-live" />
            <span>{lang === 'ar' ? 'إدارة الحملات الإقليمية والدولية (عن بُعد) • الخليج ومصر' : 'Remote Worldwide • GCC & MENA Coverage'}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
