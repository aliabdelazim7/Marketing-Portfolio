import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { whatsappLink } from '../data/site';

/** WhatsApp button that stays in reach on phones, between the hero and the contact form. */
export const MobileBar: React.FC = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const form = document.getElementById('contact');
      setVisible(window.scrollY > window.innerHeight * 0.8 && !!form && form.getBoundingClientRect().top > window.innerHeight * 0.6);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white p-3 lg:hidden">
      <a href={whatsappLink(t.whatsappHello)} target="_blank" rel="noopener noreferrer" className="btn-gold w-full">
        {t.whatsapp}
      </a>
    </div>
  );
};
