import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { findCase, Goal, workIndex } from '../data/workIndex';

const goals: Goal[] = ['sales', 'chats', 'leads'];

export const Work: React.FC<{ onOpen: (id: string) => void }> = ({ onOpen }) => {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState(workIndex[0].id);
  const study = findCase(selected);
  const item = workIndex.find((w) => w.id === selected)!;

  // Wide screens show the case beside the list. Narrow ones open it on top.
  const pick = (id: string) => {
    setSelected(id);
    if (!window.matchMedia('(min-width: 1024px)').matches) onOpen(id);
  };

  return (
    <section id="work" className="wrap py-16 sm:py-24">
      <h2 className="h2">{t.work.title}</h2>
      <p className="mt-3 max-w-[38rem] text-ink-soft">{t.work.sub}</p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="space-y-9">
          {goals.map((goal) => (
            <div key={goal}>
              <h3 className="border-b-2 border-pine pb-2 text-lg font-bold">{t.work.goals[goal]}</h3>
              <ul>
                {workIndex
                  .filter((w) => w.goal === goal)
                  .map((w) => {
                    const active = w.id === selected;
                    return (
                      <li key={w.id} className="border-b border-line">
                        <button
                          onClick={() => pick(w.id)}
                          aria-pressed={active}
                          className={`flex w-full items-center justify-between gap-4 py-3 text-start leading-snug hover:bg-mist lg:px-3 ${
                            active ? 'lg:bg-pine lg:text-white lg:hover:bg-pine' : ''
                          }`}
                        >
                          <span>
                            <span className="block font-semibold">{w.sector[lang]}</span>
                            <span className={`block text-sm text-ink-soft ${active ? 'lg:text-mint' : ''}`}>
                              {w.source[lang]}
                              {w.period && (lang === 'ar' ? `، ${w.period.ar}` : `, ${w.period.en}`)}
                            </span>
                          </span>
                          <span className="min-w-0 text-end sm:shrink-0">
                            <span className="num block text-lg font-bold">
                              {w.result[lang]} <span className="text-sm font-normal">{w.resultLabel[lang]}</span>
                            </span>
                            <span className={`num block text-sm text-ink-soft ${active ? 'lg:text-mint' : ''}`}>
                              {w.cost[lang]} {w.costLabel[lang]}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-24" aria-live="polite">
            <button
              onClick={() => onOpen(selected)}
              aria-label={t.work.full}
              className="flex aspect-[16/8] w-full items-center justify-center bg-mist p-4"
            >
              <img src={study.proofImage} alt={`${t.work.shot}: ${item.sector[lang]}`} className="max-h-full w-full object-contain" />
            </button>
            <h3 className="mt-6 text-2xl font-bold leading-tight rtl:text-xl rtl:leading-relaxed">
              {lang === 'ar' ? study.titleAr : study.title}
            </h3>
            <p className="mt-3 text-ink-soft">{lang === 'ar' ? study.strategyAr : study.strategy}</p>
            <button onClick={() => onOpen(selected)} className="link mt-5 min-h-[2.75rem]">
              {t.work.full}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
