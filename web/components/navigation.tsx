'use client';

import { ArrowUpRight, Globe2, Menu, Moon, Sun, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { isLocale, languages, localizedPath, translate, type Locale } from '../lib/locale';
import { Brand } from './brand';

export function Navigation({ locale, showFaq, showDocuments }: { locale: Locale; showFaq: boolean; showDocuments: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const t = translate(locale);
  const links = [
    { label: 'Ofislerimiz', href: '/#buro' },
    { label: 'Ekibimiz', href: '/#ekip' },
    { label: 'Faaliyet alanları', href: '/#faaliyet-alanlari' },
    ...(showDocuments ? [{ label: 'Sertifikalar', href: '/belgeler' }] : []),
    ...(showFaq ? [{ label: 'Sıkça sorulan sorular', href: '/sss' }] : []),
  ];

  return <header className="site-header" onKeyDown={(event) => {
    if (event.key === 'Escape' && open) { setOpen(false); button.current?.focus(); }
  }}>
    <div className="container header-inner">
      <Brand locale={locale} />
      <nav id="site-navigation" aria-label={t('Ana menü')} className={open ? 'navigation open' : 'navigation'}>
        {links.map(({ label, href }) => {
          const url = localizedPath(locale, href);
          return <Link href={url} key={url} aria-current={pathname.replace(/\/$/, '') === url ? 'page' : undefined} onClick={() => setOpen(false)}>{t(label)}</Link>;
        })}
        <Link href={localizedPath(locale, '/iletisim')} className="nav-contact" aria-current={pathname.replace(/\/$/, '') === localizedPath(locale, '/iletisim') ? 'page' : undefined} onClick={() => setOpen(false)}>{t('Bize ulaşın')} <ArrowUpRight size={15} aria-hidden /></Link>
      </nav>
      <div className="header-controls">
        <label className="language-picker">
          <Globe2 aria-hidden size={17} />
          <select aria-label={t('Dil seçin')} value={locale} onChange={event => {
            const chosen = event.target.value;
            if (!isLocale(chosen) || chosen === locale) return;
            const path = locale === 'tr' ? pathname : pathname.slice(locale.length + 1) || '/';
            window.location.assign(localizedPath(chosen, path) + window.location.search + window.location.hash);
          }}>
            {languages.map(({ id, name }) => <option key={id} value={id} lang={id}>{name}</option>)}
          </select>
        </label>
        <button type="button" className="theme-toggle" onClick={() => {
          const root = document.documentElement;
          const dark = root.dataset.theme === 'dark' || (!root.dataset.theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
          const theme = dark ? 'light' : 'dark';
          root.dataset.theme = theme;
          try { localStorage.setItem('kavak-theme', theme); } catch {}
        }}>
          <span className="light-option"><Moon size={19} aria-hidden /><span className="sr-only">{t('Koyu tema')}</span></span>
          <span className="dark-option"><Sun size={19} aria-hidden /><span className="sr-only">{t('Açık tema')}</span></span>
        </button>
        <button type="button" ref={button} className="menu-toggle" aria-label={t(open ? 'Menüyü kapat' : 'Menüyü aç')} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden size={23} /> : <Menu aria-hidden size={23} />}
        </button>
      </div>
    </div>
  </header>;
}
