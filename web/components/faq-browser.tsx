'use client';

import { translate, countLabel, type Locale } from '../lib/locale';
import { Plus, Search, X } from 'lucide-react';
import { useState } from 'react';
import type { FaqTopic } from '../lib/content';

const normalize = (value: string, locale: Locale) => value.toLocaleLowerCase(locale).replaceAll('ı', 'i').normalize('NFD').replace(/\p{M}/gu, '');

export function FaqBrowser({ topics, locale }: { topics: FaqTopic[]; locale: Locale }) {
  const t = translate(locale);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('all');
  const keywords = normalize(query, locale).trim().split(/\s+/).filter(Boolean);
  const visible = topics.filter(topic => active === 'all' || topic.id === active).map(topic => ({
    ...topic,
    questions: topic.questions.filter(item => {
      const contents = normalize(`${topic.title} ${item.question} ${item.answer}`, locale);
      return keywords.every(keyword => contents.includes(keyword));
    }),
  })).filter(topic => topic.questions.length);
  const count = visible.reduce((total, topic) => total + topic.questions.length, 0);

  return <>
    <div className="faq-controls">
      <label className="faq-search"><Search size={20} aria-hidden /><input type="search" aria-label={t('Sorularda ara')} placeholder={t('Sorularda ara')} value={query} onChange={event => setQuery(event.target.value)} /></label>
      <div className="faq-filters" aria-label={t('Konu filtresi')}>
        {[{ id: 'all', title: t('Tümü') }, ...topics].map(topic => <button type="button" key={topic.id} aria-pressed={active === topic.id} onClick={() => setActive(topic.id)}>{topic.title}</button>)}
      </div>
    </div>
    <div className="faq-results" aria-live="polite">{countLabel(locale, count, 'questions')}</div>
    {visible.map(topic => <section key={topic.id} aria-labelledby={`topic-${topic.id}`} className="faq-topic">
      <h2 id={`topic-${topic.id}`}>{topic.title}</h2>
      <div className="faq-questions">{topic.questions.map(item => <details key={item.id}>
        <summary>{item.question}<Plus size={19} aria-hidden /></summary>
        <div className="answer">{item.answer.split('\n').filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      </details>)}</div>
    </section>)}
    {count === 0 && <div className="no-results"><p>{t('Aramanızla eşleşen soru bulunamadı.')}</p><button type="button" className="text-link" onClick={() => { setActive('all'); setQuery(''); }}><X size={17} aria-hidden /> {t('Aramayı temizle')}</button></div>}
  </>;
}
