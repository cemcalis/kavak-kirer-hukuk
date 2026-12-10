import { translate, localizedPath, type Locale } from '../lib/locale';
import { ArrowUpRight, CalendarDays, Images, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { type Lawyer } from '../lib/content';
import { officeDirections, whatsappLink } from '../lib/communication';

export function ContactCards({ lawyers, locale }: { lawyers: Lawyer[]; locale: Locale }) {
  const t = translate(locale);
  return <div className="contact-grid">
    {lawyers.map(lawyer => {
      return <article className="contact-card" id={'ofis-' + lawyer.id} key={lawyer.id}>
        <p className="overline"><MapPin size={16} aria-hidden /><bdi>{lawyer.location}</bdi></p>
        <h3><bdi>{locale === 'tr' ? 'Av. ' : ''}{lawyer.name}</bdi></h3>
        <address><bdi>{lawyer.address}</bdi></address>
        <div className="contact-links">
          <a href={'tel:' + lawyer.phone.replaceAll(' ', '')}><Phone size={16} aria-hidden /><bdi>{lawyer.phone}</bdi></a>
          <a href={'mailto:' + lawyer.email}><Mail size={16} aria-hidden /><bdi>{lawyer.email}</bdi></a>
        </div>
        <div className="contact-card-actions">
        <a className="text-link" href={whatsappLink(lawyer.phone, undefined, '', locale)} target="_blank" rel="noreferrer" aria-label={t('WhatsApp’tan yazın') + ' · ' + lawyer.location}>
          <MessageCircle size={16} aria-hidden /> WhatsApp
        </a>
        <a className="text-link directions-link" href={officeDirections(lawyer)} target="_blank" rel="noreferrer" aria-label={t('Yol tarifi') + ' · ' + lawyer.location}>
          {t('Yol tarifi')} <ArrowUpRight size={16} aria-hidden />
        </a>
        {lawyer.id === 'demo-lawyer-2' && <a className="text-link" href={localizedPath(locale, '/iletisim#ofis-fotograflari')}>
          <Images size={16} aria-hidden /> {t('Ofis fotoğrafları')}
        </a>}
        </div>
      </article>;
    })}
  </div>;
}

export function MeetingLink({ email, locale }: { email: string; locale: Locale }) {
  const t = translate(locale);
  const subject = encodeURIComponent(t('Görüşme talebi'));
  const body = encodeURIComponent([
    t('Merhaba, bir görüşme planlamak istiyorum. Uygun olduğunuz gün ve saatleri paylaşabilir misiniz?'),
    '', t('Tercih ettiğim ofis') + ':', t('Uygun olduğum gün ve saat') + ':',
    t('Ad soyad') + ':', '', t('Teşekkürler.'),
  ].join('\n'));
  return <a className="button button-solid" href={'mailto:' + email + '?subject=' + subject + '&body=' + body}>
    <CalendarDays size={17} aria-hidden /> {t('Görüşme talebi yaz')} <ArrowUpRight size={16} aria-hidden />
  </a>;
}
