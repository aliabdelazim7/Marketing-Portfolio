import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Fit: React.FC<{ onOpen: (id: string) => void }> = ({ onOpen }) => {
  const { t } = useLanguage();
  return (
    <section className="wrap pb-16 sm:pb-24">
      <h2 className="h2">{t.fit.title}</h2>
      <ul className="mt-8 border-t border-line">
        {t.fit.items.map((item) => (
          <li key={item.pain} className="grid gap-2 border-b border-line py-6 lg:grid-cols-2 lg:gap-16 lg:py-8">
            <h3 className="text-xl font-bold leading-snug sm:text-2xl rtl:text-lg rtl:leading-relaxed sm:rtl:text-xl">{item.pain}</h3>
            <div>
              <p className="text-ink-soft">{item.answer}</p>
              {item.id && (
                <button onClick={() => onOpen(item.id!)} className="link mt-1 min-h-[2.75rem]">
                  {t.fit.example}
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
