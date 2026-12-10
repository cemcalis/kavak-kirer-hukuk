import { ArrowLeft, Info } from 'lucide-react';
import Link from 'next/link';
import { localizedPath, translate, type Locale } from '../lib/locale';
import { translateContent } from '../lib/localized-content';
import { notFound } from 'next/navigation';
import { FaqBrowser } from '../components/faq-browser';
import { hasLocalDocuments } from '../lib/credentials';
import { getFaq, isFaqEnabled } from '../lib/content';


export async function FaqPage({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const c = translateContent(locale);
  if (!isFaqEnabled()) notFound();
  const [topics, hasDocuments] = await Promise.all([getFaq(), hasLocalDocuments()]);
  return <main className="faq-page" id="icerik">
    <div className="container faq-shell">
      <Link href={localizedPath(locale, '/')} className="text-link"><ArrowLeft size={17} aria-hidden /> {t('Ana sayfa')}</Link>
      <div className="faq-heading"><h1>{t('Sıkça sorulan sorular')}</h1><p>{t('Hukuki konulara göre soruları inceleyebilir veya anahtar kelimeyle arayabilirsiniz.')}</p></div>
      {locale !== 'tr' && <p className="faq-translation">{t('Bu sayfa, Türkiye hukukuna ilişkin Türkçe metnin çevirisidir.')} <Link href="/sss" hrefLang="tr" className="text-link">{t('Türkçe özgün metin')}</Link></p>}
      <FaqBrowser locale={locale} topics={topics.map(topic => ({ ...topic, title: c(topic.title), questions: topic.questions.map(item => ({ ...item, question: c(item.question), answer: c(item.answer) })) }))} />
      {hasDocuments && <a className="text-link faq-source" href="/yerel-belge/sikca-sorulan-sorular.docx">{t('Özgün SSS belgesini indir')}</a>}
      <aside className="faq-note"><Info size={22} aria-hidden /><p>{t('Bu sayfada yer alan bilgiler genel hukuki bilgilendirme amacı taşımakta olup hukuki danışmanlık veya mütalaa niteliğinde değildir. Hukuki uyuşmazlıklar, somut olayın özelliklerine ve yürürlükteki mevzuata göre ayrıca değerlendirilmelidir.')}</p></aside>
    </div>
  </main>;
}
