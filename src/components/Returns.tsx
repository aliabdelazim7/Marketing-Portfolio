import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { returns, workIndex } from '../data/workIndex';
import { useInView } from '../lib/useInView';

export const Returns: React.FC<{ onOpen: (id: string) => void }> = ({ onOpen }) => {
  const { lang, t } = useLanguage();
  const [ref, seen] = useInView<HTMLElement>();

  return (
    <section className="on-pine bg-pine text-white">
      <figure ref={ref} className={`returns wrap py-14 sm:py-20 ${seen ? 'is-seen' : ''}`}>
        <figcaption>
          <h2 className="h2">{t.hero.chart}</h2>
          <p className="mt-3 text-mint">{t.hero.chartHelp}</p>
        </figcaption>
        <ul className="mt-9 flex flex-col-reverse gap-4 lg:-mt-20 lg:flex-row lg:items-end lg:gap-5">
          {returns.map((r, i) => {
            const work = workIndex.find((w) => w.id === r.id)!;
            return (
              <li key={r.id} className="lg:flex-1">
                <button
                  onClick={() => onOpen(r.id)}
                  aria-label={`${work.sector[lang]}, ${work.source[lang]}, ${r.x.toFixed(2)}x. ${t.hero.open}`}
                  style={{ '--x': r.x, '--i': i } as React.CSSProperties}
                  className="group flex w-full flex-col text-start"
                >
                  <span className="order-1 mb-1.5 flex items-baseline justify-between gap-3 lg:mb-2">
                    <span className="num order-2 text-2xl font-bold text-gold lg:order-1 lg:text-[2.1rem] lg:leading-none" dir="ltr">
                      {r.x.toFixed(2)}x
                    </span>
                    <span className="order-1 lg:hidden">
                      <span className="font-semibold">{work.sector[lang]}</span>{' '}
                      <span className="text-sm text-mint">{work.source[lang]}</span>
                    </span>
                  </span>
                  <span className="order-2 flex lg:flex-col-reverse">
                    <span className="bar-one bg-mint" />
                    <span className="bar-gold bg-gold transition-colors group-hover:bg-gold-soft" />
                  </span>
                  <span className="order-3 hidden h-[7rem] pt-3 text-[0.95rem] leading-snug lg:block rtl:h-[8.5rem] rtl:leading-relaxed">
                    <span className="block font-semibold group-hover:underline">{work.sector[lang]}</span>
                    <span className="block text-mint">{work.source[lang]}</span>
                    <span className="num mt-1 block text-mint">
                      {r.spend[lang]} {t.hero.to} {r.sales[lang]}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </figure>
    </section>
  );
};
