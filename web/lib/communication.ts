import type { Lawyer } from './content';
import { translate, type Locale } from './locale';

export function officeDirections(office: Pick<Lawyer, 'address' | 'location'>) {
  const destination = [office.address, office.location.replace(' / ', ', ')].join(', ');
  return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(destination);
}

export const questionTopics = [
  'Genel bir konu',
  'Görüşme talebi',
  'Aile ve miras',
  'İş ve çalışma hayatı',
  'Kira ve gayrimenkul',
  'Ticaret ve şirketler',
  'Diğer bir hukuki konu',
];

export function whatsappLink(phone: string, topic = questionTopics[0], question = '', locale: Locale = 'tr') {
  const number = phone.replace(/\D/g, '');
  const t = translate(locale);
  const message = topic === 'Görüşme talebi'
    ? t('Merhaba, bir görüşme planlamak istiyorum. Uygun olduğunuz gün ve saatleri paylaşabilir misiniz?')
    : locale === 'tr'
      ? `Merhaba, ${topic.toLocaleLowerCase('tr-TR')} hakkında bir sorum var.\n\nSorum: `
      : `${t('Merhaba')}!\n${t('Konu')}: ${t(topic)}\n\n${t('Mesajım')}: `;
  const note = question.trim();
  const draft = note && topic === 'Görüşme talebi' ? message + '\n\n' + note : message + note;
  return `https://wa.me/${number}?text=${encodeURIComponent(draft)}`;
}

export const practiceGroups = [
  { id: 'bireysel', title: 'Bireysel konular', icons: ['users', 'tree', 'briefcase', 'key', 'building', 'file', 'cart'] },
  { id: 'ticari', title: 'Ticari konular', icons: ['handshake', 'network', 'lock', 'shield', 'list'] },
  { id: 'kamu', title: 'Kamu ve ceza', icons: ['gavel', 'receipt', 'landmark'] },
];
