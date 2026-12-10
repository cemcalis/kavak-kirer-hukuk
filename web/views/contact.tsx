import Link from 'next/link';
import { localizedPath, translate, type Locale } from '../lib/locale';
import { ArrowDown, ArrowLeft, ArrowUpRight, Images, Mail } from 'lucide-react';
import { ContactCards, MeetingLink } from '../components/contact';
import { OfficeGallery } from '../components/office-gallery';
import { QuestionPanel } from '../components/question-panel';
import { getOffice } from '../lib/content';


export async function ContactPage({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const office = await getOffice();
  return <main id="icerik" className="contact-page">
    <div className="container">
      <Link className="text-link" href={localizedPath(locale, '/')}><ArrowLeft size={17} aria-hidden /> {t('Ana sayfa')}</Link>
      <div className="contact-page-intro">
        <div className="credentials-heading">
          <p className="overline eyebrow"><span />{t('Döşemealtı ve Muratpaşa')}</p>
          <h1>{t('Bize ulaşın')}</h1>
          <p>{t('WhatsApp’tan yazabilir, görüşme talebinizi e-postayla iletebilir veya doğrudan ofisi arayabilirsiniz.')}</p>
        </div>
      </div>
      <QuestionPanel locale={locale} lawyers={office.lawyers.map(({ id, name, location, phone }) => ({ id, name, location, phone }))} />
      <aside className="contact-inbox" aria-labelledby="inbox-title">
        <Mail size={24} strokeWidth={1.5} aria-hidden />
        <div>
          <h2 id="inbox-title">{t('Genel iletişim')}</h2>
          <a className="text-link" href={'mailto:' + office.email}>{office.email} <ArrowUpRight size={15} aria-hidden /></a>
        </div>
        <MeetingLink locale={locale} email={office.email} />
      </aside>
      <nav className="office-index" aria-label={t('Ofise git')}>
        {office.lawyers.map(lawyer => <a key={lawyer.id} href={'#ofis-' + lawyer.id}>{lawyer.location} <ArrowDown size={15} aria-hidden /></a>)}
        <a href="#ofis-fotograflari"><Images size={16} aria-hidden /> {t('Ofis fotoğrafları')} <ArrowDown size={15} aria-hidden /></a>
      </nav>
      <ContactCards locale={locale} lawyers={office.lawyers} />
      <OfficeGallery locale={locale} />
    </div>
  </main>;
}
