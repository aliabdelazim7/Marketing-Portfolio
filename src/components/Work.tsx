import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Goal, workIndex } from '../data/workIndex';
import { Shot } from './Shot';

const filters: (Goal | 'all')[] = ['all', 'sales', 'chats', 'leads'];

export const Work: React.FC<{ onOpen: (id: string) => void }> = ({ onOpen }) => {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<Goal | 'all'>('all');
  const shown = workIndex.filter((w) => filter === 'all' || w.goal === filter);

  return (
    <section id="work" className="bg-mist py-14 sm:py-24">
      <div className="wrap">
        <h2 className="h2">{t.work.title}</h2>
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.nav.work}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`min-h-[2.75rem] rounded-md px-4 font-semibold ${
                filter === f ? 'bg-pine text-white' : 'bg-white text-ink hover:bg-mint'
              }`}
            >
              {t.work.goals[f]}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-9">
          {shown.map((w, i) => (
            <li key={w.id}>
              <button onClick={() => onOpen(w.id)} className="group block w-full overflow-hidden rounded-lg bg-pine text-start text-white">
                <Shot id={w.id} alt={`${t.work.shot}: ${w.sector[lang]}`} lazy={i > 1} />
                <span className="flex items-end justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
                  <span className="min-w-0">
                    <span className="num block text-[1.7rem] font-bold leading-tight text-gold sm:text-4xl rtl:text-2xl sm:rtl:text-3xl">
                      {w.result[lang]} <span className="text-base font-semibold text-white sm:text-lg">{w.resultLabel[lang]}</span>
                    </span>
                    <span className="mt-1 block leading-snug group-hover:underline">{w.sector[lang]}</span>
                    <span className="block text-sm text-mint">{w.source[lang]}</span>
                  </span>
                  <span className="max-w-[40%] shrink-0 text-end leading-tight">
                    <span className="num block text-lg font-bold sm:text-2xl rtl:text-base sm:rtl:text-xl">{w.cost[lang]}</span>
                    <span className="mt-1 block text-sm text-mint">{w.costLabel[lang]}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-soft">{t.work.sub}</p>
      </div>
    </section>
  );
};
