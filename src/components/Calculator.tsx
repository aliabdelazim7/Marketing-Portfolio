import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { whatsappLink } from '../data/site';
import { breakEven } from '../lib/breakEven';

type Currency = 'SAR' | 'EGP' | 'AED' | 'USD';

export const Calculator: React.FC = () => {
  const { t } = useLanguage();
  const [currency, setCurrency] = useState<Currency>('SAR');
  const [values, setValues] = useState({ price: '200', cost: '110', budget: '5000' });
  const [price, cost, budget] = [values.price, values.cost, values.budget].map((v) => Math.max(0, Number(v) || 0));
  const result = breakEven(price, cost, budget);
  const ready = price > 0 && budget > 0;

  const money = (n: number) =>
    `${n.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${t.calc.currencies[currency]}`;

  const input = (key: keyof typeof values, label: string) => (
    <label className="block">
      <span className="mb-1.5 block font-semibold">{label}</span>
      <input
        type="number"
        inputMode="decimal"
        min="0"
        value={values[key]}
        onChange={(e) => setValues({ ...values, [key]: e.target.value })}
        className="field num text-lg"
      />
    </label>
  );

  return (
    <section id="calc" className="bg-mist py-16 sm:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <h2 className="h2">{t.calc.title}</h2>
          <p className="mt-4 text-ink-soft">{t.calc.sub}</p>
          <div className="mt-8 space-y-5">
            {input('price', t.calc.price)}
            {input('cost', t.calc.cost)}
            {input('budget', t.calc.budget)}
            <label className="block">
              <span className="mb-1.5 block font-semibold">{t.calc.currency}</span>
              <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="field">
                {(Object.keys(t.calc.currencies) as Currency[]).map((c) => (
                  <option key={c} value={c}>
                    {t.calc.currencies[c]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="lg:pt-2" aria-live="polite">
          {!ready && <p className="text-xl font-semibold">{t.calc.empty}</p>}
          {ready && !result && <p className="text-xl font-semibold">{t.calc.invalid}</p>}
          {ready && result && (
            <>
              <p className="font-semibold">{t.calc.roas}</p>
              <p className="num text-[5.5rem] font-bold leading-none text-pine sm:text-[8rem]">
                <bdi dir="ltr">{result.roas.toFixed(2)}x</bdi>
              </p>
              <p className="mt-3 text-ink-soft">{t.calc.roasNote}</p>

              <div className="mt-8 flex h-14 w-full" aria-hidden="true">
                <div className="bg-pine transition-[width] duration-300" style={{ width: `${(cost / price) * 100}%` }} />
                <div className="flex-1 bg-gold" />
              </div>
              <div className="mt-2 flex justify-between gap-6 text-sm">
                <span>
                  {t.calc.costPart} <span className="num font-bold">{money(cost)}</span>
                </span>
                <span className="text-end">
                  {t.calc.room} <span className="num font-bold">{money(result.maxCostPerOrder)}</span>
                </span>
              </div>

              <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-ink-soft">{t.calc.cpa}</dt>
                  <dd className="num text-3xl font-bold">{money(result.maxCostPerOrder)}</dd>
                </div>
                <div>
                  <dt className="text-ink-soft">{t.calc.orders}</dt>
                  <dd className="num text-3xl font-bold">{result.orders.toLocaleString('en-US')}</dd>
                </div>
              </dl>

              <a
                href={whatsappLink(
                  t.calc.msg({ price: money(price), cost: money(cost), budget: money(budget), roas: `${result.roas.toFixed(2)}x` }),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-8 bg-pine text-white hover:bg-leaf"
              >
                {t.calc.send}
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
