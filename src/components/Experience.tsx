import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { contact } from '../data/site';
import { experience } from '../data/experience';

export const Experience: React.FC = () => {
  const { lang, t } = useLanguage();
  return (
    <section id="experience" className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
      <div>
        <img
          src="/ali-abdelazim.webp"
          alt={t.name}
          width="720"
          height="888"
          loading="lazy"
          className="mb-8 h-auto w-full max-w-[20rem] lg:max-w-none"
        />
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
        {experience.map((e) => (
          <li key={e.period.en} className="border-b border-line">
            <details className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 leading-snug">
                <span>
                  <span className="block font-bold">{e.role[lang]}</span>
                  <span className="mt-1 block text-ink-soft">{e.place[lang]}</span>
                  <span className="num mt-1 block text-sm text-ink-soft">{e.period[lang]}</span>
                </span>
                <ChevronDown className="shrink-0 text-leaf transition-transform group-open:rotate-180" />
              </summary>
              <ul className="mb-5 ms-5 list-disc space-y-1 text-ink-soft">
                {e.points[lang].map((h) => (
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
