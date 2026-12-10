import { ArrowLeft, ArrowUpRight, FileText, GraduationCap, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { localizedPath, translate, type Locale } from '../lib/locale';
import { translateContent } from '../lib/localized-content';
import { notFound } from 'next/navigation';
import { credentialProfiles, getVerificationLinks, hasLocalDocuments, isReview } from '../lib/credentials';


export async function CredentialsPage({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const c = translateContent(locale);
  if (!isReview && !(await hasLocalDocuments())) notFound();
  const links = isReview ? {} : await getVerificationLinks();
  return <main className="credentials-page" id="icerik">
    <div className="container">
      <Link href={localizedPath(locale, '/#ekip')} className="text-link"><ArrowLeft size={17} aria-hidden /> {t('Ekibimiz')}</Link>
      <div className="credentials-heading">
        <p className="overline eyebrow"><span />{t('Mesleki özgeçmiş')}</p>
        <h1>{t('Sertifikalar')}</h1>
        <p>{t('Avukatlık ruhsatları, lisans diplomaları ve katılım belgeleri.')}</p>
      </div>
      <nav className="credential-index" aria-label={t('Avukat seçin')}>
        {credentialProfiles.map(profile => <a href={'#' + profile.id} key={profile.id}>{locale === 'tr' ? profile.name : profile.name.replace(/^Av\. /, '')}<ArrowUpRight size={16} aria-hidden /></a>)}
      </nav>
      {credentialProfiles.map(profile => <section id={profile.id} className="credential-profile" key={profile.id} aria-labelledby={profile.id + '-title'}>
        <h2 id={profile.id + '-title'}>{locale === 'tr' ? profile.name : profile.name.replace(/^Av\. /, '')}</h2>
        {profile.groups.map(group => <section className="credential-group" key={group.title}>
          <h3>{c(group.title)}</h3>
          <ul className="credential-list">
            {group.items.map(item => {
              const verification = 'verification' in item ? links[item.verification as string] : undefined;
              return <li key={item.title}>
                <div className="credential-icon">{verification ? <ShieldCheck size={21} aria-hidden /> : <GraduationCap size={22} aria-hidden />}</div>
                <div className="credential-copy">
                  <h4>{c(item.title)}</h4><p>{c(item.issuer)}{item.period && ' · ' + c(item.period)}</p>
                </div>
                <div className="credential-actions">
                  {!isReview && item.files.map(file => <a key={file.name} href={'/yerel-belge/' + file.name} target="_blank" rel="noreferrer" title={c(item.title)}>
                    <FileText size={15} aria-hidden />{c(file.label)}<ArrowUpRight size={14} aria-hidden />
                  </a>)}
                  {verification && <a href={verification} target="_blank" rel="noreferrer">{t('Doğrulama')} <ArrowUpRight size={14} aria-hidden /></a>}
                </div>
              </li>;
            })}
          </ul>
        </section>)}
      </section>)}
    </div>
  </main>;
}
