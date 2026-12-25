import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const HowIWork: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section id="how" className="wrap py-16 sm:py-24">
      <h2 className="h2">{t.how.title}</h2>
      <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {t.how.steps.map((s, i) => (
          <li key={s.title} className="flex gap-4 lg:block">
            <span className="num block w-8 shrink-0 text-4xl font-bold leading-none text-leaf">{i + 1}</span>
            <div className="lg:mt-4">
              <h3 className="text-xl font-bold leading-snug rtl:text-lg">{s.title}</h3>
              <p className="mt-2 text-ink-soft">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
