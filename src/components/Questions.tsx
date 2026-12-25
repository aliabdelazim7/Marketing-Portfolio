import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Questions: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="wrap py-16 sm:py-24">
      <h2 className="h2">{t.questions.title}</h2>
      <dl className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
        {t.questions.items.map((x) => (
          <div key={x.q} className="border-t-4 border-gold pt-4">
            <dt className="text-xl font-bold leading-snug rtl:text-lg">{x.q}</dt>
            <dd className="mt-2 text-ink-soft">{x.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
