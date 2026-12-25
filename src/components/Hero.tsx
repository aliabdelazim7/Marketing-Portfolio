import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { whatsappLink } from '../data/site';
import { workIndex } from '../data/workIndex';
import { Shot } from './Shot';

/** Captures around the portrait, in the order they appear. */
const stage = ['google-ads-saudi', 'snap-digital-subscriptions', 'salla-ecommerce', 'google-ads-q4'];

export const Hero: React.FC<{ onOpen: (id: string) => void }> = ({ onOpen }) => {
  const { lang, t } = useLanguage();

  return (
    <section className="on-pine overflow-hidden bg-pine text-white">
      <div className="wrap grid items-center gap-10 pb-14 pt-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6 lg:pb-20 lg:pt-10">
        <div>
          <h1 className="text-[2.6rem] sm:text-6xl lg:text-[4.1rem] rtl:text-[1.95rem] sm:rtl:text-5xl lg:rtl:text-[2.75rem]">{t.hero.title}</h1>
          <p className="mt-4 max-w-[30rem] text-mint sm:text-lg">{t.hero.sub}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={whatsappLink(t.whatsappHello)} target="_blank" rel="noopener noreferrer" className="btn-gold">
              {t.whatsapp}
            </a>
            <a href="#work" className="btn border border-mint/60 text-white hover:bg-pine-line">
              {t.hero.results}
            </a>
          </div>
          <p className="mt-4 text-mint">{t.hero.first}</p>
        </div>

        <div className="stage" dir="ltr">
          {stage.map((id, i) => {
            const work = workIndex.find((w) => w.id === id)!;
            return (
              <button
                key={id}
                onClick={() => onOpen(id)}
                className={`stage-shot stage-shot-${i + 1}`}
                aria-label={`${work.sector[lang]}, ${work.result[lang]} ${work.resultLabel[lang]}. ${t.hero.open}`}
              >
                <Shot id={id} alt="" />
              </button>
            );
          })}
          <img src="/ali-logo.webp" alt={t.name} width="900" height="900" className="stage-portrait" />
        </div>
      </div>
    </section>
  );
};
