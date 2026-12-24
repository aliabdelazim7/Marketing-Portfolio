import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { contact } from '../data/site';
import { experienceTimeline } from '../data/content';

export const Experience: React.FC = () => {
  const { lang, t } = useLanguage();
  const ar = lang === 'ar';
  return (
    <section id="experience" className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
      <div>
        <h2 className="h2">{t.experience.title}</h2>
        <p className="mt-4 text-ink-soft">{t.experience.sub}</p>
        <p className="mt-6 flex gap-6">
          <a href={contact.cv} target="_blank" rel="noopener noreferrer" className="link py-2">
            {t.cv}
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="link py-2">
            LinkedIn
          </a>
        </p>
      </div>
      <ul className="border-t border-line">
        {experienceTimeline.map((e) => (
          <li key={e.period} className="border-b border-line">
            <details className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 leading-snug">
                <span>
                  <span className="block font-bold">{ar ? e.roleAr : e.role}</span>
                  <span className="mt-1 block text-ink-soft">{ar ? e.organizationAr : e.organization}</span>
                  <span className="num mt-1 block text-sm text-ink-soft">{(ar ? e.periodAr : e.period).replace('—', ar ? 'إلى' : 'to').replace('إلى حتى الآن', 'حتى الآن').replace('to Present', 'to present')}</span>
                </span>
                <ChevronDown className="shrink-0 text-leaf transition-transform group-open:rotate-180" />
              </summary>
              <ul className="mb-5 ms-5 list-disc space-y-1 text-ink-soft">
                {(ar ? e.highlightsAr : e.highlights).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
};
