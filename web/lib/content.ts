import localOffice from '../../content/office.json';
import localFaq from '../../content/faq.json';

export type Lawyer = (typeof localOffice.lawyers)[number];
export type FaqTopic = (typeof localFaq)[number];

async function getContent<T>(endpoint: string, fallback: T): Promise<T> {
  const apiUrl = process.env.API_INTERNAL_URL;
  if (!apiUrl) return fallback;

  try {
    const response = await fetch(`${apiUrl}/api/${endpoint}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(1800),
    });
    if (response.ok) return await response.json() as T;
  } catch {
    // Serve the bundled edition if the content service is restarting.
  }
  return fallback;
}

export const getOffice = () => getContent('office', localOffice);
export const getFaq = () => getContent('faq', localFaq);
export const isFaqEnabled = () => process.env.ENABLE_FAQ !== 'false';
