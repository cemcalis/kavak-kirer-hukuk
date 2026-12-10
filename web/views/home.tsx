import Image from 'next/image';
import Link from 'next/link';
import { localizedPath, translate, countLabel, type Locale } from '../lib/locale';
import { translateContent } from '../lib/localized-content';
import {
  ArrowRight, ArrowUpRight, BookOpen, CalendarDays, BriefcaseBusiness, Building2, FileText, Gavel, Images,
  Handshake, KeyRound, Landmark, ListChecks, LockKeyhole, Mail, MapPin, MessageCircle, Network,
  ReceiptText, Scale, Shield, ShoppingCart, Trees, UsersRound,
} from 'lucide-react';
import { QuestionPanel } from '../components/question-panel';
import { officeDirections, practiceGroups } from '../lib/communication';
import { ContactCards } from '../components/contact';
import { hasLocalDocuments, isReview } from '../lib/credentials';
import { getFaq, getOffice, isFaqEnabled } from '../lib/content';

const areaIcons = {
  users: UsersRound, tree: Trees, briefcase: BriefcaseBusiness, key: KeyRound,
  building: Building2, gavel: Gavel, lock: LockKeyhole, file: FileText, shield: Shield,
  list: ListChecks, handshake: Handshake, network: Network, cart: ShoppingCart,
  receipt: ReceiptText, landmark: Landmark,
};

