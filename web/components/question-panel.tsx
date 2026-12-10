'use client';

import { translate, type Locale } from '../lib/locale';
import { ArrowUpRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import type { Lawyer } from '../lib/content';
import { questionTopics, whatsappLink } from '../lib/communication';

type OfficeContact = Pick<Lawyer, 'id' | 'name' | 'location' | 'phone'>;

export function QuestionPanel({ lawyers, locale }: { lawyers: OfficeContact[]; locale: Locale }) {
  const t = translate(locale);
  const [officeId, setOfficeId] = useState(lawyers[0]?.id ?? '');
  const [topic, setTopic] = useState(questionTopics[0]);
  const [message, setMessage] = useState('');
  const office = lawyers.find(lawyer => lawyer.id === officeId) ?? lawyers[0];

  if (!office) return null;

  return <section className="question-panel" id="soru-sor" aria-labelledby="question-title">
    <div className="question-intro">
      <MessageCircle size={26} strokeWidth={1.45} aria-hidden />
      <h2 id="question-title">{t('WhatsApp’tan soru sorun')}</h2>
      <p>{t('Ofisi ve konuyu seçin. Mesajınızı WhatsApp’ta gözden geçirip gönderin.')}</p>
    </div>
    <div className="question-controls">
      <label>{t('Ofis')}
        <select value={office.id} onChange={event => setOfficeId(event.target.value)}>
          {lawyers.map(lawyer => <option key={lawyer.id} value={lawyer.id}>{locale === 'tr' ? 'Av. ' : ''}{lawyer.name} · {lawyer.location}</option>)}
        </select>
      </label>
      <label>{t('Konu')}
        <select value={topic} onChange={event => setTopic(event.target.value)}>
          {questionTopics.map(option => <option key={option} value={option}>{t(option)}</option>)}
        </select>
      </label>
      <label className="question-message">
        {t('Mesajınız (isteğe bağlı)')}
        <textarea rows={3} maxLength={500} placeholder={t('Sormak istediğiniz konuyu kısaca yazın.')}
          value={message} onChange={event => setMessage(event.target.value)} />
      </label>
      <div className="question-links">
        <a href={whatsappLink(office.phone, topic, message, locale)} className="button whatsapp-button" target="_blank" rel="noreferrer">
          <MessageCircle size={18} aria-hidden /> {t('WhatsApp’ı aç')} <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      <p className="question-note"><ShieldCheck size={15} aria-hidden /> {t('İlk mesajda kimlik numarası, belge veya dosya ayrıntıları paylaşmayın.')}</p>
    </div>
  </section>;
}
