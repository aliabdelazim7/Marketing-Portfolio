import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Goal, returns, WorkItem, workIndex } from '../data/workIndex';
import { whatsappLink } from '../data/site';
import { Shot } from './Shot';

const filters: (Goal | 'all')[] = ['all', 'sales', 'chats', 'leads'];

/** Results shown large before the rest, when no filter is on. */
const LEAD = 5;

export const Work: React.FC<{ onOpen: (id: string) => void }> = ({ onOpen }) => {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<Goal | 'all'>('all');
  const shown = workIndex.filter((w) => filter === 'all' || w.goal === filter);
  const lead = filter === 'all' ? shown.slice(0, LEAD) : shown;
  const rest = filter === 'all' ? shown.slice(LEAD) : [];

  const spendLine = (w: WorkItem) => {
    const r = returns.find((x) => x.id === w.id);
    if (!r) return null;
    const unit = { en: w.result.en.split(' ').pop(), ar: w.result.ar.split(' ').pop() }[lang];
    return t.work.from(`${r.spend[lang]} ${unit}`);
  };

  /** The strongest result, across the full width. */
  const feature = (w: WorkItem) => (
    <button
      onClick={() => onOpen(w.id)}
      className="group grid w-full overflow-hidden rounded-lg bg-pine text-start text-white lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
    >
      <Shot id={w.id} alt={`${t.work.shot}: ${w.sector[lang]}`} />
      <span className="flex flex-col justify-center px-4 py-5 sm:px-8">
        <span className="num block text-5xl font-bold leading-none text-gold sm:text-6xl rtl:text-[2.1rem] sm:rtl:text-5xl">{w.result[lang]}</span>
        <span className="mt-3 block text-lg font-semibold sm:text-xl">
          {w.resultLabel[lang]} {spendLine(w)}
        </span>
        <span className="mt-4 block">
          <span className="num text-2xl font-bold">{w.cost[lang]}</span> {w.costLabel[lang]}. {t.work.target}
        </span>
        <span className="mt-3 block text-sm text-mint group-hover:underline">
          {[w.sector, w.source, w.period!].map((x) => x[lang]).join(lang === 'ar' ? '، ' : ', ')}
        </span>
      </span>
    </button>
  );

  const card = (w: WorkItem, small = false) => (
    <button onClick={() => onOpen(w.id)} className="group flex h-full w-full flex-col overflow-hidden rounded-lg bg-pine text-start text-white">
      <Shot id={w.id} alt={`${t.work.shot}: ${w.sector[lang]}`} />
      <span className={`flex w-full flex-1 justify-between gap-4 px-4 py-4 ${small ? 'flex-col gap-2' : 'items-end sm:px-6 sm:py-5'}`}>
        <span className="min-w-0">
          <span className={`num block font-bold leading-tight text-gold ${small ? 'text-2xl rtl:text-xl' : 'text-[1.7rem] sm:text-4xl rtl:text-2xl sm:rtl:text-3xl'}`}>
            {w.result[lang]} <span className={`font-semibold text-white ${small ? 'text-sm' : 'text-base sm:text-lg'}`}>{w.resultLabel[lang]}</span>
          </span>
          {!small && spendLine(w) && <span className="block font-semibold">{spendLine(w)}</span>}
          <span className="mt-1 block leading-snug group-hover:underline">{w.sector[lang]}</span>
          <span className="block text-sm text-mint">
            {w.source[lang]}
            {w.period && `${lang === 'ar' ? '، ' : ', '}${w.period[lang]}`}
          </span>
        </span>
        <span className={small ? 'block text-sm' : 'max-w-[40%] shrink-0 text-end leading-tight'}>
          <span className={`num font-bold ${small ? '' : 'block text-lg sm:text-2xl rtl:text-base sm:rtl:text-xl'}`}>{w.cost[lang]}</span>{' '}
          <span className={`text-sm text-mint ${small ? '' : 'mt-1 block'}`}>{w.costLabel[lang]}</span>
        </span>
      </span>
    </button>
  );

  return (
    <section id="work" className="overflow-hidden bg-mist py-14 sm:py-24">
      <div className="wrap">
        <h2 className="h2">{t.work.title}</h2>
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.nav.work}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`min-h-[2.75rem] rounded-md px-4 font-semibold ${
                filter === f ? 'bg-pine text-white' : 'bg-white text-ink hover:bg-mint'
              }`}
            >
              {t.work.goals[f]}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-9">
          {lead.map((w, i) => (
            <li key={w.id} className={filter === 'all' && i === 0 ? 'md:col-span-2' : ''}>
              {filter === 'all' && i === 0 ? feature(w) : card(w)}
            </li>
          ))}
        </ul>

        {rest.length > 0 && (
          <>
            <h3 className="mt-12 text-xl font-bold sm:text-2xl">{t.work.more}</h3>
            {/* Phones swipe through these sideways. */}
            <ul className="-mx-5 mt-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
              {rest.map((w) => (
                <li key={w.id} className="w-[78%] shrink-0 snap-start sm:w-auto">
                  {card(w, true)}
                </li>
              ))}
              <li className="w-[78%] shrink-0 snap-start sm:w-auto">
                <a
                  href={whatsappLink(t.whatsappHello)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full min-h-[10rem] flex-col justify-end gap-2 rounded-lg bg-gold p-5 text-pine-deep hover:bg-gold-soft"
                >
                  <span className="text-2xl font-bold leading-tight">{t.work.next}</span>
                  <span className="font-semibold underline underline-offset-4">{t.work.nextHelp}</span>
                </a>
              </li>
            </ul>
          </>
        )}
        <p className="mt-6 text-sm text-ink-soft">{t.work.sub}</p>

        {filter === 'all' && (
          <div className="mt-10 border-t border-line pt-8">
            <h3 className="text-xl font-bold sm:text-2xl">{t.work.past}</h3>
            <p className="mt-2 text-ink-soft">{t.work.pastHelp}</p>
            <dl className="mt-5 grid gap-5 md:grid-cols-2 lg:gap-9">
              {t.work.pastItems.map((x) => (
                <div key={x.title} className="rounded-lg bg-white p-5">
                  <dt className="text-lg font-bold">{x.title}</dt>
                  <dd className="mt-1 text-ink-soft">{x.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
};
