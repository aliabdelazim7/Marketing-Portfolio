import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { decisions } from '../data/decisions';

/** Three real accounts, and the decision their figures lead to. */
export const Decisions: React.FC<{ onOpen: (id: string) => void }> = ({ onOpen }) => {
  const { lang, t } = useLanguage();
  return (
    <section id="decisions" className="wrap pt-16 sm:pt-24">
      <h2 className="h2">{t.decisions.title}</h2>
      <p className="mt-3 text-ink-soft">{t.decisions.sub}</p>
      <ul className="mt-9 grid gap-5 lg:grid-cols-3">
        {decisions.map((d) => (
          <li key={d.id} className="flex flex-col rounded-lg bg-mist p-6 sm:p-7">
            <h3 className="text-2xl font-bold leading-snug rtl:text-xl lg:min-h-[4.2rem]">{d.title[lang]}</h3>
            <dl className="mt-6 space-y-4 lg:min-h-[13.5rem]">
              {d.bars.map((b) => (
                <div key={b.label.en}>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[0.95rem] leading-snug">{b.label[lang]}</dt>
                    <dd className="num whitespace-nowrap text-xl font-bold">{b.value[lang]}</dd>
                  </div>
                  <div className="mt-1.5 h-4 bg-line" aria-hidden="true">
                    <div className={`h-full ${b.key ? 'bg-gold' : 'bg-pine'}`} style={{ width: `${b.size * 100}%` }} />
                  </div>
                </div>
              ))}
            </dl>
            <p className="mb-4 mt-6">{d.body[lang]}</p>
            <button onClick={() => onOpen(d.id)} className="link mt-auto self-start py-2 text-start">
              {t.hero.open}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};
