// Verbatim passage text with highlighted words and KaTeX for $…$ spans (never raw LaTeX; CLAUDE_CODE_HANDOFF.md §3.4).
import katex from 'katex';
import { Fragment, type ReactNode } from 'react';

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function marks(text: string, words: string[]): ReactNode[] {
  const ws = [...new Set(words.filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!ws.length) return [text];
  const re = new RegExp(ws.map((w) => (/[A-Za-z0-9]/.test(w) ? `(?<![A-Za-z0-9])${esc(w).replace(/-/g, '[- ]')}(?:s|es)?(?![A-Za-z0-9])` : esc(w))).join('|'), 'gi');
  const out: ReactNode[] = []; let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index! > last) out.push(text.slice(last, m.index));
    out.push(<mark key={m.index}>{m[0]}</mark>);
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
export function Rich({ text, highlight = [] }: { text: string; highlight?: string[] }) {
  const parts = text.split(/(\$[^$]+\$)/g);
  return <>{parts.map((p, i) => (p.startsWith('$') && p.endsWith('$') && p.length > 2
    ? <span key={i} dangerouslySetInnerHTML={{ __html: katex.renderToString(p.slice(1, -1), { throwOnError: false }) }} />
    : <Fragment key={i}>{marks(p, highlight)}</Fragment>))}</>;
}
