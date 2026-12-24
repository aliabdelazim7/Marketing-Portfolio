import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { whatsappLink } from '../data/site';
import { findCase, formatValue, workIndex } from '../data/workIndex';

export const CaseDialog: React.FC<{ id: string | null; onClose: () => void }> = ({ id, onClose }) => {
  const { lang, t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (id) {
      ref.current?.showModal();
      ref.current?.scrollTo(0, 0);
    }
  }, [id]);

  const study = id ? findCase(id) : null;
  const item = workIndex.find((w) => w.id === id);
  const ar = lang === 'ar';

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="case-title"
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-white text-ink sm:m-auto sm:h-fit sm:max-h-[90vh] sm:max-w-4xl sm:rounded-lg"
    >
      {study && item && (
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-white px-5 py-2 sm:px-8">
            <p className="text-sm text-ink-soft">
              {item.sector[lang]}
              {ar ? '، ' : ', '}
              {item.source[lang]}
            </p>
            <button onClick={() => ref.current?.close()} aria-label={t.close} className="-me-3 flex h-11 w-11 items-center justify-center">
              <X />
            </button>
          </div>

          <div className="px-5 pb-10 pt-6 sm:px-8">
            <h2 id="case-title" className="text-2xl sm:text-3xl rtl:text-xl sm:rtl:text-2xl">
              {ar ? study.titleAr : study.title}
            </h2>

            {/* Dashboards are wide: phones scroll them sideways so the figures stay readable. */}
            <div className="mt-6 overflow-x-auto border border-line" dir="ltr" tabIndex={0} role="region" aria-label={t.work.shot}>
              <img src={study.proofImage} alt={`${t.work.shot}: ${item.sector[lang]}`} className="w-[210%] max-w-none sm:w-full" />
            </div>
            <a href={study.proofImage} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block py-1 text-sm">
              {t.work.enlarge}
            </a>

            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-5 sm:grid-cols-4">
              {study.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-sm leading-snug text-ink-soft">{ar ? m.labelAr : m.label}</dt>
                  <dd className="num text-2xl font-bold rtl:text-xl">{formatValue(m.value, lang)}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 max-w-[42rem] space-y-7">
              {[
                [t.work.challenge, ar ? study.challengeAr : study.challenge],
                [t.work.did, ar ? study.strategyAr : study.strategy],
                [t.work.result, ar ? study.resultsSummaryAr : study.resultsSummary],
                [t.work.learned, ar ? study.creativeTesting.learningAr : study.creativeTesting.learning],
              ].map(([title, body]) => (
                <div key={title}>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-1 text-ink-soft">{body}</p>
                </div>
              ))}

              <details className="border-t border-line pt-3">
                <summary className="link flex min-h-[2.75rem] cursor-pointer items-center">{t.work.structure}</summary>
                <ul className="mt-3 space-y-5">
                  {study.campaignStructure.map((s) => (
                    <li key={s.funnelStage}>
                      <p className="font-semibold">
                        {ar ? s.funnelStageAr : s.funnelStage} <span className="num text-ink-soft">{s.budgetAllocation}</span>
                      </p>
                      <ul className="ms-5 list-disc text-ink-soft">
                        {(ar ? s.tacticsAr : s.tactics).map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </details>

              <a
                href={whatsappLink(t.work.similarMsg(item.sector[lang]))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                {t.work.similar}
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
