import type { Metadata } from 'next';
import Link from 'next/link';
import { localizedPath, translate, type Locale } from '../lib/locale';
import Script from 'next/script';
import { connection } from 'next/server';
import { ArrowUp, MapPin, MessageCircle } from 'lucide-react';
import { Brand } from '../components/brand';
import { Navigation } from '../components/navigation';
import { hasLocalDocuments, isReview } from '../lib/credentials';
import { isFaqEnabled } from '../lib/content';
import '../app/styles.css';

const themeInit = "try{var t=localStorage.getItem('kavak-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

export function shellMetadata(locale: Locale): Metadata {
  const t = translate(locale);
  return {
    title: { default: 'Demo Hukuk | ' + t('Hukuk ve Danışmanlık'), template: '%s | Demo Hukuk' },
    description: t('Av. Örnek Avukat 1 ve Av. Örnek Avukat 2. Mesleki özgeçmişler, faaliyet alanları ve Antalya büro iletişim bilgileri.'),
    robots: process.env.SITE_PUBLIC === 'true' && !isReview ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export async function AppShell({ children, locale }: Readonly<{ children: React.ReactNode; locale: Locale }>) {
  const t = translate(locale);
  if (!isReview) await connection();
  const showFaq = isFaqEnabled();
  const showDocuments = isReview || await hasLocalDocuments();
  return <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head><body id="sayfa-basi">
    <a className="skip" href="#icerik">{t('İçeriğe geç')}</a>
    <Navigation locale={locale} showFaq={showFaq} showDocuments={showDocuments} />
    {children}
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-main">
          <Brand locale={locale} />
          <nav className="footer-links" aria-label={t('Alt menü')}>
            <Link href={localizedPath(locale, '/#ekip')}>{t('Ekibimiz')}</Link>
            <Link href={localizedPath(locale, '/#faaliyet-alanlari')}>{t('Faaliyet alanları')}</Link>
            {showDocuments && <Link href={localizedPath(locale, '/belgeler')}>{t('Sertifikalar')}</Link>}
            {showFaq && <Link href={localizedPath(locale, '/sss')}>{t('Sıkça sorulan sorular')}</Link>}
          </nav>
          <nav className="footer-links footer-offices" aria-label={t('Ofis adresleri')}>
            <Link href={localizedPath(locale, '/iletisim#ofis-demo-lawyer-1')}><MapPin size={16} aria-hidden /> {t('Döşemealtı ofisi')}</Link>
            <Link href={localizedPath(locale, '/iletisim#ofis-demo-lawyer-2')}><MapPin size={16} aria-hidden /> {t('Muratpaşa ofisi')}</Link>
          </nav>
        </div>
        <div className="footer-base">
          <p>© {new Date().getFullYear()} Demo Hukuk</p>
          <a href="#sayfa-basi" className="back-top">{t('Sayfa başı')} <ArrowUp size={16} aria-hidden /></a>
        </div>
      </div>
    </footer>
    <Link href={localizedPath(locale, '/iletisim#soru-sor')} className="mobile-whatsapp"><MessageCircle size={19} aria-hidden /> {t('WhatsApp’tan yazın')}</Link>
    <Script src="/site-interactions.js" strategy="afterInteractive" />
  </body></html>;
}
