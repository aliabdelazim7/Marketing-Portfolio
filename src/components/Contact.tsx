import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { contact, whatsappLink } from '../data/site';

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const c = t.contact;
  const [form, setForm] = useState({ name: '', business: '', goal: 0, budget: 0, message: '' });
  const [error, setError] = useState(false);
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  const text = [
    t.whatsappHello,
    `${c.name}: ${form.name.trim()}`,
    form.business.trim() && `${c.business}: ${form.business.trim()}`,
    `${c.goal} ${c.goals[form.goal]}`,
    `${c.budget}: ${c.budgets[form.budget]}`,
    form.message.trim(),
  ]
    .filter(Boolean)
    .join('\n');

  const send = (url: string, viaWhatsapp: boolean) => {
    if (!form.name.trim()) {
      setError(true);
      document.getElementById('contact-name')?.focus();
      return;
    }
    if (viaWhatsapp) {
      window.open(url, '_blank', 'noopener');
      setOpened(true);
    } else {
      window.location.href = url;
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // The address stays visible and selectable when the clipboard is blocked.
    }
  };

  const label = (s: string, optional = false) => (
    <span className="mb-1.5 block font-semibold">
      {s} {optional && <span className="font-normal text-mint">({c.optional})</span>}
    </span>
  );

  return (
    <section id="contact" className="on-pine bg-pine pb-28 pt-16 text-white sm:pt-24 lg:pb-10">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <h2 className="h2">{c.title}</h2>
          <p className="mt-4 text-mint">{c.sub}</p>
          <h3 className="mt-10 font-bold">{c.direct}</h3>
          <dl className="mt-3 space-y-4">
            <div>
              <dt className="text-sm text-mint">{t.whatsappShort}</dt>
              <dd>
                <a href={whatsappLink(t.whatsappHello)} target="_blank" rel="noopener noreferrer" className="num text-xl font-semibold hover:text-gold">
                  <bdi dir="ltr">{contact.phone}</bdi>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-mint">{c.email}</dt>
              <dd>
                <a href={`mailto:${contact.email}`} className="break-all font-semibold hover:text-gold">
                  {contact.email}
                </a>
                <button onClick={copy} className="block min-h-[2.75rem] text-sm text-gold underline underline-offset-4">
                  {copied ? c.copied : c.copy}
                </button>
              </dd>
            </div>
          </dl>
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            send(whatsappLink(text), true);
          }}
          className="grid gap-5 sm:grid-cols-2"
        >
          <label>
            {label(c.name)}
            <input
              id="contact-name"
              autoComplete="name"
              value={form.name}
              aria-invalid={error}
              aria-describedby={error ? 'name-error' : undefined}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                setError(false);
              }}
              className="field"
            />
            {error && (
              <span id="name-error" role="alert" className="mt-1.5 block text-sm text-gold">
                {c.required}
              </span>
            )}
          </label>
          <label>
            {label(c.business, true)}
            <input value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} className="field" />
          </label>
          <label>
            {label(c.goal)}
            <select value={form.goal} onChange={(e) => setForm({ ...form, goal: +e.target.value })} className="field">
              {c.goals.map((g, i) => (
                <option key={g} value={i}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          <label>
            {label(c.budget)}
            <select value={form.budget} onChange={(e) => setForm({ ...form, budget: +e.target.value })} className="field">
              {c.budgets.map((g, i) => (
                <option key={g} value={i}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          <label className="sm:col-span-2">
            {label(c.message, true)}
            <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="field" />
          </label>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
            <button type="submit" className="btn-gold">
              {c.submit}
            </button>
            <button
              type="button"
              onClick={() => send(`mailto:${contact.email}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(text)}`, false)}
              className="min-h-[2.75rem] underline underline-offset-4 hover:text-gold"
            >
              {c.byEmail}
            </button>
          </div>
          {opened && (
            <p role="status" className="sm:col-span-2">
              {c.opened}{' '}
              <a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4">
                {c.reopen}
              </a>
            </p>
          )}
        </form>
      </div>

      <footer className="wrap mt-16">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-pine-line pt-5 text-sm text-mint">
          <span>{t.footer}</span>
          <span className="flex gap-6">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="py-2 hover:text-gold">
              LinkedIn
            </a>
            <a href={contact.cv} target="_blank" rel="noopener noreferrer" className="py-2 hover:text-gold">
              {t.cv}
            </a>
            <a href="#main" className="py-2 hover:text-gold">
              {t.top}
            </a>
          </span>
        </div>
      </footer>
    </section>
  );
};
