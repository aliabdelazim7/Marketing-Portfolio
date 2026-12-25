import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { whatsappLink } from '../data/site';

/** What a client can check, and what stays theirs. */
export const Trust: React.FC = () => {
  const { t } = useLanguage();
  const [first, ...others] = t.trust.items;

  return (
    <section className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div>
        <h2 className="h2">{t.trust.title}</h2>
        <div className="mt-8 rounded-lg bg-gold p-6 text-pine-deep sm:p-8">
          <h3 className="text-2xl font-bold">{first.title}</h3>
          <p className="mt-2 text-lg">{first.body}</p>
          <a
            href={whatsappLink(t.trust.msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-5 bg-pine text-white hover:bg-pine-deep"
          >
            {t.trust.cta}
          </a>
        </div>
      </div>
      <ul className="divide-y divide-line self-end">
        {others.map((x) => (
          <li key={x.title} className="py-6 first:pt-0 last:pb-0">
            <h3 className="text-2xl font-bold rtl:text-xl">{x.title}</h3>
            <p className="mt-2 text-ink-soft">{x.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};
