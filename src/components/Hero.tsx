import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { whatsappLink } from '../data/site';
import { returns, workIndex } from '../data/workIndex';

export const Hero: React.FC<{ onOpen: (id: string) => void }> = ({ onOpen }) => {
  const { lang, t } = useLanguage();

  return (
    <section className="on-pine overflow-hidden bg-pine text-white">
      <div className="wrap relative pt-10 sm:pt-14 lg:pt-12">
        <div className="relative z-10 max-w-2xl lg:max-w-[46rem] lg:rtl:max-w-[44rem]">
          <h1 className="text-[2.6rem] sm:text-6xl lg:text-[4rem] rtl:text-[1.95rem] sm:rtl:text-5xl lg:rtl:text-[2.9rem]">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-[36rem] text-mint sm:text-lg">{t.hero.sub}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={whatsappLink(t.whatsappHello)} target="_blank" rel="noopener noreferrer" className="btn-gold">
              {t.whatsapp}
            </a>
            <a href="#work" className="btn border border-mint/60 text-white hover:bg-pine-line">
              {t.hero.results}
            </a>
          </div>
        </div>

        <figure className="returns mt-12 pb-8 lg:-mt-24 lg:pb-0">
          <figcaption className="mb-5 font-semibold lg:hidden">{t.hero.chart}</figcaption>
          <ul className="flex flex-col-reverse gap-4 lg:flex-row lg:items-end lg:gap-5">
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
                    <span className="order-3 hidden h-[7.5rem] pt-3 text-[0.95rem] leading-snug lg:block rtl:h-[9.25rem] rtl:leading-relaxed">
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
          <p className="mt-5 text-sm text-mint lg:mt-0 lg:border-t lg:border-pine-line lg:py-4">
            <span className="hidden font-semibold text-white lg:inline">{t.hero.chart}. </span>
            {t.hero.chartHelp}
          </p>
        </figure>
      </div>
    </section>
  );
};