export async function Home({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const c = translateContent(locale);
  const [office, hasDocuments, faqTopics] = await Promise.all([getOffice(), hasLocalDocuments(), isFaqEnabled() ? getFaq() : []]);
  return <main id="icerik">
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-cover">
        <Image src="/images/muratpasa/10.svg" alt={t('Muratpaşa ofisindeki Atatürk portresi')} fill preload sizes="(max-width: 760px) 100vw, 55vw" />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy entrance">
          <p className="overline eyebrow"><span />Antalya</p>
          <h1 id="hero-title">Kavak <em>&amp;</em> Kırer</h1>
          <p className="hero-descriptor">{c(office.descriptor)}</p>
          <div className="hero-actions">
            <a className="button button-solid" href="#soru-sor"><MessageCircle size={18} aria-hidden /> {t('WhatsApp’tan soru sorun')}</a>
            <a className="text-link" href="#faaliyet-alanlari">{t('Faaliyet alanları')}</a>
          </div>
          <p className="hero-offices"><MapPin size={16} aria-hidden /> <Link href={localizedPath(locale, '/iletisim#ofis-demo-lawyer-1')}>Döşemealtı</Link><span aria-hidden="true">/</span><Link href={localizedPath(locale, '/iletisim#ofis-demo-lawyer-2')}>Muratpaşa</Link></p>
        </div>
        <Link className="hero-location" href={localizedPath(locale, '/iletisim#ofis-fotograflari')}><Images size={18} aria-hidden /> {t('Muratpaşa ofisi')}</Link>
      </div>
    </section>

    <div className="container service-entry">
      <nav className="quick-access" aria-label={t('Sitede hızlı erişim')}>
        <a href="#soru-sor"><MessageCircle size={23} strokeWidth={1.45} aria-hidden /><span><strong>{t('Soru sorun')}</strong><small>{t('WhatsApp’ta bir konuşma başlatın')}</small></span><ArrowRight size={17} aria-hidden /></a>
        <Link href={localizedPath(locale, '/iletisim')}><MapPin size={23} strokeWidth={1.45} aria-hidden /><span><strong>{t('Ofislerimiz')}</strong><small>{t('Adres, telefon ve yol tarifi')}</small></span><ArrowRight size={17} aria-hidden /></Link>
        {faqTopics.length > 0
          ? <a href="#bilgi"><BookOpen size={23} strokeWidth={1.45} aria-hidden /><span><strong>{t('Yanıtları inceleyin')}</strong><small>{t('Konulara göre hukuki bilgilendirme')}</small></span><ArrowRight size={17} aria-hidden /></a>
          : <a href="#ekip"><UsersRound size={23} strokeWidth={1.45} aria-hidden /><span><strong>{t('Ekiple tanışın')}</strong><small>{t('Avukatların mesleki özgeçmişleri')}</small></span><ArrowRight size={17} aria-hidden /></a>}
      </nav>
    </div>

    <section className="bureau section" id="buro" aria-labelledby="bureau-title">
      <div className="container bureau-grid">
        <figure className="bureau-photo">
          <Image src="/images/muratpasa/02.svg" alt={t('Muratpaşa ofisinin çalışma ve görüşme alanı')} fill sizes="(max-width: 760px) 100vw, 44vw" />
        </figure>
        <div className="bureau-copy">
          <div className="section-heading">
            <h2 id="bureau-title">{t('Ofisimiz')}</h2>
          </div>
          <p>{t('Av. Örnek Avukat 1 ve Av. Örnek Avukat 2, Antalya Barosuna kayıtlıdır. Mesleki çalışmalarını Döşemealtı ve Muratpaşa’daki ofislerinde sürdürmektedir.')}</p>
          <div className="bureau-actions">
            <Link className="text-link" href={localizedPath(locale, '/iletisim#ofis-fotograflari')}><Images size={17} aria-hidden /> {t('Ofis fotoğrafları')} <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
          <div className="office-locations">
            <h3>{t('Konumumuz')}</h3>
            <ul>
              {office.lawyers.map(lawyer => <li key={lawyer.id}>
                <a className="text-link" href={officeDirections(lawyer)} target="_blank" rel="noreferrer">
                  <MapPin size={16} aria-hidden /> {t(lawyer.location.split(' / ')[0] + ' ofisi')} <ArrowUpRight size={14} aria-hidden />
                </a>
              </li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="team section" id="ekip" aria-labelledby="team-title">
      <div className="container">
        <div className="section-heading"><h2 id="team-title">{t('Ekibimiz')}</h2></div>
        <div className="team-grid">
          {office.lawyers.map(lawyer => <article key={lawyer.id} className="lawyer-card">
            <div className="lawyer-title">
              {hasDocuments || isReview
                ? <Image className="lawyer-portrait" unoptimized src={(isReview ? '/images/avukatlar/' : '/yerel-belge/') + (lawyer.id === 'demo-lawyer-1' ? 'lawyer-1.svg' : 'lawyer-2.svg')} width={72} height={94} alt={t('Portre') + ': ' + lawyer.name} />
                : <span className="initials" aria-hidden="true">{lawyer.initials}</span>}
              <div><p className="overline">{lawyer.location}</p><h3><bdi>{locale === 'tr' ? 'Av. ' : ''}{lawyer.name}</bdi></h3></div>
            </div>
            <div className="biography">{lawyer.biography.map(text => <p key={text}>{c(text)}</p>)}</div>
            <dl className="lawyer-facts">
              <div><dt>{t('Eğitim')}</dt><dd>{c(lawyer.university)}</dd></div>
              <div><dt>{t('Baro ve sicil')}</dt><dd>{c(lawyer.bar)} · {lawyer.registration}</dd></div>
            </dl>
            <div className="bureau-actions">
              <Link href={localizedPath(locale, `/iletisim#ofis-${lawyer.id}`)} className="text-link">{t('İletişim bilgileri')} <ArrowUpRight size={16} aria-hidden /></Link>
              {(hasDocuments || isReview) && <Link href={localizedPath(locale, `/belgeler#${lawyer.id}`)} className="text-link">{t('Sertifikalar')} <ArrowUpRight size={16} aria-hidden /></Link>}
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="practices section" data-practices data-locale={locale} id="faaliyet-alanlari" aria-labelledby="practices-title">
      <div className="container">
        <div className="section-heading"><h2 id="practices-title">{t('Faaliyet alanları')}</h2></div>
        <div className="practice-toolbar">
          <div className="practice-filters" aria-label={t('Faaliyet alanlarını filtrele')}>
            <button type="button" data-practice-filter="all" aria-pressed="true">{t('Tümü')}</button>
            {practiceGroups.map(group => <button key={group.id} type="button" data-practice-filter={group.id} aria-pressed="false">{t(group.title)}</button>)}
          </div>
          <p data-practice-status data-counts={JSON.stringify(Array.from({ length: office.areas.length + 1 }, (_, count) => countLabel(locale, count, 'areas')))} aria-live="polite">{countLabel(locale, office.areas.length, 'areas')}</p>
        </div>
        <ul className="practice-grid">
          {office.areas.map(area => {
            const Icon = areaIcons[area.icon as keyof typeof areaIcons] ?? Scale;
            return <li key={c(area.title)} data-practice-group={practiceGroups.find(group => group.icons.includes(area.icon))?.id ?? "all"}><Icon size={23} strokeWidth={1.45} aria-hidden /><div><h3>{c(area.title)}</h3><p>{c(area.description)}</p></div></li>;
          })}
        </ul>
      </div>
    </section>

    {faqTopics.length > 0 && <section className="resources section" id="bilgi" aria-labelledby="resources-title">
      <div className="container resources-grid">
        <div className="section-heading">
          <p className="overline eyebrow"><span />{t('Bilgi merkezi')}</p>
          <h2 id="resources-title">{t('Sıkça sorulan sorular')}</h2>
          <Link href={localizedPath(locale, '/sss')} className="text-link">{t('Tüm soruları inceleyin')} <ArrowRight size={17} aria-hidden /></Link>
        </div>
        <ul className="resource-list">
          {faqTopics.map(topic => <li key={topic.id}>
            <Link href={localizedPath(locale, `/sss#topic-${topic.id}`)}>
              <BookOpen size={18} strokeWidth={1.5} aria-hidden />
              <span>{c(topic.title)}</span>
              <small>{countLabel(locale, topic.questions.length, 'questions')}</small>
              <ArrowUpRight size={15} aria-hidden />
            </Link>
          </li>)}
        </ul>
      </div>
    </section>}

    <div className="conversation-section">
      <div className="container conversation-grid">
        <QuestionPanel locale={locale} lawyers={office.lawyers.map(({ id, name, location, phone }) => ({ id, name, location, phone }))} />
        <aside className="meeting-guide" aria-labelledby="meeting-guide-title">
          <CalendarDays size={26} strokeWidth={1.4} aria-hidden />
          <h2 id="meeting-guide-title">{t('Görüşmeyi planlayın')}</h2>
          <ul>
            <li>{t('Görüşmek istediğiniz ofisi ve uygun olduğunuz günleri belirtin.')}</li>
            <li>{t('İlk mesajda konuyu kısaca özetleyin.')}</li>
            <li>{t('Ofise gitmeden önce günü, saati ve adresi teyit edin.')}</li>
          </ul>
          <Link className="text-link" href={localizedPath(locale, '/iletisim')}>{t('İletişim seçeneklerini görün')} <ArrowRight size={16} aria-hidden /></Link>
        </aside>
      </div>
    </div>

    <section className="contact section" id="iletisim" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-heading contact-heading">
          <div>
            <h2 id="contact-title">{t('Bize ulaşın')}</h2>
            <p>{t('Döşemealtı ve Muratpaşa ofislerimizin adres ve iletişim bilgileri.')}</p>
          </div>
          <Link className="button button-solid" href={localizedPath(locale, '/iletisim')}><Mail size={17} aria-hidden /> {t('İletişim sayfası')} <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
        <ContactCards locale={locale} lawyers={office.lawyers} />
      </div>
    </section>
  </main>;
}
