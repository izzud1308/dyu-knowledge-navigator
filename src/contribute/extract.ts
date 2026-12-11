// Text extraction for contributions (D-64, D-65): Markdown and text as written; born-digital PDF with pdf.js, page by
// page, normalized with NFC and then NFKC on the CJK radical blocks only. Other formats are refused.
export type Page = { number: number; title: string; text: string };
export type Extracted = { kind: 'pdf' | 'md' | 'txt'; name: string; pages: Page[]; chars: number; math: number };
export const MAX_BYTES = 10 * 1024 * 1024;
export class ExtractError extends Error { constructor(public code: 'type' | 'size' | 'scanned') { super(code); } }

const RADICALS = /[⺀-⿟豈-﫿]/g;
export const normalizePdfText = (s: string) => s.normalize('NFC').replace(RADICALS, (c) => c.normalize('NFKC'));

export async function extractFile(file: File): Promise<Extracted> {
  const ext = file.name.toLowerCase().split('.').pop() || '';
  if (!['pdf', 'md', 'txt'].includes(ext)) throw new ExtractError('type');
  if (file.size > MAX_BYTES) throw new ExtractError('size');
  if (ext === 'pdf') return extractPdf(new Uint8Array(await file.arrayBuffer()), file.name);
  const text = (await file.text()).replace(/\r\n/g, '\n');
  // Markdown with <!-- page: n | title: … --> markers keeps its pages; otherwise one page per "# heading" or the whole file
  const marks = [...text.matchAll(/<!--\s*(?:page|slide|section):\s*(\d+)(?:\s*\|\s*title:\s*(.*?))?\s*-->/g)];
  const body = text.replace(/^---\n[\s\S]*?\n---\n/, '');
  let pages: Page[];
  if (marks.length) pages = marks.map((m, i) => ({ number: i + 1, title: (m[2] || '').trim(), text: text.slice(m.index! + m[0].length, i + 1 < marks.length ? marks[i + 1].index : text.length).trim() }));
  else pages = [{ number: 1, title: (body.match(/^#\s+(.*)$/m) || [])[1] || '', text: body.trim() }];
  return { kind: ext as 'md' | 'txt', name: file.name, pages, chars: pages.reduce((s, p) => s + p.text.length, 0), math: (body.match(/\$[^$]+\$/g) || []).length };
}

export async function extractPdf(data: Uint8Array, name: string): Promise<Extracted> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href;
  const doc = await pdfjs.getDocument({ data }).promise;
  const pages: Page[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const tc = await (await doc.getPage(i)).getTextContent();
    let text = ''; let lastY: number | null = null;
    for (const it of tc.items as { str: string; transform: number[]; hasEOL?: boolean }[]) {
      const y = it.transform[5];
      if (lastY != null && Math.abs(y - lastY) > 2) text += '\n';
      text += it.str; if (it.hasEOL) text += '\n';
      lastY = y;
    }
    text = normalizePdfText(text).split('\n').map((l) => l.trim()).filter(Boolean).join('\n');
    pages.push({ number: i, title: text.split('\n')[0]?.slice(0, 40) || '', text });
  }
  const chars = pages.reduce((s, p) => s + p.text.replace(/\s/g, '').length, 0);
  if (chars < 20) throw new ExtractError('scanned');
  return { kind: 'pdf', name, pages, chars, math: pages.reduce((s, p) => s + (p.text.match(/[=∑∫√≤≥±×÷]|[a-z]_\w/g) || []).length, 0) };
}
