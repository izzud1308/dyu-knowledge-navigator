// Renders a passage's Markdown as it was written (lists, tables, paragraphs, **bold**), with $…$ as KaTeX and the
// matched words highlighted. The content is the author's own Markdown, so a small renderer is enough (no HTML input).
import { Fragment, type ReactNode } from 'react';
import { Rich } from '../search/Rich';

function inline(text: string, hl: string[], key: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith('**') && p.endsWith('**') && p.length > 4
    ? <strong key={`${key}-${i}`}><Rich text={p.slice(2, -2)} highlight={hl} /></strong>
    : <Fragment key={`${key}-${i}`}><Rich text={p} highlight={hl} /></Fragment>));
}
export function Prose({ text, highlight = [] }: { text: string; highlight?: string[] }) {
  const lines = text.split('\n');
  const out: ReactNode[] = [];
  for (let i = 0; i < lines.length;) {
    const l = lines[i].trim();
    if (!l) { i++; continue; }
    if (/^[-*]\s+/.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].trim().replace(/^[-*]\s+/, '')); i++; }
      out.push(<ul key={i} style={{ margin: '0 0 10px', paddingLeft: '1.2em', listStyle: 'disc' }}>{items.map((x, k) => <li key={k}>{inline(x, highlight, `${i}-${k}`)}</li>)}</ul>);
      continue;
    }
    if (l.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const r = lines[i].trim();
        if (!/^\|?\s*:?-{3,}/.test(r)) rows.push(r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
        i++;
      }
      out.push(<div key={i} style={{ overflowX: 'auto', margin: '0 0 10px' }}><table className="nv-table" style={{ width: '100%' }}>
        <thead><tr>{rows[0].map((c, k) => <th key={k}>{inline(c, highlight, `h${k}`)}</th>)}</tr></thead>
        <tbody>{rows.slice(1).map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{inline(c, highlight, `${k}-${j}`)}</td>)}</tr>)}</tbody></table></div>);
      continue;
    }
    const h = l.match(/^#{1,6}\s+(.*)$/);
    out.push(h ? <p key={i} style={{ margin: '0 0 8px', fontWeight: 600 }}>{inline(h[1], highlight, `${i}`)}</p>
      : <p key={i} style={{ margin: '0 0 10px' }}>{inline(l, highlight, `${i}`)}</p>);
    i++;
  }
  return <>{out}</>;
}
