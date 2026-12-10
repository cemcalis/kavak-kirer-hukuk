'use client';

import { translate, type Locale } from '../lib/locale';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useRef, useState } from 'react';

const photoCaptions = [
  'Çalışma odasındaki oturma alanı',
  'Çalışma odasının diğer görünümü',
  'Pencere önündeki görüşme alanı',
  'Toplantı odası',
  'Hukuk kitaplığı ve çerçeveli belgeler',
  'Adalet figürünün yer aldığı koridor',
  'Görüşme odasının girişi',
  'Görüşme odasındaki oturma alanı',
  'Çalışma masası ve kitaplık',
  'Duvardaki Atatürk portresi',
  'Bitkilerin bulunduğu çalışma odası',
  'Ofisin koridoru',
  'Toplantı odasının diğer görünümü',
];

const photoPath = (index: number) =>
  '/images/muratpasa/' + String(index + 1).padStart(2, '0') + '.svg';

export function OfficeGallery({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const captions = photoCaptions.map(t);
  const [active, setActive] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement | null>(null);
  const move = (step: number) => setActive(index => (index + step + captions.length) % captions.length);

  return <section className="office-gallery" id="ofis-fotograflari" aria-labelledby="office-gallery-title">
    <div className="section-heading">
      <p className="overline eyebrow"><span />Muratpaşa · Antalya</p>
      <h2 id="office-gallery-title">{t('Ofis fotoğrafları')}</h2>
      <p><bdi>{locale === 'tr' ? 'Av. ' : ''}Örnek Avukat 2</bdi></p>
    </div>
    <ul className="office-photo-grid">
      {captions.map((caption, index) => <li key={caption}>
        <a href={photoPath(index)} aria-label={t('Fotoğrafı büyüt') + ': ' + caption} onClick={event => {
          if (!viewer.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          opener.current = event.currentTarget;
          setActive(index);
          viewer.current.showModal();
        }}>
          <Image src={photoPath(index)} alt="" fill sizes={index === 0
            ? '(max-width: 660px) 91vw, (max-width: 900px) 30vw, 46vw'
            : '(max-width: 660px) 46vw, (max-width: 900px) 30vw, 23vw'} />
          <span className="office-photo-expand"><Maximize2 size={15} aria-hidden /></span>
        </a>
      </li>)}
    </ul>
    <dialog ref={viewer} className="office-photo-dialog" aria-label={t('Ofis fotoğrafı')}
      onClose={() => opener.current?.focus({ preventScroll: true })}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move((event.key === 'ArrowLeft' ? -1 : 1) * (locale === 'ar' ? -1 : 1));
        }
      }}>
      <div className="office-photo-viewer">
        <header>
          <p>{t('Muratpaşa ofisi')}</p>
          <button type="button" aria-label={t('Fotoğrafı kapat')} onClick={() => viewer.current?.close()}><X aria-hidden size={22} /></button>
        </header>
        <figure>
          <div className="office-photo-full">
            <Image src={photoPath(active)} alt={captions[active]} fill unoptimized />
          </div>
          <figcaption aria-live="polite">{captions[active]} <span>{active + 1} / {captions.length}</span></figcaption>
        </figure>
        <div className="office-photo-controls">
          <button type="button" aria-label={t('Önceki fotoğraf')} onClick={() => move(-1)}><ChevronLeft aria-hidden size={23} /></button>
          <button type="button" aria-label={t('Sonraki fotoğraf')} onClick={() => move(1)}><ChevronRight aria-hidden size={23} /></button>
        </div>
      </div>
    </dialog>
  </section>;
}
