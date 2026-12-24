import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Voices: React.FC = () => {
  const { t } = useLanguage();
  const [first, ...rest] = t.voices.items;

  const source = (v: typeof first) => (
    <figcaption className="mt-4 text-pine">
      {v.who}
      <details className="mt-1">
        <summary className="inline-flex min-h-[2.75rem] cursor-pointer items-center font-semibold underline underline-offset-4">
          {t.voices.see}
        </summary>
        <img src={v.image} alt={v.quote} loading="lazy" className="mt-2 max-h-56 max-w-full" />
      </details>
    </figcaption>
  );

  return (
    <section className="bg-gold py-16 text-pine-deep sm:py-24">
      <div className="wrap">
        <h2 className="text-xl font-bold !leading-normal !tracking-normal">{t.voices.title}</h2>
        <figure className="mt-6">
          <blockquote className="max-w-[24ch] text-4xl font-bold leading-tight sm:text-6xl rtl:text-[1.7rem] rtl:leading-[1.7] sm:rtl:text-[2.6rem] sm:rtl:leading-[1.6]">
            {first.quote}
          </blockquote>
          {source(first)}
        </figure>
        <div className="mt-12 grid gap-10 border-t border-pine/30 pt-10 sm:grid-cols-2">
          {rest.map((v) => (
            <figure key={v.image}>
              <blockquote className="text-2xl font-bold leading-snug rtl:text-xl rtl:leading-relaxed">{v.quote}</blockquote>
              {source(v)}
            </figure>
          ))}
        </div>
        {t.voices.translated && <p className="mt-8 text-sm">{t.voices.translated}</p>}
      </div>
    </section>
  );
};
