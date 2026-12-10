import { readLocalDocument } from '../../../lib/credentials';

const contentTypes: Record<string, string> = {
  pdf: 'application/pdf',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

export async function GET(request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { hostname } = new URL(request.url);
  if (!['localhost', '127.0.0.1', '[::1]'].includes(hostname)) return new Response(null, { status: 404 });

  const { name } = await params;
  const data = await readLocalDocument(name);
  if (!data) return new Response(null, { status: 404 });

  const extension = name.split('.').at(-1) ?? '';
  const disposition = extension === 'docx' ? 'attachment' : 'inline';
  return new Response(new Uint8Array(data), {
    headers: {
      'Content-Type': contentTypes[extension],
      'Content-Disposition': disposition + '; filename="' + name + '"',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
