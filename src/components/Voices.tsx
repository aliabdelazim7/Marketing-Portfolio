import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Voices: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-gold py-14 text-pine-deep sm:py-24">
      <div className="wrap">
        <h2 className="h2">{t.voices.title}</h2>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-3 lg:gap-9">
          {t.voices.items.map((v) => (
            <figure key={v.image}>
              <img src={v.image} alt={v.quote} width={v.size[0]} height={v.size[1]} fetchPriority="low" className="h-auto w-full rounded-lg" />
              <figcaption className="mt-3">
                {v.translation && <span className="block text-lg font-bold leading-snug">{v.translation}</span>}
                {v.who}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
