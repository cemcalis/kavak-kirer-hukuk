import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import credentials from '../../content/credentials.json';

export const credentialProfiles = credentials;
export const isReview = process.env.SITE_REVIEW === 'true';
const mediaDirectory = path.resolve(process.cwd(), '../local-media');
const supplementaryFiles = ['lawyer-1.svg', 'lawyer-2.svg', 'sikca-sorulan-sorular.docx'];
const mediaNames = new Set([
  ...supplementaryFiles,
  ...credentials.flatMap(profile => profile.groups.flatMap(group => group.items.flatMap(item => item.files.map(file => file.name)))),
]);

export async function hasLocalDocuments() {
  if (process.env.ENABLE_LOCAL_DOCUMENTS !== 'true' || process.env.SITE_PUBLIC === 'true') return false;
  try {
    await access(path.join(mediaDirectory, 'verification.json'));
    return true;
  } catch {
    return false;
  }
}

export async function readLocalDocument(name: string) {
  if (!mediaNames.has(name) || !(await hasLocalDocuments())) return null;
  try {
    return await readFile(path.join(mediaDirectory, name));
  } catch {
    return null;
  }
}

export async function getVerificationLinks(): Promise<Record<string, string>> {
  if (!(await hasLocalDocuments())) return {};
  return JSON.parse(await readFile(path.join(mediaDirectory, 'verification.json'), 'utf8'));
}
